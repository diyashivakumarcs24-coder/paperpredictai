import { Suspense } from "react";
import Link from "next/link";
import { getDashboardStats } from "@/lib/actions/analytics.actions";
import { getUserPapers } from "@/lib/actions/paper.actions";
import { getUserPredictions } from "@/lib/actions/prediction.actions";
import { StatsCards } from "@/components/charts/stats-cards";
import { RecentPapersTable } from "@/components/charts/recent-papers-table";
import { RecentPredictions } from "@/components/charts/recent-predictions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Upload, Sparkles, ArrowRight, BookOpen } from "lucide-react";

async function DashboardContent() {
  const [stats, papers, predictions] = await Promise.all([
    getDashboardStats(),
    getUserPapers(),
    getUserPredictions(),
  ]);

  const recentPapers = papers.slice(0, 5);
  const recentPredictions = predictions.slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Stats */}
      <StatsCards stats={stats} />

      {/* Quick actions */}
      {papers.length === 0 && (
        <Card className="border-dashed border-2 border-border/60">
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <BookOpen className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Get started with PaperPredict AI</h3>
            <p className="text-muted-foreground text-sm max-w-sm mb-6">
              Upload your first CBSE question paper to begin analyzing patterns and generating predictions.
            </p>
            <div className="flex gap-3">
              <Link href="/dashboard/upload">
                <Button>
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Paper
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      )}

      {papers.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick actions */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
              Quick Actions
            </h2>
            <Link href="/dashboard/upload">
              <div className="p-4 rounded-xl border border-border/60 bg-card hover:border-primary/40 transition-colors cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-500/10 flex items-center justify-center">
                    <Upload className="w-4 h-4 text-blue-500" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">Upload Paper</div>
                    <div className="text-xs text-muted-foreground">Add more papers</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                </div>
              </div>
            </Link>
            <Link href="/dashboard/predict">
              <div className="p-4 rounded-xl border border-border/60 bg-card hover:border-primary/40 transition-colors cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-purple-500/10 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-purple-500" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">Generate Prediction</div>
                    <div className="text-xs text-muted-foreground">AI-powered paper</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                </div>
              </div>
            </Link>
          </div>

          {/* Recent predictions */}
          <div className="lg:col-span-2">
            <RecentPredictions predictions={recentPredictions} />
          </div>
        </div>
      )}

      {/* Recent papers */}
      {recentPapers.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
              Recent Papers
            </h2>
            <Link href="/dashboard/upload">
              <Button variant="ghost" size="sm" className="text-xs">
                View all
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            </Link>
          </div>
          <RecentPapersTable papers={recentPapers} />
        </div>
      )}
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-28 rounded-xl" />
        ))}
      </div>
      <Skeleton className="h-64 rounded-xl" />
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Overview of your papers, analytics, and predictions
        </p>
      </div>
      <Suspense fallback={<DashboardSkeleton />}>
        <DashboardContent />
      </Suspense>
    </div>
  );
}
