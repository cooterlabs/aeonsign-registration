import "server-only";
import nodemailer from "nodemailer";
import { requireEnv } from "./env";
import { buildRegistrationEmail } from "./email-template";

let transporter: nodemailer.Transporter | undefined;

function getTransporter(): nodemailer.Transporter {
  if (!transporter) {
    try {
      const port = Number(process.env.SMTP_PORT) || 587;
      const host = process.env.SMTP_HOST || "smtp.zoho.com";
      const user = requireEnv("SMTP_USER");
      console.log("[MAILER] Initializing transporter", {
        host,
        port,
        user,
        timestamp: new Date().toISOString(),
      });
      transporter = nodemailer.createTransport({
        host,
        port,
        auth: {
          user,
          pass: requireEnv("SMTP_PASSWORD"),
        },
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 10_000,
      });
      console.log("[MAILER] Transporter initialized successfully", { host, port, timestamp: new Date().toISOString() });
    } catch (error) {
      console.error("[MAILER] Failed to initialize transporter", {
        error: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : "",
        timestamp: new Date().toISOString(),
      });
      throw error;
    }
  }
  return transporter;
}

export async function sendRegistrationConfirmationEmail(registration: {
  firstName: string;
  email: string;
  timezone: string;
}): Promise<void> {
  try {
    console.log("[MAILER] Building email template", {
      to: registration.email,
      timestamp: new Date().toISOString(),
    });
    const { subject, html, text } = buildRegistrationEmail(registration);
    console.log("[MAILER] Email template built, sending mail", {
      to: registration.email,
      subject,
      timestamp: new Date().toISOString(),
    });

    const result = await getTransporter().sendMail({
      from: process.env.SMTP_FROM || requireEnv("SMTP_USER"),
      to: registration.email,
      subject,
      html,
      text,
    });

    console.log("[MAILER] Email sent successfully", {
      to: registration.email,
      messageId: result.messageId,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("[MAILER] Failed to send email", {
      to: registration.email,
      error: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : "",
      timestamp: new Date().toISOString(),
    });
    throw error;
  }
}
