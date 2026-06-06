import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import type { ChapterFrequency } from "@/types";

interface TopChaptersTableProps {
  data: ChapterFrequency[];
}

export function TopChaptersTable({ data }: TopChaptersTableProps) {
  const maxCount = Math.max(...data.map((d) => d.count), 1);

  return (
    <Card className="border-border/60">
      <CardHeader>
        <CardTitle className="text-base">Top Chapters by Frequency</CardTitle>
        <p className="text-xs text-muted-foreground">
          Chapters ranked by number of appearances across all papers
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {data.slice(0, 10).map((item, index) => (
            <div key={item.chapter} className="flex items-center gap-4">
              <div className="w-6 text-xs font-mono text-muted-foreground text-right flex-shrink-0">
                {index + 1}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium truncate">{item.chapter}</span>
                  <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                    <span className="text-xs text-muted-foreground">{item.count}×</span>
                    <Badge variant="secondary" className="text-xs">
                      {item.percentage}%
                    </Badge>
                  </div>
                </div>
                <Progress
                  value={(item.count / maxCount) * 100}
                  className="h-1.5"
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
