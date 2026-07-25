import "server-only";
import nodemailer from "nodemailer";
import { requireEnv } from "./env";
import { buildRegistrationEmail } from "./email-template";

let transporter: nodemailer.Transporter | undefined;

function getTransporter(): nodemailer.Transporter {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.office365.com",
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false, // STARTTLS on port 587
      auth: {
        user: requireEnv("SMTP_USER"),
        pass: requireEnv("SMTP_PASSWORD"),
      },
      // Fail fast instead of hanging the registration request if SMTP is unreachable.
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 10_000,
    });
  }
  return transporter;
}

export async function sendRegistrationConfirmationEmail(registration: {
  firstName: string;
  email: string;
  timezone: string;
}): Promise<void> {
  const { subject, html, text } = buildRegistrationEmail(registration);
  await getTransporter().sendMail({
    from: process.env.SMTP_FROM || requireEnv("SMTP_USER"),
    to: registration.email,
    subject,
    html,
    text,
  });
}
