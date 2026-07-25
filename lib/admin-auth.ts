import "server-only";
import { randomBytes, scryptSync, timingSafeEqual } from "crypto";

const KEY_LENGTH = 64;

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, KEY_LENGTH).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH;
  if (!adminEmail || !adminPasswordHash) return false;
  if (email.trim().toLowerCase() !== adminEmail.trim().toLowerCase()) return false;

  const [salt, storedHash] = adminPasswordHash.split(":");
  if (!salt || !storedHash) return false;

  const stored = Buffer.from(storedHash, "hex");
  const candidate = scryptSync(password, salt, KEY_LENGTH);
  if (stored.length !== candidate.length) return false;
  return timingSafeEqual(stored, candidate);
}
