import "server-only";
import { PrismaClient } from "@prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";
import { requireEnv } from "./env";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createClient(): PrismaClient {
  try {
    console.log("[PRISMA] Creating Prisma client with Neon adapter", {
      timestamp: new Date().toISOString(),
      env: process.env.NODE_ENV,
    });
    const dbUrl = requireEnv("DATABASE_URL");
    const adapter = new PrismaNeon({ connectionString: dbUrl });
    const client = new PrismaClient({ adapter });
    console.log("[PRISMA] Prisma client created successfully", {
      timestamp: new Date().toISOString(),
    });
    return client;
  } catch (error) {
    console.error("[PRISMA] Failed to create Prisma client", {
      error: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : "",
      timestamp: new Date().toISOString(),
    });
    throw error;
  }
}

export const prisma = globalForPrisma.prisma ?? createClient();

// Reuse the client across hot reloads in dev instead of opening a new pool per edit.
if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
