"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Download,
  Printer,
  Copy,
  CheckCheck,
  FileText,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";

interface PredictionViewerProps {
  predictionId: string;
  paper: string;
  subject: string;
  confidenceScore: number;
  difficultyLevel: string;
}

const difficultyColors: Record<string, string> = {
  easy: "bg-green-500/10 text-green-500",
  medium: "bg-yellow-500/10 text-yellow-600",
  hard: "bg-red-500/10 text-red-500",
};

export function PredictionViewer({
  predictionId,
  paper,
  subject,
  confidenceScore,
  difficultyLevel,
}: PredictionViewerProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(paper);
    setCopied(true);
    toast.success("Paper copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${subject} - Predicted Paper</title>
          <style>
            body {
              font-family: 'Times New Roman', serif;
              max-width: 800px;
              margin: 0 auto;
              padding: 40px;
              line-height: 1.6;
              color: #000;
            }
            pre {
              white-space: pre-wrap;
              font-family: inherit;
              font-size: 12pt;
            }
            @media print {
              body { padding: 20px; }
            }
          </style>
        </head>
        <body>
          <pre>${paper}</pre>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  const handleDownloadPDF = async () => {
    try {
      // Dynamic import for jsPDF
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 15;
      const maxWidth = pageWidth - margin * 2;

      doc.setFont("helvetica");
      doc.setFontSize(10);

      const lines = doc.splitTextToSize(paper, maxWidth);
      let y = margin;

      for (const line of lines) {
        if (y > pageHeight - margin) {
          doc.addPage();
          y = margin;
        }
        doc.text(line, margin, y);
        y += 5;
      }

      doc.save(`${subject.replace(/\s+/g, "_")}_Predicted_Paper.pdf`);
      toast.success("PDF downloaded successfully");
    } catch (error) {
      toast.error("Failed to generate PDF");
    }
  };

  // Format paper text for display
  const formattedPaper = paper
    .split("\n")
    .map((line, i) => {
      const trimmed = line.trim();
      if (trimmed.startsWith("SECTION") || trimmed.startsWith("---")) {
        return (
          <div key={i} className="font-bold text-primary mt-4 mb-2 text-sm uppercase tracking-wide">
            {line}
          </div>
        );
      }
      if (trimmed.match(/^(General Instructions|Time:|Maximum Marks:)/i)) {
        return (
          <div key={i} className="font-semibold text-sm mt-2">
            {line}
          </div>
        );
      }
      if (trimmed.match(/^\d+\./)) {
        return (
          <div key={i} className="mt-2 text-sm">
            {line}
          </div>
        );
      }
      if (trimmed === "") {
        return <div key={i} className="h-2" />;
      }
      return (
        <div key={i} className="text-sm leading-relaxed">
          {line}
        </div>
      );
    });

  return (
    <Card className="border-border/60">
      <CardHeader>
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            <CardTitle className="text-base">Generated Paper</CardTitle>
            <Badge
              variant="secondary"
              className={`text-xs capitalize ${difficultyColors[difficultyLevel] || ""}`}
            >
              {difficultyLevel}
            </Badge>
            <Badge variant="secondary" className="text-xs">
              {confidenceScore}% confidence
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleCopy} className="h-8">
              {copied ? (
                <CheckCheck className="w-3.5 h-3.5 mr-1.5 text-green-500" />
              ) : (
                <Copy className="w-3.5 h-3.5 mr-1.5" />
              )}
              {copied ? "Copied" : "Copy"}
            </Button>
            <Button variant="outline" size="sm" onClick={handlePrint} className="h-8">
              <Printer className="w-3.5 h-3.5 mr-1.5" />
              Print
            </Button>
            <Button size="sm" onClick={handleDownloadPDF} className="h-8">
              <Download className="w-3.5 h-3.5 mr-1.5" />
              Download PDF
            </Button>
          </div>
        </div>
      </CardHeader>
      <Separator />
      <CardContent className="p-6">
        <div className="bg-muted/20 rounded-lg p-6 font-mono text-xs leading-relaxed max-h-[70vh] overflow-y-auto">
          {formattedPaper}
        </div>
      </CardContent>
    </Card>
  );
}
