"use server";

import { redirect } from "next/navigation";
import { adminLoginSchema } from "@/lib/validation/admin-login";
import { verifyAdminCredentials } from "@/lib/admin-auth";
import { createSession, deleteSession } from "@/lib/session";

export type LoginState = {
  error?: string;
} | undefined;

export async function login(_prevState: LoginState, formData: FormData): Promise<LoginState> {
  const parsed = adminLoginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Enter your email and password." };
  }

  const { email, password } = parsed.data;

  if (!verifyAdminCredentials(email, password)) {
    return { error: "Incorrect email or password." };
  }

  await createSession({ email, role: "admin" });
  redirect("/admin");
}

export async function logout(): Promise<void> {
  await deleteSession();
  redirect("/admin/login");
}
