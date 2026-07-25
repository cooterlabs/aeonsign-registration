import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { decryptSession, getSessionCookieValue, type SessionPayload } from "./session";

export const verifySession = cache(async (): Promise<SessionPayload> => {
  const session = await decryptSession(await getSessionCookieValue());
  if (!session) {
    redirect("/admin/login");
  }
  return session;
});
