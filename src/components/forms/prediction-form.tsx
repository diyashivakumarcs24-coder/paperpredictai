"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { generatePrediction } from "@/lib/actions/prediction.actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Sparkles,
  FileText,
  CheckSquare,
  Square,
  Loader2,
  Brain,
  BarChart3,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import type { DifficultyLevel } from "@/types";

interface Paper {
  id: string;
  title: string;
  subject: string;
  year: number;
  questions: { id: string }[];
}

interface PredictionFormProps {
  papers: Paper[];
}

const SUBJECTS = ["Mathematics", "Science", "English", "Social Science", "Hindi"];

const DIFFICULTY_OPTIONS: { value: DifficultyLevel; label: string; desc: string; color: string }[] = [
  { value: "easy", label: "Easy", desc: "Direct formula-based questions", color: "text-green-500 border-green-500/30 bg-green-500/5" },
  { value: "medium", label: "Medium", desc: "Standard CBSE difficulty", color: "text-yellow-500 border-yellow-500/30 bg-yellow-500/5" },
  { value: "hard", label: "Hard", desc: "Complex multi-step problems", color: "text-red-500 border-red-500/30 bg-red-500/5" },
];

const GENERATION_STEPS = [
  { icon: BarChart3, label: "Analyzing paper patterns..." },
  { icon: Brain, label: "Calculating chapter scores..." },
  { icon: Zap, label: "Running prediction engine..." },
  { icon: Sparkles, label: "Generating paper with AI..." },
];

export function PredictionForm({ papers }: PredictionFormProps) {
  const router = useRouter();
  const [selectedSubject, setSelectedSubject] = useState<string>("");
  const [selectedPaperIds, setSelectedPaperIds] = useState<string[]>([]);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>("medium");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const filteredPapers = selectedSubject
    ? papers.filter((p) => p.subject === selectedSubject)
    : papers;

  const togglePaper = (paperId: string) => {
    setSelectedPaperIds((prev) =>
      prev.includes(paperId) ? prev.filter((id) => id !== paperId) : [...prev, paperId]
    );
  };

  const selectAll = () => {
    setSelectedPaperIds(filteredPapers.map((p) => p.id));
  };

  const clearAll = () => {
    setSelectedPaperIds([]);
  };

  const handleGenerate = async () => {
    if (!selectedSubject) {
      toast.error("Please select a subject");
      return;
    }
    if (selectedPaperIds.length === 0) {
      toast.error("Please select at least one paper");
      return;
    }

    setIsGenerating(true);
    setProgress(0);
    setGenerationStep(0);

    // Simulate progress steps
    const stepInterval = setInterval(() => {
      setGenerationStep((prev) => {
        if (prev < GENERATION_STEPS.length - 1) {
          setProgress(((prev + 1) / GENERATION_STEPS.length) * 80);
          return prev + 1;
        }
        return prev;
      });
    }, 2000);

    try {
      const result = await generatePrediction(
        selectedSubject,
        selectedPaperIds,
        difficulty
      );

      clearInterval(stepInterval);
      setProgress(100);

      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success("Prediction generated successfully!");
        router.push(`/dashboard/history/${result.predictionId}`);
      }
    } catch (error) {
      clearInterval(stepInterval);
      toast.error("Failed to generate prediction. Please try again.");
    } finally {
      setIsGenerating(false);
      setProgress(0);
      setGenerationStep(0);
    }
  };

  return (
    <div className="space-y-6">
      {/* Configuration */}
      <Card className="border-border/60">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Brain className="w-4 h-4" />
            Prediction Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Subject selection */}
          <div className="space-y-2">
            <Label>Subject</Label>
            <Select onValueChange={(val: string | null) => { if (val) { setSelectedSubject(val); setSelectedPaperIds([]); } }}>
              <SelectTrigger className="w-full sm:w-64">
                <SelectValue placeholder="Select subject to predict" />
              </SelectTrigger>
              <SelectContent>
                {SUBJECTS.map((subject) => (
                  <SelectItem key={subject} value={subject}>
                    {subject}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Difficulty */}
          <div className="space-y-2">
            <Label>Difficulty Level</Label>
            <div className="flex gap-3">
              {DIFFICULTY_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setDifficulty(opt.value)}
                  className={cn(
                    "flex-1 p-3 rounded-lg border-2 text-left transition-all",
                    difficulty === opt.value
                      ? opt.color + " border-current"
                      : "border-border/60 hover:border-border"
                  )}
                >
                  <div className={cn("text-sm font-semibold", difficulty === opt.value ? opt.color.split(" ")[0] : "")}>
                    {opt.label}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Paper selection */}
      {selectedSubject && (
        <Card className="border-border/60">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Select Papers ({selectedPaperIds.length}/{filteredPapers.length} selected)
              </CardTitle>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" onClick={selectAll} className="text-xs h-7">
                  Select All
                </Button>
                <Button variant="ghost" size="sm" onClick={clearAll} className="text-xs h-7">
                  Clear
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {filteredPapers.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-6">
                No {selectedSubject} papers uploaded yet
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {filteredPapers.map((paper) => {
                  const isSelected = selectedPaperIds.includes(paper.id);
                  return (
                    <button
                      key={paper.id}
                      type="button"
                      onClick={() => togglePaper(paper.id)}
                      className={cn(
                        "p-4 rounded-lg border-2 text-left transition-all",
                        isSelected
                          ? "border-primary bg-primary/5"
                          : "border-border/60 hover:border-border"
                      )}
                    >
                      <div className="flex items-start gap-3">
                        {isSelected ? (
                          <CheckSquare className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        ) : (
                          <Square className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{paper.title}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="secondary" className="text-xs">
                              {paper.year}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {paper.questions.length} questions
                            </span>
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Generation progress */}
      {isGenerating && (
        <Card className="border-primary/30 bg-primary/5">
          <CardContent className="py-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">Generating your predicted paper...</span>
                <span className="text-muted-foreground">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
              <div className="space-y-2">
                {GENERATION_STEPS.map((step, index) => (
                  <div
                    key={step.label}
                    className={cn(
                      "flex items-center gap-3 text-sm transition-all",
                      index <= generationStep ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {index < generationStep ? (
                      <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-xs">✓</span>
                      </div>
                    ) : index === generationStep ? (
                      <Loader2 className="w-4 h-4 animate-spin text-primary flex-shrink-0" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border border-border flex-shrink-0" />
                    )}
                    {step.label}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Generate button */}
      <div className="flex items-center gap-4">
        <Button
          onClick={handleGenerate}
          disabled={isGenerating || !selectedSubject || selectedPaperIds.length === 0}
          size="lg"
          className="px-8"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 mr-2" />
              Generate Predicted Paper
            </>
          )}
        </Button>
        {selectedPaperIds.length > 0 && (
          <p className="text-sm text-muted-foreground">
            Analyzing {selectedPaperIds.length} paper{selectedPaperIds.length > 1 ? "s" : ""}
          </p>
        )}
      </div>
    </div>
  );
}
