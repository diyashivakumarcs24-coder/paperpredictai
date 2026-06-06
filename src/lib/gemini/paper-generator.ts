import { generateWithGemini } from "./client";
import type { ChapterScore } from "@/types";

interface GeneratePaperOptions {
  subject: string;
  chapterScores: ChapterScore[];
  difficultyLevel: "easy" | "medium" | "hard";
  totalMarks?: number;
  className?: string;
}

export async function generatePredictedPaper(
  options: GeneratePaperOptions
): Promise<string> {
  const {
    subject,
    chapterScores,
    difficultyLevel,
    totalMarks = 80,
    className = "10",
  } = options;

  const topChapters = chapterScores.slice(0, 10);

  const chapterList = topChapters
    .map(
      (c, i) =>
        `${i + 1}. ${c.chapter} (Confidence: ${c.score}%, Avg Marks: ${c.avgMarks})`
    )
    .join("\n");

  const difficultyInstructions = {
    easy: "Focus on direct formula-based questions, definitions, and straightforward applications. Avoid complex multi-step problems.",
    medium: "Mix of direct questions and application-based problems. Include some multi-step problems. Standard CBSE difficulty.",
    hard: "Include challenging application problems, proof-based questions, and complex multi-step problems. Higher-order thinking questions.",
  };

  const prompt = `You are an expert CBSE Class ${className} ${subject} question paper setter with 20+ years of experience.

Generate a complete, realistic CBSE Class ${className} ${subject} predicted question paper for the upcoming board exam.

PREDICTED CHAPTERS (based on statistical analysis of previous 10 years):
${chapterList}

PAPER SPECIFICATIONS:
- Subject: ${subject}
- Class: ${className}
- Total Marks: ${totalMarks}
- Time: 3 Hours
- Difficulty Level: ${difficultyLevel.toUpperCase()}
- Difficulty Instructions: ${difficultyInstructions[difficultyLevel]}

CBSE PAPER STRUCTURE (strictly follow this):
Section A: Multiple Choice Questions (MCQ) - 20 questions × 1 mark = 20 marks
  - Questions 1-20: 1 mark each
  
Section B: Very Short Answer - 5 questions × 2 marks = 10 marks
  - Questions 21-25: 2 marks each
  
Section C: Short Answer - 6 questions × 3 marks = 18 marks
  - Questions 26-31: 3 marks each
  
Section D: Long Answer - 4 questions × 5 marks = 20 marks
  - Questions 32-35: 5 marks each
  
Section E: Case Study Based - 3 questions × 4 marks = 12 marks
  - Questions 36-38: 4 marks each (with sub-parts)

IMPORTANT INSTRUCTIONS:
1. Generate REALISTIC, educationally sound questions
2. Distribute questions proportionally based on chapter confidence scores
3. Higher confidence chapters should have more questions
4. Include proper mathematical notation where needed
5. Case study questions should have a real-world context
6. Each question must be clearly numbered
7. Include internal choice options for Section D questions (OR)
8. Questions should be original and not copied from any specific paper

FORMAT:
Start with the paper header, then each section clearly labeled.
Use this exact format:

---
CENTRAL BOARD OF SECONDARY EDUCATION
CLASS ${className} ${subject.toUpperCase()} - PREDICTED PAPER
Time: 3 Hours | Maximum Marks: ${totalMarks}
---

General Instructions:
1. This question paper contains 38 questions.
2. All questions are compulsory.
3. This question paper is divided into five sections A, B, C, D and E.
...

SECTION A (Multiple Choice Questions)
[Questions 1-20]

SECTION B (Very Short Answer)
[Questions 21-25]

SECTION C (Short Answer)
[Questions 26-31]

SECTION D (Long Answer)
[Questions 32-35]

SECTION E (Case Study Based)
[Questions 36-38]
---

Generate the complete paper now:`;

  return await generateWithGemini(prompt);
}

export async function generateAnswerKey(
  paper: string,
  subject: string
): Promise<string> {
  const prompt = `You are an expert CBSE ${subject} teacher.

Based on the following question paper, generate a comprehensive answer key with step-by-step solutions.

QUESTION PAPER:
${paper.substring(0, 3000)}...

Generate answers for all sections. For MCQs, provide the correct option with brief explanation.
For descriptive questions, provide complete step-by-step solutions.

Format the answer key clearly with question numbers matching the paper.`;

  return await generateWithGemini(prompt);
}
