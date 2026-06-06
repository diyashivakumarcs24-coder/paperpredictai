"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { MarksDistribution } from "@/types";

interface MarksDistributionChartProps {
  data: MarksDistribution[];
}

const COLORS = ["#6366f1", "#8b5cf6", "#3b82f6", "#10b981", "#f59e0b", "#ef4444"];

const MARK_LABELS: Record<number, string> = {
  1: "1 Mark (MCQ)",
  2: "2 Marks (VSA)",
  3: "3 Marks (SA)",
  4: "4 Marks (Case)",
  5: "5 Marks (LA)",
};

export function MarksDistributionChart({ data }: MarksDistributionChartProps) {
  const chartData = data.map((item) => ({
    name: MARK_LABELS[item.marks] || `${item.marks} Marks`,
    value: item.count,
    marks: item.marks,
  }));

  return (
    <Card className="border-border/60">
      <CardHeader>
        <CardTitle className="text-base">Marks Distribution</CardTitle>
        <p className="text-xs text-muted-foreground">
          Distribution of questions by marks across all papers
        </p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="45%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={3}
              dataKey="value"
            >
              {chartData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
                fontSize: "12px",
              }}
              formatter={(value) => [`${value} questions`, ""]}
            />
            <Legend
              iconType="circle"
              iconSize={8}
              formatter={(value) => (
                <span style={{ fontSize: "11px", color: "hsl(var(--muted-foreground))" }}>
                  {value}
                </span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
