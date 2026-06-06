import { Card, CardContent } from "@/components/ui/card";
import { FileText, HelpCircle, Sparkles, TrendingUp } from "lucide-react";
import type { DashboardStats } from "@/types";

interface StatsCardsProps {
  stats: DashboardStats;
}

export function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      title: "Papers Uploaded",
      value: stats.papersUploaded,
      icon: FileText,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      description: "Total question papers",
    },
    {
      title: "Questions Extracted",
      value: stats.questionsExtracted,
      icon: HelpCircle,
      color: "text-green-500",
      bg: "bg-green-500/10",
      description: "From all papers",
    },
    {
      title: "Predictions Generated",
      value: stats.predictionsGenerated,
      icon: Sparkles,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
      description: "AI-generated papers",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map((card) => (
        <Card key={card.title} className="border-border/60">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{card.title}</p>
                <p className="text-3xl font-bold mt-1">{card.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{card.description}</p>
              </div>
              <div className={`w-10 h-10 rounded-lg ${card.bg} flex items-center justify-center`}>
                <card.icon className={`w-5 h-5 ${card.color}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
