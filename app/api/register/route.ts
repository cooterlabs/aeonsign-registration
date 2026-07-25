import { NextResponse } from "next/server";
import { registrationSchema } from "@/lib/validation/registration";
import { DuplicateRegistrationError, insertRegistration, markRegistrationEmailSent } from "@/lib/db";
import { sendRegistrationConfirmationEmail } from "@/lib/mailer";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = registrationSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (typeof field === "string" && !fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }
    return NextResponse.json(
      { error: "Please fix the errors below.", fieldErrors },
      { status: 400 },
    );
  }

  const { firstName, lastName, email, country, industry, phone, timezone } = parsed.data;

  let registration;
  try {
    registration = await insertRegistration({
      firstName,
      lastName,
      email,
      country,
      industry,
      phone: phone || null,
      timezone,
    });
  } catch (error) {
    if (error instanceof DuplicateRegistrationError) {
      return NextResponse.json({ error: error.message }, { status: 409 });
    }
    console.error("Failed to save registration", error);
    return NextResponse.json(
      { error: "We couldn't save your registration. Please try again shortly." },
      { status: 500 },
    );
  }

  let emailSent = false;
  try {
    await sendRegistrationConfirmationEmail(registration);
    emailSent = true;
    await markRegistrationEmailSent(registration.id);
  } catch (error) {
    console.error("Failed to send confirmation email", error);
  }

  return NextResponse.json({ success: true, emailSent }, { status: 201 });
}
