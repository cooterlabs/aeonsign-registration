"use server";

import { registrationSchema } from "@/lib/validation/registration";
import { DuplicateRegistrationError, insertRegistration, markRegistrationEmailSent } from "@/lib/db";
import { sendRegistrationConfirmationEmail } from "@/lib/mailer";
import { isRegistrationClosed } from "@/lib/event";

const LOG_PREFIX = "[REGISTER]";

function logError(message: string, error: unknown) {
  const timestamp = new Date().toISOString();
  const errorStr = error instanceof Error ? error.message : String(error);
  const stack = error instanceof Error ? error.stack : "";
  const logEntry = `${timestamp} ${LOG_PREFIX} ERROR ${message} | Error: ${errorStr} | Stack: ${stack}`;
  console.error(logEntry);
  if (process.stderr?.write) {
    process.stderr.write(logEntry + "\n");
  }
}

function logInfo(message: string, data?: unknown) {
  const timestamp = new Date().toISOString();
  const logEntry = `${timestamp} ${LOG_PREFIX} INFO ${message} | Data: ${JSON.stringify(data || "")}`;
  console.log(logEntry);
  if (process.stdout?.write) {
    process.stdout.write(logEntry + "\n");
  }
}

export async function registerUser(formData: unknown) {
  try {
    logInfo("Starting registration", { hasFormData: !!formData });

    if (isRegistrationClosed()) {
      logInfo("Registration attempt after event start, rejecting");
      return { ok: false, error: "Registration is closed — this event has already taken place." };
    }

    const parsed = registrationSchema.safeParse(formData);

    if (!parsed.success) {
      logInfo("Validation failed", { issueCount: parsed.error.issues.length });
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
    logInfo("Validation passed", { email, firstName, lastName, timezone });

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
        logInfo("Email sent successfully", { id: registration.id });
        await markRegistrationEmailSent(registration.id);
        logInfo("Email marked as sent in database", { id: registration.id });
      } catch (emailError) {
        logError("Failed to send confirmation email (non-fatal)", emailError);
      }

      logInfo("Registration completed successfully", { email });
      return { ok: true, email, timezone };
    } catch (dbError) {
      if (dbError instanceof DuplicateRegistrationError) {
        logInfo("Duplicate registration attempt", { email });
        return { ok: false, error: dbError.message };
      }

      logError("Database operation failed", dbError);
      return { ok: false, error: "We couldn't save your registration. Please try again shortly." };
    }
  } catch (unexpectedError) {
    logError("Unexpected error in registerUser", unexpectedError);
    return {
      ok: false,
      error: "An unexpected error occurred. Our team has been notified. Please try again.",
    };
  }
}
