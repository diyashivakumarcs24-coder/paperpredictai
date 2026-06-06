import { NextRequest, NextResponse } from "next/server";
import { getSessionFromCookie, deleteSession, SESSION_COOKIE_NAME } from "@/lib/auth/auth";

export async function POST(request: NextRequest) {
  const session = await getSessionFromCookie();

  if (session) {
    await deleteSession(session.sessionId);
  }

  const response = NextResponse.json({ success: true });
  response.cookies.delete(SESSION_COOKIE_NAME);

  return response;
}
