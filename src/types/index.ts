export interface ExtractedQuestion {
  questionText: string;
  chapter: string;
  marks: number;
  questionType: string;
}

export interface ChapterScore {
  chapter: string;
  score: number;
  frequencyWeight: number;
  recencyWeight: number;
  marksWeight: number;
  appearances: number;
  totalPapers: number;
  avgMarks: number;
  lastSeen: number;
  reasons: string[];
}

export interface PaperWithQuestions {
  id: string;
  year: number;
  subject: string;
  questions: ExtractedQuestion[];
}

export interface PredictionInput {
  papers: PaperWithQuestions[];
  currentYear: number;
  subject: string;
}

export interface PredictionResult {
  chapterScores: ChapterScore[];
  overallConfidence: number;
  topChapters: ChapterScore[];
  analysisMetadata: {
    totalPapersAnalyzed: number;
    yearRange: string;
    totalQuestionsAnalyzed: number;
  };
}

export interface DashboardStats {
  papersUploaded: number;
  questionsExtracted: number;
  predictionsGenerated: number;
}

export interface ChapterFrequency {
  chapter: string;
  count: number;
  percentage: number;
}

export interface MarksDistribution {
  marks: number;
  count: number;
}

export interface YearlyTrend {
  year: number;
  questionCount: number;
  avgMarks: number;
}

export type DifficultyLevel = "easy" | "medium" | "hard";

export interface GeneratePaperRequest {
  subject: string;
  difficultyLevel: DifficultyLevel;
  paperIds: string[];
}

export interface UploadPaperRequest {
  title: string;
  subject: string;
  year: number;
  file: File;
}
