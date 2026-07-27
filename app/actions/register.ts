"use server";

import { registrationSchema } from "@/lib/validation/registration";
import { DuplicateRegistrationError, insertRegistration, markRegistrationEmailSent } from "@/lib/db";
import { sendRegistrationConfirmationEmail } from "@/lib/mailer";

const LOG_PREFIX = "[REGISTER]";

function logError(message: string, error: unknown) {
  const timestamp = new Date().toISOString();
  const errorStr = error instanceof Error ? error.message : String(error);
  const stack = error instanceof Error ? error.stack : "";
  console.error(`${timestamp} ${LOG_PREFIX} ${message}`, { error: errorStr, stack });
}

function logInfo(message: string, data?: unknown) {
  const timestamp = new Date().toISOString();
  console.log(`${timestamp} ${LOG_PREFIX} ${message}`, data || "");
}

export async function registerUser(formData: unknown) {
  logInfo("Starting registration", { formData });

  const parsed = registrationSchema.safeParse(formData);

  if (!parsed.success) {
    logInfo("Validation failed", { issues: parsed.error.issues });
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (typeof field === "string" && !fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }
    return { ok: false, error: "Please fix the errors below.", fieldErrors };
  }

  const { firstName, lastName, email, country, industry, phone, timezone } = parsed.data;
  logInfo("Validation passed", { email, firstName, lastName });

  try {
    logInfo("Inserting registration into database", { email });
    const registration = await insertRegistration({
      firstName,
      lastName,
      email,
      country,
      industry,
      phone: phone || null,
      timezone,
    });
    logInfo("Registration inserted successfully", { id: registration.id, email });

    try {
      logInfo("Sending confirmation email", { email, timezone });
      await sendRegistrationConfirmationEmail(registration);
      logInfo("Email sent, marking as sent in database", { id: registration.id });
      await markRegistrationEmailSent(registration.id);
      logInfo("Email marked as sent", { id: registration.id });
    } catch (error) {
      logError("Failed to send confirmation email (non-fatal)", error);
    }

    logInfo("Registration completed successfully", { email });
    return { ok: true, email, timezone };
  } catch (error) {
    if (error instanceof DuplicateRegistrationError) {
      logInfo("Duplicate registration attempt", { email, error: error.message });
      return { ok: false, error: error.message };
    }

    logError("Registration failed (fatal error)", error);
    return { ok: false, error: "We couldn't save your registration. Please try again shortly." };
  }
}
