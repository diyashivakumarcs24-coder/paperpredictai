import { Suspense } from "react";
import Link from "next/link";
import { getUserPredictions } from "@/lib/actions/prediction.actions";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Sparkles, ArrowRight, History, Plus } from "lucide-react";

const difficultyColors: Record<string, string> = {
  easy: "bg-green-500/10 text-green-500",
  medium: "bg-yellow-500/10 text-yellow-600",
  hard: "bg-red-500/10 text-red-500",
};

async function HistoryContent() {
  const predictions = await getUserPredictions();

  if (predictions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center border-2 border-dashed border-border/60 rounded-xl">
        <History className="w-12 h-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">No predictions yet</h3>
        <p className="text-muted-foreground text-sm max-w-sm mb-6">
          Generate your first AI-powered predicted question paper
        </p>
        <Link href="/dashboard/predict">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Generate Prediction
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {predictions.map((prediction) => {
        const chapterScores = (prediction.chapterScores as any[]) || [];
        const topChapters = chapterScores.slice(0, 3);

        return (
          <Link key={prediction.id} href={`/dashboard/history/${prediction.id}`}>
            <Card className="border-border/60 hover:border-primary/40 transition-colors cursor-pointer h-full group">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-primary" />
                  </div>
                  <Badge
                    variant="secondary"
                    className={`text-xs capitalize ${difficultyColors[prediction.difficultyLevel] || ""}`}
                  >
                    {prediction.difficultyLevel}
                  </Badge>
                </div>

                <h3 className="font-semibold text-sm mb-1">{prediction.subject}</h3>
                <p className="text-xs text-muted-foreground mb-3">
                  {new Date(prediction.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </p>

                <div className="space-y-1.5 mb-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Confidence</span>
                    <span className="font-medium text-primary">
                      {prediction.confidenceScore}%
                    </span>
                  </div>
                  <Progress value={prediction.confidenceScore} className="h-1.5" />
                </div>

                {topChapters.length > 0 && (
                  <div className="space-y-1">
                    {topChapters.map((ch: any) => (
                      <div key={ch.chapter} className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground truncate">{ch.chapter}</span>
                        <span className="text-primary font-medium ml-2">{ch.score}%</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex items-center gap-1 mt-3 text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>View paper</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </CardContent>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}

export default function HistoryPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Prediction History</h1>
          <p className="text-muted-foreground text-sm mt-1">
            All your AI-generated predicted question papers
          </p>
        </div>
        <Link href="/dashboard/predict">
          <Button size="sm">
            <Plus className="w-4 h-4 mr-2" />
            New Prediction
          </Button>
        </Link>
      </div>
      <Suspense
        fallback={
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-48 rounded-xl" />
            ))}
          </div>
        }
      >
        <HistoryContent />
      </Suspense>
    </div>
  );
}
