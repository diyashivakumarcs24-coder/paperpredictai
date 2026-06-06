import { getSessionFromCookie } from "./auth";
import { redirect } from "next/navigation";

export async function getSession() {
  return getSessionFromCookie();
}

export async function requireAuth() {
  const session = await getSession();
  if (!session) {
    redirect("/sign-in");
  }
  return session;
}
