import { Prisma } from "@prisma/client";
import { prisma } from "./prisma";

export type Registration = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  country: string;
  industry: string;
  phone: string | null;
  timezone: string;
  emailSent: boolean;
  createdAt: string;
};

export class DuplicateRegistrationError extends Error {
  constructor(email: string) {
    super(`An account is already registered with ${email}.`);
    this.name = "DuplicateRegistrationError";
  }
}

type RegistrationRow = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  country: string;
  industry: string;
  phone: string | null;
  timezone: string;
  emailSent: boolean;
  createdAt: Date;
};

function toRegistration(row: RegistrationRow): Registration {
  return { ...row, createdAt: row.createdAt.toISOString() };
}

export async function insertRegistration(input: {
  firstName: string;
  lastName: string;
  email: string;
  country: string;
  industry: string;
  phone: string | null;
  timezone: string;
}): Promise<Registration> {
  try {
    console.log("[DB] Creating registration", { email: input.email, timestamp: new Date().toISOString() });
    const row = await prisma.registration.create({ data: input });
    console.log("[DB] Registration created successfully", { id: row.id, email: input.email, timestamp: new Date().toISOString() });
    return toRegistration(row);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      console.error("[DB] Prisma error code P2002 (duplicate)", { email: input.email, code: error.code, timestamp: new Date().toISOString() });
      if (error.code === "P2002") {
        throw new DuplicateRegistrationError(input.email);
      }
      console.error("[DB] Prisma error", { email: input.email, code: error.code, message: error.message, timestamp: new Date().toISOString() });
    } else {
      console.error("[DB] Unexpected database error", {
        email: input.email,
        error: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : "",
        timestamp: new Date().toISOString(),
      });
    }
    throw error;
  }
}

export async function markRegistrationEmailSent(id: number): Promise<void> {
  await prisma.registration.update({ where: { id }, data: { emailSent: true } });
}

export async function listRegistrations(): Promise<Registration[]> {
  const rows = await prisma.registration.findMany({ orderBy: { createdAt: "desc" } });
  return rows.map(toRegistration);
}
