"use server";

import { prisma } from "@/lib/database/prisma";
import { requireAuth } from "@/lib/auth/session";
import { calculatePredictionScores } from "@/lib/prediction/engine";
import { generatePredictedPaper } from "@/lib/gemini/paper-generator";
import { revalidatePath } from "next/cache";
import type { DifficultyLevel } from "@/types";

export async function generatePrediction(
  subject: string,
  paperIds: string[],
  difficultyLevel: DifficultyLevel
) {
  const session = await requireAuth();
  const userId = session.user.id;

  if (!paperIds.length) {
    return { error: "Please select at least one paper" };
  }

  try {
    // Fetch selected papers with questions
    const papers = await prisma.questionPaper.findMany({
      where: {
        id: { in: paperIds },
        uploadedBy: userId,
        subject,
      },
      include: { questions: true },
    });

    if (papers.length === 0) {
      return { error: "No papers found for the selected subject" };
    }

    // Build prediction input
    const predictionInput = {
      papers: papers.map((p) => ({
        id: p.id,
        year: p.year,
        subject: p.subject,
        questions: p.questions.map((q) => ({
          questionText: q.questionText,
          chapter: q.chapter,
          marks: q.marks,
          questionType: q.questionType,
        })),
      })),
      currentYear: new Date().getFullYear() + 1,
      subject,
    };

    // Run prediction engine
    const predictionResult = calculatePredictionScores(predictionInput);

    // Generate paper with Gemini
    const generatedPaper = await generatePredictedPaper({
      subject,
      chapterScores: predictionResult.chapterScores,
      difficultyLevel,
    });

    // Save prediction to database
    const prediction = await prisma.prediction.create({
      data: {
        subject,
        generatedPaper,
        confidenceScore: predictionResult.overallConfidence,
        chapterScores: predictionResult.chapterScores as any,
        difficultyLevel,
        generatedBy: userId,
      },
    });

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/history");

    return {
      success: true,
      predictionId: prediction.id,
      prediction: {
        ...prediction,
        chapterScores: predictionResult.chapterScores,
        analysisMetadata: predictionResult.analysisMetadata,
      },
    };
  } catch (error) {
    console.error("Prediction error:", error);
    return { error: "Failed to generate prediction. Please try again." };
  }
}

export async function getUserPredictions() {
  const session = await requireAuth();
  const userId = session.user.id;

  const predictions = await prisma.prediction.findMany({
    where: { generatedBy: userId },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      subject: true,
      confidenceScore: true,
      difficultyLevel: true,
      createdAt: true,
      chapterScores: true,
    },
  });

  return predictions;
}

export async function getPredictionById(predictionId: string) {
  const session = await requireAuth();
  const userId = session.user.id;

  const prediction = await prisma.prediction.findFirst({
    where: { id: predictionId, generatedBy: userId },
  });

  return prediction;
}

export async function deletePrediction(predictionId: string) {
  const session = await requireAuth();
  const userId = session.user.id;

  try {
    const prediction = await prisma.prediction.findFirst({
      where: { id: predictionId, generatedBy: userId },
    });

    if (!prediction) {
      return { error: "Prediction not found or unauthorized" };
    }

    await prisma.prediction.delete({ where: { id: predictionId } });

    revalidatePath("/dashboard/history");

    return { success: true };
  } catch (error) {
    return { error: "Failed to delete prediction" };
  }
}
