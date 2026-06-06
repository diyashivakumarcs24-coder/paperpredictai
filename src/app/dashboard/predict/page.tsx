import { Suspense } from "react";
import { getUserPapers } from "@/lib/actions/paper.actions";
import { PredictionForm } from "@/components/forms/prediction-form";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { Upload, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

async function PredictionContent() {
  const papers = await getUserPapers();

  if (papers.length === 0) {
    return (
      <Card className="border-dashed border-2 border-border/60">
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
            <Upload className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-2">No papers uploaded yet</h3>
          <p className="text-muted-foreground text-sm max-w-sm mb-6">
            You need to upload at least one CBSE question paper before generating a prediction.
          </p>
          <Link href="/dashboard/upload">
            <Button>
              <Upload className="w-4 h-4 mr-2" />
              Upload Papers
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  return <PredictionForm papers={papers} />;
}

export default function PredictPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Generate Prediction</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Select papers, configure settings, and let AI generate your predicted question paper
        </p>
      </div>
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <PredictionContent />
      </Suspense>
    </div>
  );
}
