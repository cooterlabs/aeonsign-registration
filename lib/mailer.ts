import "server-only";
import nodemailer from "nodemailer";
import { requireEnv } from "./env";
import { buildRegistrationEmail } from "./email-template";

let transporter: nodemailer.Transporter | undefined;

function getTransporter(): nodemailer.Transporter {
  if (!transporter) {
    try {
      console.log("[MAILER] Reading SMTP configuration from environment");
      const port = Number(process.env.SMTP_PORT) || 587;
      const host = process.env.SMTP_HOST || "smtp.zeptomail.com";
      console.log("[MAILER] Read port and host", { port, host });

      console.log("[MAILER] Attempting to read SMTP_USER");
      const user = requireEnv("SMTP_USER");
      console.log("[MAILER] Read SMTP_USER successfully");

      console.log("[MAILER] Attempting to read SMTP_PASSWORD");
      const pass = requireEnv("SMTP_PASSWORD");
      console.log("[MAILER] Read SMTP_PASSWORD successfully");

      console.log("[MAILER] Creating nodemailer transport", {
        host,
        port,
        user,
        timestamp: new Date().toISOString(),
      });

      transporter = nodemailer.createTransport({
        host,
        port,
        auth: { user, pass },
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 10_000,
      });

      console.log("[MAILER] Transporter created successfully", {
        host,
        port,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : String(error);
      const errorStack = error instanceof Error ? error.stack : "";
      console.error(`[MAILER] FATAL: Failed to initialize transporter: ${errorMsg}`);
      console.error(`[MAILER] Stack: ${errorStack}`);
      if (process.stderr?.write) {
        process.stderr.write(`[MAILER] ERROR: ${errorMsg}\n${errorStack}\n`);
      }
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
    const { subject, html, text, ics } = buildRegistrationEmail(registration);
    console.log("[MAILER] Email template built, sending mail with calendar attachment", {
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
      attachments: [
        {
          filename: "aeon-demo.ics",
          content: ics,
          contentType: "text/calendar; method=PUBLISH",
        },
      ],
    });

    console.log("[MAILER] Email with calendar attachment sent successfully", {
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
