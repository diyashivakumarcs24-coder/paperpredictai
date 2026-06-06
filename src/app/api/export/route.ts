import { NextRequest, NextResponse } from "next/server";
import { getSessionFromCookie } from "@/lib/auth/auth";
import { prisma } from "@/lib/database/prisma";

export async function GET(request: NextRequest) {
  const session = await getSessionFromCookie();

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const predictionId = searchParams.get("id");

  if (!predictionId) {
    return NextResponse.json({ error: "Prediction ID required" }, { status: 400 });
  }

  const prediction = await prisma.prediction.findFirst({
    where: { id: predictionId, generatedBy: session.user.id },
  });

  if (!prediction) {
    return NextResponse.json({ error: "Prediction not found" }, { status: 404 });
  }

  return NextResponse.json({
    paper: prediction.generatedPaper,
    subject: prediction.subject,
    confidenceScore: prediction.confidenceScore,
    createdAt: prediction.createdAt,
  });
}
