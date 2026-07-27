import "server-only";
import nodemailer from "nodemailer";
import { requireEnv } from "./env";
import { buildRegistrationEmail } from "./email-template";

let transporter: nodemailer.Transporter | undefined;

function getTransporter(): nodemailer.Transporter {
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT) || 465;
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.zoho.in",
      port,
      auth: {
        user: requireEnv("SMTP_USER"),
        pass: requireEnv("SMTP_PASSWORD"),
      },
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
