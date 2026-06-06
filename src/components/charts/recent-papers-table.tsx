import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText } from "lucide-react";

interface Paper {
  id: string;
  title: string;
  subject: string;
  year: number;
  createdAt: Date;
  questions: { id: string }[];
}

interface RecentPapersTableProps {
  papers: Paper[];
}

const subjectColors: Record<string, string> = {
  Mathematics: "bg-blue-500/10 text-blue-500",
  Science: "bg-green-500/10 text-green-500",
  English: "bg-yellow-500/10 text-yellow-600",
  "Social Science": "bg-orange-500/10 text-orange-500",
  Hindi: "bg-red-500/10 text-red-500",
};

export function RecentPapersTable({ papers }: RecentPapersTableProps) {
  if (papers.length === 0) {
    return (
      <Card className="border-border/60">
        <CardContent className="flex flex-col items-center justify-center py-10 text-center">
          <FileText className="w-8 h-8 text-muted-foreground mb-3" />
          <p className="text-sm text-muted-foreground">No papers uploaded yet</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-border/60">
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Recent Papers</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-border/60">
          {papers.map((paper) => (
            <div
              key={paper.id}
              className="flex items-center gap-4 px-6 py-3 hover:bg-muted/30 transition-colors"
            >
              <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                <FileText className="w-4 h-4 text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{paper.title}</p>
                <p className="text-xs text-muted-foreground">
                  {paper.questions.length} questions extracted
                </p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <Badge
                  variant="secondary"
                  className={`text-xs ${subjectColors[paper.subject] || "bg-muted text-muted-foreground"}`}
                >
                  {paper.subject}
                </Badge>
                <span className="text-xs text-muted-foreground font-mono">{paper.year}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
