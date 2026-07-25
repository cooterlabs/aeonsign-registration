import { Pool } from "pg";
import { requireEnv } from "./env";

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

let pool: Pool | undefined;
let schemaReady: Promise<void> | undefined;

function getPool(): Pool {
  if (!pool) {
    pool = new Pool({ connectionString: requireEnv("DATABASE_URL") });
  }
  return pool;
}

// ponytail: no migration framework for a single table, create-if-missing on first use.
function ensureSchema(): Promise<void> {
  if (!schemaReady) {
    schemaReady = getPool().query(`
      CREATE TABLE IF NOT EXISTS registrations (
        id SERIAL PRIMARY KEY,
        first_name TEXT NOT NULL,
        last_name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        country TEXT NOT NULL,
        industry TEXT NOT NULL,
        phone TEXT,
        timezone TEXT NOT NULL,
        email_sent BOOLEAN NOT NULL DEFAULT false,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now()
      )
    `).then(() => undefined);
  }
  return schemaReady;
}

type RegistrationRow = {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  country: string;
  industry: string;
  phone: string | null;
  timezone: string;
  email_sent: boolean;
  created_at: string;
};

function toRegistration(row: RegistrationRow): Registration {
  return {
    id: row.id,
    firstName: row.first_name,
    lastName: row.last_name,
    email: row.email,
    country: row.country,
    industry: row.industry,
    phone: row.phone,
    timezone: row.timezone,
    emailSent: row.email_sent,
    createdAt: row.created_at,
  };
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
  await ensureSchema();
  try {
    const result = await getPool().query(
      `INSERT INTO registrations (first_name, last_name, email, country, industry, phone, timezone)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id, first_name, last_name, email, country, industry, phone, timezone, email_sent, created_at`,
      [
        input.firstName,
        input.lastName,
        input.email,
        input.country,
        input.industry,
        input.phone,
        input.timezone,
      ],
    );
    return toRegistration(result.rows[0]);
  } catch (error) {
    if (isUniqueViolation(error)) {
      throw new DuplicateRegistrationError(input.email);
    }
    throw error;
  }
}

export async function markRegistrationEmailSent(id: number): Promise<void> {
  await ensureSchema();
  await getPool().query(`UPDATE registrations SET email_sent = true WHERE id = $1`, [id]);
}

export async function listRegistrations(): Promise<Registration[]> {
  await ensureSchema();
  const result = await getPool().query(
    `SELECT id, first_name, last_name, email, country, industry, phone, timezone, email_sent, created_at
     FROM registrations
     ORDER BY created_at DESC`,
  );
  return result.rows.map(toRegistration);
}

function isUniqueViolation(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: string }).code === "23505"
  );
}
