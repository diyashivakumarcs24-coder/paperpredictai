"use client";

interface AuthResult {
  success?: boolean;
  error?: { message: string };
  user?: { id: string; name: string; email: string };
}

export const signIn = {
  email: async ({
    email,
    password,
    rememberMe,
  }: {
    email: string;
    password: string;
    rememberMe?: boolean;
  }): Promise<AuthResult> => {
    try {
      const res = await fetch("/api/auth/sign-in", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        return { error: { message: data.error || "Sign in failed" } };
      }
      return { success: true, user: data.user };
    } catch {
      return { error: { message: "Network error. Please try again." } };
    }
  },
};

export const signUp = {
  email: async ({
    name,
    email,
    password,
  }: {
    name: string;
    email: string;
    password: string;
  }): Promise<AuthResult> => {
    try {
      const res = await fetch("/api/auth/sign-up", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        return { error: { message: data.error || "Sign up failed" } };
      }
      return { success: true, user: data.user };
    } catch {
      return { error: { message: "Network error. Please try again." } };
    }
  },
};

export const signOut = async (): Promise<void> => {
  await fetch("/api/auth/sign-out", { method: "POST" });
};
