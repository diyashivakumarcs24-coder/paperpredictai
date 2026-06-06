"use server";

import { prisma } from "@/lib/database/prisma";
import { requireAuth } from "@/lib/auth/session";
import { extractTextFromPDF } from "@/lib/pdf/extractor";
import { revalidatePath } from "next/cache";

export async function uploadPaper(formData: FormData) {
  const session = await requireAuth();
  const userId = session.user.id;

  const title = formData.get("title") as string;
  const subject = formData.get("subject") as string;
  const year = parseInt(formData.get("year") as string);
  const file = formData.get("file") as File;

  if (!title || !subject || !year || !file) {
    return { error: "All fields are required" };
  }

  if (file.type !== "application/pdf") {
    return { error: "Only PDF files are allowed" };
  }

  if (file.size > 10 * 1024 * 1024) {
    return { error: "File size must be less than 10MB" };
  }

  try {
    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Extract text and questions from PDF
    const extraction = await extractTextFromPDF(buffer);
    console.log("=== EXTRACTION RESULT ===");
    console.log("Text length:", extraction.text?.length);
    console.log("Questions found:", extraction.questions?.length);
    console.log("Questions:", extraction.questions);

    // Create paper record
    const paper = await prisma.questionPaper.create({
      data: {
        title,
        subject,
        year,
        uploadedBy: userId,
        extractedText: extraction.text,
        questions: {
          create: extraction.questions.map((q) => ({
            chapter: q.chapter,
            marks: q.marks,
            questionText: q.questionText,
            questionType: q.questionType,
          })),
        },
      },
      include: {
        questions: true,
      },
    });

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/upload");

    return {
      success: true,
      paperId: paper.id,
      questionsExtracted: paper.questions.length,
    };
  } catch (error) {
    console.error("Upload error:", error);
    return { error: "Failed to process PDF. Please try again." };
  }
}

export async function deletePaper(paperId: string) {
  const session = await requireAuth();
  const userId = session.user.id;

  try {
    const paper = await prisma.questionPaper.findFirst({
      where: { id: paperId, uploadedBy: userId },
    });

    if (!paper) {
      return { error: "Paper not found or unauthorized" };
    }

    await prisma.questionPaper.delete({ where: { id: paperId } });

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/upload");

    return { success: true };
  } catch (error) {
    console.error("Delete error:", error);
    return { error: "Failed to delete paper" };
  }
}

export async function getUserPapers() {
  const session = await requireAuth();
  const userId = session.user.id;

  const papers = await prisma.questionPaper.findMany({
    where: { uploadedBy: userId },
    include: {
      questions: {
        select: {
          id: true,
          chapter: true,
          marks: true,
          questionType: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return papers;
}

export async function getPaperById(paperId: string) {
  const session = await requireAuth();
  const userId = session.user.id;

  const paper = await prisma.questionPaper.findFirst({
    where: { id: paperId, uploadedBy: userId },
    include: { questions: true },
  });

  return paper;
}
