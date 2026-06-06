"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { ChevronDown, ChevronUp, Brain, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ChapterScore } from "@/types";

interface ChapterExplanationPanelProps {
  chapterScores: ChapterScore[];
}

function getScoreColor(score: number): string {
  if (score >= 80) return "text-green-500";
  if (score >= 60) return "text-yellow-500";
  return "text-orange-500";
}

function getScoreBg(score: number): string {
  if (score >= 80) return "bg-green-500";
  if (score >= 60) return "bg-yellow-500";
  return "bg-orange-500";
}

export function ChapterExplanationPanel({ chapterScores }: ChapterExplanationPanelProps) {
  const [expandedChapter, setExpandedChapter] = useState<string | null>(
    chapterScores[0]?.chapter || null
  );

  if (chapterScores.length === 0) {
    return (
      <Card className="border-border/60">
        <CardContent className="py-8 text-center">
          <p className="text-sm text-muted-foreground">No chapter data available</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-border/60">
      <CardHeader>
        <CardTitle className="text-base flex items-center gap-2">
          <Brain className="w-4 h-4 text-primary" />
          Prediction Explanation
        </CardTitle>
        <p className="text-xs text-muted-foreground">
          Why each chapter was selected
        </p>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-border/60 max-h-[70vh] overflow-y-auto">
          {chapterScores.slice(0, 10).map((chapter, index) => {
            const isExpanded = expandedChapter === chapter.chapter;
            return (
              <div key={chapter.chapter}>
                <button
                  type="button"
                  onClick={() =>
                    setExpandedChapter(isExpanded ? null : chapter.chapter)
                  }
                  className="w-full p-4 text-left hover:bg-muted/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-mono text-muted-foreground">
                        {index + 1}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium truncate">
                          {chapter.chapter}
                        </span>
                        <span
                          className={cn(
                            "text-sm font-bold ml-2 flex-shrink-0",
                            getScoreColor(chapter.score)
                          )}
                        >
                          {chapter.score}%
                        </span>
                      </div>
                      <Progress
                        value={chapter.score}
                        className="h-1"
                      />
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4 bg-muted/10">
                    {/* Score breakdown */}
                    <div className="grid grid-cols-3 gap-2 mb-3">
                      <div className="text-center p-2 rounded-lg bg-muted/30">
                        <div className="text-xs text-muted-foreground">Frequency</div>
                        <div className="text-sm font-bold text-blue-500">
                          {chapter.frequencyWeight}%
                        </div>
                      </div>
                      <div className="text-center p-2 rounded-lg bg-muted/30">
                        <div className="text-xs text-muted-foreground">Recency</div>
                        <div className="text-sm font-bold text-purple-500">
                          {chapter.recencyWeight}%
                        </div>
                      </div>
                      <div className="text-center p-2 rounded-lg bg-muted/30">
                        <div className="text-xs text-muted-foreground">Marks</div>
                        <div className="text-sm font-bold text-green-500">
                          {chapter.marksWeight}%
                        </div>
                      </div>
                    </div>

                    <Separator className="mb-3" />

                    {/* Reasons */}
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                        Why selected:
                      </p>
                      {chapter.reasons.map((reason, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-xs text-muted-foreground leading-relaxed">
                            {reason}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Stats */}
                    <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                      <span>
                        Appeared in{" "}
                        <strong className="text-foreground">{chapter.appearances}</strong>/
                        {chapter.totalPapers} papers
                      </span>
                      <span>·</span>
                      <span>
                        Last seen:{" "}
                        <strong className="text-foreground">{chapter.lastSeen}</strong>
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
