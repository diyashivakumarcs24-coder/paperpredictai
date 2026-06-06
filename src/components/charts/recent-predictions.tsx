import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Sparkles, ArrowRight } from "lucide-react";

interface Prediction {
  id: string;
  subject: string;
  confidenceScore: number;
  difficultyLevel: string;
  createdAt: Date;
}

interface RecentPredictionsProps {
  predictions: Prediction[];
}

const difficultyColors: Record<string, string> = {
  easy: "bg-green-500/10 text-green-500",
  medium: "bg-yellow-500/10 text-yellow-600",
  hard: "bg-red-500/10 text-red-500",
};

export function RecentPredictions({ predictions }: RecentPredictionsProps) {
  if (predictions.length === 0) {
    return (
      <Card className="border-border/60">
        <CardContent className="flex flex-col items-center justify-center py-10 text-center">
          <Sparkles className="w-8 h-8 text-muted-foreground mb-3" />
          <p className="text-sm text-muted-foreground">No predictions generated yet</p>
          <Link href="/dashboard/predict" className="mt-3">
            <Button size="sm" variant="outline">
              Generate your first prediction
            </Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-border/60">
      <CardHeader className="pb-3 flex flex-row items-center justify-between">
        <CardTitle className="text-base">Recent Predictions</CardTitle>
        <Link href="/dashboard/history">
          <Button variant="ghost" size="sm" className="text-xs h-7">
            View all
            <ArrowRight className="w-3 h-3 ml-1" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent className="space-y-3">
        {predictions.map((prediction) => (
          <Link key={prediction.id} href={`/dashboard/history/${prediction.id}`}>
            <div className="p-4 rounded-lg border border-border/60 hover:border-primary/40 transition-colors cursor-pointer">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium">{prediction.subject}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant="secondary"
                    className={`text-xs capitalize ${difficultyColors[prediction.difficultyLevel] || ""}`}
                  >
                    {prediction.difficultyLevel}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {new Date(prediction.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Progress value={prediction.confidenceScore} className="flex-1 h-1.5" />
                <span className="text-xs font-medium text-primary">
                  {prediction.confidenceScore}%
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Confidence score
              </p>
            </div>
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
