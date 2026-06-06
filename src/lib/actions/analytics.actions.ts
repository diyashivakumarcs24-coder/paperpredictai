"use server";

import { prisma } from "@/lib/database/prisma";
import { requireAuth } from "@/lib/auth/session";
import type { ChapterFrequency, MarksDistribution, YearlyTrend, DashboardStats } from "@/types";

export async function getDashboardStats(): Promise<DashboardStats> {
  const session = await requireAuth();
  const userId = session.user.id;

  const [papersCount, questionsCount, predictionsCount] = await Promise.all([
    prisma.questionPaper.count({ where: { uploadedBy: userId } }),
    prisma.question.count({
      where: { paper: { uploadedBy: userId } },
    }),
    prisma.prediction.count({ where: { generatedBy: userId } }),
  ]);

  return {
    papersUploaded: papersCount,
    questionsExtracted: questionsCount,
    predictionsGenerated: predictionsCount,
  };
}

export async function getChapterFrequency(subject?: string): Promise<ChapterFrequency[]> {
  const session = await requireAuth();
  const userId = session.user.id;

  const questions = await prisma.question.findMany({
    where: {
      paper: {
        uploadedBy: userId,
        ...(subject ? { subject } : {}),
      },
    },
    select: { chapter: true },
  });

  const chapterCounts = new Map<string, number>();
  for (const q of questions) {
    chapterCounts.set(q.chapter, (chapterCounts.get(q.chapter) || 0) + 1);
  }

  const total = questions.length;
  const result: ChapterFrequency[] = [];

  for (const [chapter, count] of chapterCounts.entries()) {
    result.push({
      chapter,
      count,
      percentage: total > 0 ? Math.round((count / total) * 100) : 0,
    });
  }

  return result.sort((a, b) => b.count - a.count).slice(0, 15);
}

export async function getMarksDistribution(subject?: string): Promise<MarksDistribution[]> {
  const session = await requireAuth();
  const userId = session.user.id;

  const questions = await prisma.question.findMany({
    where: {
      paper: {
        uploadedBy: userId,
        ...(subject ? { subject } : {}),
      },
    },
    select: { marks: true },
  });

  const marksCounts = new Map<number, number>();
  for (const q of questions) {
    marksCounts.set(q.marks, (marksCounts.get(q.marks) || 0) + 1);
  }

  const result: MarksDistribution[] = [];
  for (const [marks, count] of marksCounts.entries()) {
    result.push({ marks, count });
  }

  return result.sort((a, b) => a.marks - b.marks);
}

export async function getYearlyTrends(subject?: string): Promise<YearlyTrend[]> {
  const session = await requireAuth();
  const userId = session.user.id;

  const papers = await prisma.questionPaper.findMany({
    where: {
      uploadedBy: userId,
      ...(subject ? { subject } : {}),
    },
    include: {
      questions: {
        select: { marks: true },
      },
    },
    orderBy: { year: "asc" },
  });

  return papers.map((paper) => ({
    year: paper.year,
    questionCount: paper.questions.length,
    avgMarks:
      paper.questions.length > 0
        ? Math.round(
            (paper.questions.reduce((sum, q) => sum + q.marks, 0) /
              paper.questions.length) *
              10
          ) / 10
        : 0,
  }));
}

export async function getSubjectBreakdown() {
  const session = await requireAuth();
  const userId = session.user.id;

  const papers = await prisma.questionPaper.groupBy({
    by: ["subject"],
    where: { uploadedBy: userId },
    _count: { id: true },
  });

  return papers.map((p) => ({
    subject: p.subject,
    count: p._count.id,
  }));
}
