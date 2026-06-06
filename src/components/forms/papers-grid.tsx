"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { deletePaper } from "@/lib/actions/paper.actions";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FileText, Trash2, Calendar, HelpCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface Paper {
  id: string;
  title: string;
  subject: string;
  year: number;
  createdAt: Date;
  questions: { id: string; chapter: string; marks: number; questionType: string }[];
}

interface PapersGridProps {
  papers: Paper[];
}

const subjectColors: Record<string, string> = {
  Mathematics: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  Science: "bg-green-500/10 text-green-500 border-green-500/20",
  English: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
  "Social Science": "bg-orange-500/10 text-orange-500 border-orange-500/20",
  Hindi: "bg-red-500/10 text-red-500 border-red-500/20",
};

export function PapersGrid({ papers }: PapersGridProps) {
  const router = useRouter();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const handleDelete = async (paperId: string) => {
    setDeletingId(paperId);
    try {
      const result = await deletePaper(paperId);
      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success("Paper deleted successfully");
        router.refresh();
      }
    } catch {
      toast.error("Failed to delete paper");
    } finally {
      setDeletingId(null);
      setConfirmDeleteId(null);
    }
  };

  if (papers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center border-2 border-dashed border-border/60 rounded-xl">
        <FileText className="w-10 h-10 text-muted-foreground mb-3" />
        <h3 className="text-sm font-medium mb-1">No papers uploaded yet</h3>
        <p className="text-xs text-muted-foreground">
          Upload your first CBSE question paper above
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {papers.map((paper) => {
          const uniqueChapters = [...new Set(paper.questions.map((q) => q.chapter))];
          return (
            <Card
              key={paper.id}
              className="border-border/60 hover:border-primary/30 transition-colors group"
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center">
                    <FileText className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                    onClick={() => setConfirmDeleteId(paper.id)}
                    disabled={deletingId === paper.id}
                  >
                    {deletingId === paper.id ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Trash2 className="w-3.5 h-3.5" />
                    )}
                  </Button>
                </div>

                <h3 className="font-medium text-sm mb-1 line-clamp-1">{paper.title}</h3>

                <div className="flex items-center gap-2 mb-3">
                  <Badge
                    variant="secondary"
                    className={`text-xs ${subjectColors[paper.subject] || ""}`}
                  >
                    {paper.subject}
                  </Badge>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    {paper.year}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <HelpCircle className="w-3 h-3" />
                    <span>{paper.questions.length} questions</span>
                  </div>
                  <div className="text-muted-foreground">
                    {uniqueChapters.length} chapters
                  </div>
                </div>

                {uniqueChapters.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1">
                    {uniqueChapters.slice(0, 3).map((chapter) => (
                      <span
                        key={chapter}
                        className="text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground"
                      >
                        {chapter}
                      </span>
                    ))}
                    {uniqueChapters.length > 3 && (
                      <span className="text-xs text-muted-foreground">
                        +{uniqueChapters.length - 3} more
                      </span>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Delete confirmation dialog */}
      <Dialog
        open={!!confirmDeleteId}
        onOpenChange={() => setConfirmDeleteId(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Paper</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this paper? This action cannot be undone.
              All extracted questions will also be deleted.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmDeleteId(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => confirmDeleteId && handleDelete(confirmDeleteId)}
              disabled={!!deletingId}
            >
              {deletingId ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Deleting...
                </>
              ) : (
                "Delete"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
