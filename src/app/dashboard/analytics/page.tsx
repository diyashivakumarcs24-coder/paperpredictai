import { Suspense } from "react";
import {
  getChapterFrequency,
  getMarksDistribution,
  getYearlyTrends,
  getSubjectBreakdown,
} from "@/lib/actions/analytics.actions";
import { ChapterFrequencyChart } from "@/components/charts/chapter-frequency-chart";
import { MarksDistributionChart } from "@/components/charts/marks-distribution-chart";
import { YearlyTrendsChart } from "@/components/charts/yearly-trends-chart";
import { TopChaptersTable } from "@/components/charts/top-chapters-table";
import { Skeleton } from "@/components/ui/skeleton";

async function AnalyticsContent() {
  const [chapterFreq, marksDist, yearlyTrends, subjectBreakdown] = await Promise.all([
    getChapterFrequency(),
    getMarksDistribution(),
    getYearlyTrends(),
    getSubjectBreakdown(),
  ]);

  const hasData = chapterFreq.length > 0;

  if (!hasData) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center border-2 border-dashed border-border/60 rounded-xl">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
          <span className="text-2xl">📊</span>
        </div>
        <h3 className="text-lg font-semibold mb-2">No data to analyze yet</h3>
        <p className="text-muted-foreground text-sm max-w-sm">
          Upload at least one question paper to see analytics and trends.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChapterFrequencyChart data={chapterFreq} />
        <MarksDistributionChart data={marksDist} />
      </div>
      <YearlyTrendsChart data={yearlyTrends} />
      <TopChaptersTable data={chapterFreq} />
    </div>
  );
}

export default function AnalyticsPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Statistical analysis of your uploaded question papers
        </p>
      </div>
      <Suspense
        fallback={
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Skeleton className="h-80 rounded-xl" />
              <Skeleton className="h-80 rounded-xl" />
            </div>
            <Skeleton className="h-64 rounded-xl" />
          </div>
        }
      >
        <AnalyticsContent />
      </Suspense>
    </div>
  );
}
