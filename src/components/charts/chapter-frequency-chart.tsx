"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ChapterFrequency } from "@/types";

interface ChapterFrequencyChartProps {
  data: ChapterFrequency[];
}

const COLORS = [
  "#6366f1", "#8b5cf6", "#a78bfa", "#7c3aed", "#4f46e5",
  "#3b82f6", "#06b6d4", "#10b981", "#f59e0b", "#ef4444",
];

export function ChapterFrequencyChart({ data }: ChapterFrequencyChartProps) {
  const chartData = data.slice(0, 10).map((item) => ({
    chapter: item.chapter.length > 12 ? item.chapter.substring(0, 12) + "..." : item.chapter,
    fullChapter: item.chapter,
    count: item.count,
    percentage: item.percentage,
  }));

  return (
    <Card className="border-border/60">
      <CardHeader>
        <CardTitle className="text-base">Chapter Frequency</CardTitle>
        <p className="text-xs text-muted-foreground">
          Most frequently appearing chapters across all papers
        </p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
            <XAxis
              dataKey="chapter"
              tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
              angle={-45}
              textAnchor="end"
              interval={0}
            />
            <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
                fontSize: "12px",
              }}
              formatter={(value, name, props) => [
                `${value} times (${props.payload.percentage}%)`,
                props.payload.fullChapter,
              ]}
            />
            <Bar dataKey="count" radius={[4, 4, 0, 0]}>
              {chartData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
