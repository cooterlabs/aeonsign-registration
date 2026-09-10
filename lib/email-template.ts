import { EVENT, formatEventTime } from "./event";

const BRAND_COLOR = "#127a66";

function logoUrl(): string {
  const appUrl = process.env.APP_URL || "http://localhost:3000";
  return `${appUrl.replace(/\/$/, "")}/logo.svg`;
}

function buildIcs(firstName: string, email: string): string {
  const startTime = new Date(EVENT.startUtc);
  const endTime = new Date(startTime.getTime() + EVENT.durationMinutes * 60_000);

  const formatIcsDate = (date: Date) => date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

  return `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Aeon Scheduler//NONSGML v1.0//EN
CALSCALE:GREGORIAN
METHOD:PUBLISH
X-WR-CALNAME:${EVENT.topic}
X-WR-TIMEZONE:America/New_York
BEGIN:VEVENT
UID:aeon-demo-${EVENT.meetingId.replace(/\s+/g, "")}@aeonscheduler.com
DTSTAMP:${formatIcsDate(new Date())}
DTSTART:${formatIcsDate(startTime)}
DTEND:${formatIcsDate(endTime)}
SUMMARY:${EVENT.topic}
DESCRIPTION:Join the Aeon Scheduler team for a live product demonstration on simplifying scheduling\, bookings\, and team coordination.
LOCATION:${EVENT.zoomJoinUrl}
URL:${EVENT.zoomJoinUrl}
ORGANIZER;CN=Aeon Scheduler:mailto:info@aeonscheduler.com
ATTENDEE;CN=${firstName};RSVP=TRUE;ROLE=REQ-PARTICIPANT;PARTSTAT=ACCEPTED:mailto:${email}
END:VEVENT
END:VCALENDAR`;
}

export function buildRegistrationEmail(registration: {
  firstName: string;
  email: string;
  timezone: string;
}): { subject: string; html: string; text: string; ics: string } {
  try {
    console.log("[EMAIL-TEMPLATE] Building email", {
      firstName: registration.firstName,
      email: registration.email,
      timezone: registration.timezone,
      timestamp: new Date().toISOString(),
    });

    const localTime = formatEventTime(registration.timezone);
    const easternTime = formatEventTime(EVENT.displayTimeZone);
    const subject = `You're registered: ${EVENT.topic}`;

    const html = `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
  </head>
  <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 32px 0;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" style="max-width: 600px; background-color: #ffffff; border-radius: 8px; overflow: hidden;">
            <!-- Header -->
            <tr>
              <td style="padding: 40px 32px; background-color: ${BRAND_COLOR};">
                <img src="${logoUrl()}" alt="Aeon Scheduler" height="32" style="display: block; height: 32px; width: auto;">
              </td>
            </tr>

            <!-- Content -->
            <tr>
              <td style="padding: 40px 32px; color: #111827;">
                <h1 style="margin: 0 0 8px 0; font-size: 24px; font-weight: bold; color: #111827;">
                  You're registered!
                </h1>
                <p style="margin: 0 0 24px 0; font-size: 15px; color: #666666;">
                  Hi ${registration.firstName}, thanks for signing up for the ${EVENT.topic}.
                </p>

                <!-- Event Details -->
                <div style="background-color: #f9fafb; border-left: 4px solid ${BRAND_COLOR}; padding: 16px; margin: 24px 0; border-radius: 4px;">
                  <p style="margin: 0 0 8px 0; font-size: 12px; font-weight: bold; color: #666666; text-transform: uppercase; letter-spacing: 0.5px;">
                    Event Details
                  </p>
                  <p style="margin: 0 0 4px 0; font-size: 15px; color: #111827;">
                    <strong>Date & Time:</strong><br>
                    ${localTime}
                  </p>
                  <p style="margin: 8px 0 0 0; font-size: 13px; color: #666666;">
                    (${easternTime})
                  </p>
                </div>

                <!-- CTA Button -->
                <table role="presentation" cellpadding="0" cellspacing="0" style="margin: 32px 0;">
                  <tr>
                    <td align="center">
                      <a href="${EVENT.zoomJoinUrl}" style="display: inline-block; padding: 12px 32px; background-color: ${BRAND_COLOR}; color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 15px;">
                        Join Zoom Meeting
                      </a>
                    </td>
                  </tr>
                </table>

                <!-- Meeting Info -->
                <div style="background-color: #f9fafb; padding: 16px; border-radius: 4px; margin: 24px 0;">
                  <p style="margin: 0 0 12px 0; font-size: 13px; color: #111827;">
                    <strong>Meeting ID:</strong> ${EVENT.meetingId}<br>
                    <strong>Passcode:</strong> ${EVENT.passcode}
                  </p>
                </div>

                <!-- Footer -->
                <p style="margin: 24px 0 0 0; font-size: 13px; color: #666666;">
                  A calendar invitation has been attached to this email. Add it to your calendar so you don't miss it!
                </p>
              </td>
            </tr>

            <!-- Footer Section -->
            <tr>
              <td style="padding: 24px 32px; border-top: 1px solid #e5e7eb; background-color: #fafafa;">
                <p style="margin: 0; font-size: 12px; color: #999999; text-align: center;">
                  Aeon Sign Inc.<br>
                  <a href="https://aeonscheduler.com" style="color: ${BRAND_COLOR}; text-decoration: none;">aeonscheduler.com</a>
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

    const text = `${EVENT.topic}

Hi ${registration.firstName}, thanks for signing up!

EVENT DETAILS
Date & Time: ${localTime}
(${easternTime})

ZOOM MEETING
Join: ${EVENT.zoomJoinUrl}
Meeting ID: ${EVENT.meetingId}
Passcode: ${EVENT.passcode}

A calendar invitation has been attached to this email. Add it to your calendar!

---
Aeon Sign Inc.
aeonscheduler.com`;

    const ics = buildIcs(registration.firstName, registration.email);

    console.log("[EMAIL-TEMPLATE] Email built successfully", {
      htmlLength: html.length,
      timestamp: new Date().toISOString(),
    });

    return { subject, html, text, ics };
  } catch (error) {
    console.error("[EMAIL-TEMPLATE] Failed to build email", {
      firstName: registration.firstName,
      error: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : "",
      timestamp: new Date().toISOString(),
    });
    throw error;
  }
}
