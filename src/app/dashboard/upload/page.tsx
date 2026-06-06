import { Suspense } from "react";
import { getUserPapers } from "@/lib/actions/paper.actions";
import { UploadForm } from "@/components/forms/upload-form";
import { PapersGrid } from "@/components/forms/papers-grid";
import { Skeleton } from "@/components/ui/skeleton";

async function PapersContent() {
  const papers = await getUserPapers();
  return <PapersGrid papers={papers} />;
}

export default function UploadPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Upload Papers</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Upload CBSE question papers as PDFs. Our engine will extract questions and analyze patterns.
        </p>
      </div>

      <UploadForm />

      <div>
        <h2 className="text-lg font-semibold mb-4">Your Papers</h2>
        <Suspense
          fallback={
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-40 rounded-xl" />
              ))}
            </div>
          }
        >
          <PapersContent />
        </Suspense>
      </div>
    </div>
  );
}
