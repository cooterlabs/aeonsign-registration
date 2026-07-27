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
    const row = await prisma.registration.create({ data: input });
    return toRegistration(row);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      throw new DuplicateRegistrationError(input.email);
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
