import type { ChapterScore, PredictionInput, PredictionResult } from "@/types";

interface ChapterStats {
  chapter: string;
  appearances: number[];  // years it appeared
  totalMarks: number;
  questionCount: number;
  questionTypes: string[];
}

/**
 * Core prediction algorithm:
 * predictionScore = (frequencyWeight * 0.5) + (recencyWeight * 0.3) + (marksWeight * 0.2)
 */
export function calculatePredictionScores(input: PredictionInput): PredictionResult {
  const { papers, currentYear } = input;

  // Aggregate chapter statistics across all papers
  const chapterMap = new Map<string, ChapterStats>();

  for (const paper of papers) {
    for (const question of paper.questions) {
      const existing = chapterMap.get(question.chapter) || {
        chapter: question.chapter,
        appearances: [],
        totalMarks: 0,
        questionCount: 0,
        questionTypes: [],
      };

      if (!existing.appearances.includes(paper.year)) {
        existing.appearances.push(paper.year);
      }
      existing.totalMarks += question.marks;
      existing.questionCount += 1;
      if (!existing.questionTypes.includes(question.questionType)) {
        existing.questionTypes.push(question.questionType);
      }

      chapterMap.set(question.chapter, existing);
    }
  }

  const totalPapers = papers.length;
  const allYears = papers.map((p) => p.year).sort((a, b) => b - a);
  const mostRecentYear = allYears[0] || currentYear - 1;
  const oldestYear = allYears[allYears.length - 1] || currentYear - 10;
  const yearRange = mostRecentYear - oldestYear || 1;

  const chapterScores: ChapterScore[] = [];

  for (const [chapter, stats] of chapterMap.entries()) {
    // 1. Frequency Weight: How often the chapter appears (0-1)
    const frequencyWeight = Math.min(stats.appearances.length / totalPapers, 1);

    // 2. Recency Weight: How recently it appeared (0-1)
    const mostRecentAppearance = Math.max(...stats.appearances);
    const yearsSinceLastAppearance = currentYear - mostRecentAppearance;
    const recencyWeight = Math.max(0, 1 - yearsSinceLastAppearance / (yearRange + 1));

    // 3. Marks Weight: Average marks contribution normalized (0-1)
    const avgMarks = stats.totalMarks / stats.questionCount;
    const marksWeight = Math.min(avgMarks / 10, 1); // Normalize to max 10 marks

    // Final prediction score
    const rawScore =
      frequencyWeight * 0.5 + recencyWeight * 0.3 + marksWeight * 0.2;

    // Convert to percentage (0-100)
    const score = Math.round(rawScore * 100);

    // Generate explanation reasons
    const reasons = generateReasons(stats, totalPapers, yearsSinceLastAppearance, avgMarks);

    chapterScores.push({
      chapter,
      score,
      frequencyWeight: Math.round(frequencyWeight * 100),
      recencyWeight: Math.round(recencyWeight * 100),
      marksWeight: Math.round(marksWeight * 100),
      appearances: stats.appearances.length,
      totalPapers,
      avgMarks: Math.round(avgMarks * 10) / 10,
      lastSeen: mostRecentAppearance,
      reasons,
    });
  }

  // Sort by score descending
  chapterScores.sort((a, b) => b.score - a.score);

  // Overall confidence: average of top 5 chapter scores
  const top5 = chapterScores.slice(0, 5);
  const overallConfidence =
    top5.length > 0
      ? Math.round(top5.reduce((sum, c) => sum + c.score, 0) / top5.length)
      : 0;

  return {
    chapterScores,
    overallConfidence,
    topChapters: chapterScores.slice(0, 10),
    analysisMetadata: {
      totalPapersAnalyzed: totalPapers,
      yearRange: `${oldestYear}-${mostRecentYear}`,
      totalQuestionsAnalyzed: papers.reduce((sum, p) => sum + p.questions.length, 0),
    },
  };
}

function generateReasons(
  stats: ChapterStats,
  totalPapers: number,
  yearsSinceLastAppearance: number,
  avgMarks: number
): string[] {
  const reasons: string[] = [];

  // Frequency reason
  const appearancePercent = Math.round((stats.appearances.length / totalPapers) * 100);
  reasons.push(
    `Appeared in ${stats.appearances.length} of last ${totalPapers} papers (${appearancePercent}%)`
  );

  // Recency reason
  if (yearsSinceLastAppearance === 0) {
    reasons.push("Appeared in the most recent paper");
  } else if (yearsSinceLastAppearance === 1) {
    reasons.push("Appeared last year — likely to return");
  } else if (yearsSinceLastAppearance <= 2) {
    reasons.push(`Last appeared ${yearsSinceLastAppearance} years ago`);
  } else {
    reasons.push(`Due for reappearance (last seen ${yearsSinceLastAppearance} years ago)`);
  }

  // Marks reason
  if (avgMarks >= 5) {
    reasons.push(`High marks contribution (avg ${avgMarks.toFixed(1)} marks per question)`);
  } else if (avgMarks >= 3) {
    reasons.push(`Moderate marks contribution (avg ${avgMarks.toFixed(1)} marks)`);
  } else {
    reasons.push(`Consistent short-answer presence (avg ${avgMarks.toFixed(1)} marks)`);
  }

  // Consistency reason
  if (stats.appearances.length >= totalPapers * 0.8) {
    reasons.push("Highly consistent — appears in almost every paper");
  } else if (stats.appearances.length >= totalPapers * 0.6) {
    reasons.push("Appears consistently across recent years");
  }

  // Question type diversity
  if (stats.questionTypes.length > 1) {
    reasons.push(`Tested in multiple formats: ${stats.questionTypes.join(", ")}`);
  }

  return reasons;
}

export function rankChapters(chapterScores: ChapterScore[]): ChapterScore[] {
  return [...chapterScores].sort((a, b) => b.score - a.score);
}

export function getMarksDistribution(
  chapterScores: ChapterScore[],
  totalMarks: number = 80
): Record<string, number> {
  const distribution: Record<string, number> = {};
  const topChapters = chapterScores.slice(0, 8);
  const totalScore = topChapters.reduce((sum, c) => sum + c.score, 0);

  for (const chapter of topChapters) {
    const proportion = chapter.score / totalScore;
    distribution[chapter.chapter] = Math.round(proportion * totalMarks);
  }

  return distribution;
}
