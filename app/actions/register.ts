"use server";

import { registrationSchema } from "@/lib/validation/registration";
import { DuplicateRegistrationError, insertRegistration, markRegistrationEmailSent } from "@/lib/db";
import { sendRegistrationConfirmationEmail } from "@/lib/mailer";

export async function registerUser(formData: unknown) {
  const parsed = registrationSchema.safeParse(formData);

  if (!parsed.success) {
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

  try {
    const registration = await insertRegistration({
      firstName,
      lastName,
      email,
      country,
      industry,
      phone: phone || null,
      timezone,
    });

    try {
      await sendRegistrationConfirmationEmail(registration);
      await markRegistrationEmailSent(registration.id);
    } catch (error) {
      console.error("Failed to send confirmation email", error);
    }

    return { ok: true, email, timezone };
  } catch (error) {
    if (error instanceof DuplicateRegistrationError) {
      return { ok: false, error: error.message };
    }
    console.error("Registration failed:", error);
    return { ok: false, error: "We couldn't save your registration. Please try again shortly." };
  }
}
