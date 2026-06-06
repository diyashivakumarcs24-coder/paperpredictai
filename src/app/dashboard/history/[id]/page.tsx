import { notFound } from "next/navigation";
import { getPredictionById } from "@/lib/actions/prediction.actions";
import { PredictionViewer } from "@/components/prediction/prediction-viewer";
import { ChapterExplanationPanel } from "@/components/prediction/chapter-explanation-panel";
import type { ChapterScore } from "@/types";

interface PredictionDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function PredictionDetailPage({ params }: PredictionDetailPageProps) {
  const { id } = await params;
  const prediction = await getPredictionById(id);

  if (!prediction) {
    notFound();
  }

  const chapterScores = (prediction.chapterScores as unknown as ChapterScore[]) || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{prediction.subject} — Predicted Paper</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Generated on{" "}
            {new Date(prediction.createdAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}{" "}
            · Confidence: {prediction.confidenceScore}% · {prediction.difficultyLevel} difficulty
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Paper viewer */}
        <div className="xl:col-span-2">
          <PredictionViewer
            predictionId={prediction.id}
            paper={prediction.generatedPaper}
            subject={prediction.subject}
            confidenceScore={prediction.confidenceScore}
            difficultyLevel={prediction.difficultyLevel}
          />
        </div>

        {/* Chapter explanation panel */}
        <div>
          <ChapterExplanationPanel chapterScores={chapterScores} />
        </div>
      </div>
    </div>
  );
}
