import type { ExtractedQuestion } from "@/types";

export interface PDFExtractionResult {
  text: string;
  questions: ExtractedQuestion[];
  pageCount: number;
}

// Patterns for CBSE question paper parsing
const QUESTION_PATTERNS = [
  /^(?:Q(?:uestion)?\.?\s*)?(\d+)[:.)]?\s+(.+)/gim,
  /^(\d+)\s+(.+)/gim,
];

const MARKS_PATTERNS = [
  /\[(\d+)\s*(?:marks?|M)\]/gi,
  /\((\d+)\s*(?:marks?|M)\)/gi,
  /(\d+)\s*marks?/gi,
];

const CHAPTER_KEYWORDS: Record<string, string[]> = {
  "Real Numbers": ["real number", "euclid", "hcf", "lcm", "irrational", "rational"],
  Polynomials: ["polynomial", "zeroes", "quadratic", "cubic", "coefficient"],
  "Linear Equations": ["linear equation", "pair of linear", "simultaneous", "substitution", "elimination"],
  Quadratics: ["quadratic equation", "discriminant", "roots", "factorization", "completing the square"],
  "Arithmetic Progressions": ["arithmetic progression", "ap", "common difference", "nth term", "sum of n terms"],
  Triangles: ["triangle", "similar triangle", "pythagoras", "congruent", "bpt", "basic proportionality"],
  "Coordinate Geometry": ["coordinate", "distance formula", "section formula", "midpoint", "collinear"],
  Trigonometry: ["trigonometry", "sin", "cos", "tan", "angle of elevation", "angle of depression", "height and distance"],
  Circles: ["circle", "tangent", "chord", "arc", "sector", "segment", "radius"],
  "Areas Related to Circles": ["area of circle", "sector area", "segment area", "perimeter"],
  "Surface Areas and Volumes": ["surface area", "volume", "cylinder", "cone", "sphere", "hemisphere", "frustum"],
  Statistics: ["mean", "median", "mode", "frequency", "histogram", "ogive", "cumulative"],
  Probability: ["probability", "event", "sample space", "favourable", "random"],
  Constructions: ["construction", "tangent to circle", "divide segment", "similar triangle construction"],
};

function detectChapter(text: string): string {
  const lowerText = text.toLowerCase();
  for (const [chapter, keywords] of Object.entries(CHAPTER_KEYWORDS)) {
    if (keywords.some((kw) => lowerText.includes(kw))) {
      return chapter;
    }
  }
  return "General";
}

function detectMarks(text: string): number {
  for (const pattern of MARKS_PATTERNS) {
    const match = pattern.exec(text);
    if (match) {
      return parseInt(match[1]);
    }
  }
  // Infer from question type
  if (text.length < 100) return 1;
  if (text.length < 200) return 2;
  if (text.length < 400) return 3;
  return 5;
}

function detectQuestionType(text: string, marks: number): string {
  const lower = text.toLowerCase();
  if (lower.includes("choose") || lower.includes("select the correct") || marks === 1) {
    return "MCQ";
  }
  if (marks <= 2) return "SHORT_ANSWER";
  if (marks <= 3) return "SHORT_ANSWER";
  if (marks >= 5) return "LONG_ANSWER";
  return "SHORT_ANSWER";
}

export function parseQuestionsFromText(text: string): ExtractedQuestion[] {
  const questions: ExtractedQuestion[] = [];

  const cleaned = text
    .replace(/\r/g, "")
    .replace(/\t/g, " ")
    .replace(/[ ]{2,}/g, " ");

  const blocks = cleaned.split(
    /\n\s*(?:Q\.?\s*)?\d+\s*[.)]?\s*/gi
  );

  const matches = cleaned.match(
    /\n\s*(?:Q\.?\s*)?\d+\s*[.)]?\s*/gi
  );

  if (!matches || blocks.length <= 1) {
    return extractFromUnstructuredText(text);
  }

  for (let i = 1; i < blocks.length; i++) {
    const questionText = blocks[i].trim();

    if (questionText.length < 15) continue;

    const marks = detectMarks(questionText);
    const chapter = detectChapter(questionText);
    const questionType = detectQuestionType(
      questionText,
      marks
    );

    questions.push({
      questionText,
      chapter,
      marks,
      questionType,
    });
  }

  return questions;
}

function extractFromUnstructuredText(text: string): ExtractedQuestion[] {
  const questions: ExtractedQuestion[] = [];
  const sentences = text.split(/[.?!]/).filter((s) => s.trim().length > 30);

  for (const sentence of sentences.slice(0, 30)) {
    const trimmed = sentence.trim();
    if (trimmed.length > 30) {
      const marks = detectMarks(trimmed);
      const chapter = detectChapter(trimmed);
      const questionType = detectQuestionType(trimmed, marks);

      questions.push({
        questionText: trimmed + "?",
        chapter,
        marks,
        questionType,
      });
    }
  }

  return questions;
}

export async function extractTextFromPDF(buffer: Buffer): Promise<PDFExtractionResult> {
  try {
    // Dynamic import to avoid SSR issues
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const pdfParse = require("pdf-parse");
    const data = await pdfParse(buffer);
    const text = data.text || "";
    const questions = parseQuestionsFromText(text);

console.log("========== PDF EXTRACTION ==========");
console.log("TEXT LENGTH:", text.length);
console.log("QUESTIONS FOUND:", questions.length);
console.log("FIRST 2000 CHARS:");
console.log(text.substring(0, 2000));
console.log("====================================");

    return {
      text,
      questions,
      pageCount: data.numpages,
    };
  } catch (error) {
    console.error("PDF extraction error:", error);
    // Return empty result on error
    return {
      text: "",
      questions: [],
      pageCount: 0,
    };
  }
}
