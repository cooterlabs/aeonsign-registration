import { EVENT, formatEventTime } from "./event";

const BRAND_COLOR = "#127a66";

function logoUrl(): string {
  const appUrl = process.env.APP_URL || "http://localhost:3000";
  return `${appUrl.replace(/\/$/, "")}/logo.png`;
}

export function buildRegistrationEmail(registration: {
  firstName: string;
  timezone: string;
}): { subject: string; html: string; text: string } {
  try {
    console.log("[EMAIL-TEMPLATE] Building email", {
      firstName: registration.firstName,
      timezone: registration.timezone,
      timestamp: new Date().toISOString(),
    });
    const easternTime = formatEventTime(EVENT.displayTimeZone);
    const localTime =
      registration.timezone === EVENT.displayTimeZone
        ? null
        : formatEventTime(registration.timezone);
    console.log("[EMAIL-TEMPLATE] Formatted times", {
      easternTime,
      localTime,
      timestamp: new Date().toISOString(),
    });

  const subject = `You're registered: ${EVENT.topic}`;

  const html = `
<!doctype html>
<html>
  <body style="margin:0;padding:0;background-color:#f4f5f7;font-family:Arial,Helvetica,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f5f7;padding:32px 0;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff;border-radius:12px;overflow:hidden;">
            <tr>
              <td style="background-color:${BRAND_COLOR};padding:24px 32px;">
                <img src="${logoUrl()}" alt="Aeon" height="32" style="display:block;" />
              </td>
            </tr>
            <tr>
              <td style="padding:32px;">
                <p style="margin:0 0 8px;color:${BRAND_COLOR};font-size:14px;font-weight:bold;letter-spacing:0.04em;text-transform:uppercase;">
                  Registration confirmed
                </p>
                <h1 style="margin:0 0 24px;color:#111827;font-size:22px;">
                  Hi ${escapeHtml(registration.firstName)}, you're all set for ${escapeHtml(EVENT.topic)}
                </h1>

                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f5f7;border-radius:8px;margin-bottom:24px;">
                  <tr>
                    <td style="padding:20px 24px;">
                      <p style="margin:0 0 4px;color:#6b7280;font-size:12px;text-transform:uppercase;letter-spacing:0.04em;">Topic</p>
                      <p style="margin:0 0 16px;color:#111827;font-size:16px;font-weight:bold;">${escapeHtml(EVENT.topic)}</p>
                      <p style="margin:0 0 4px;color:#6b7280;font-size:12px;text-transform:uppercase;letter-spacing:0.04em;">Time</p>
                      <p style="margin:0;color:#111827;font-size:16px;">${easternTime}</p>
                      ${
                        localTime
                          ? `<p style="margin:4px 0 0;color:#374151;font-size:14px;">Your local time: ${localTime}</p>`
                          : ""
                      }
                    </td>
                  </tr>
                </table>

                <table role="presentation" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
                  <tr>
                    <td style="border-radius:8px;background-color:${BRAND_COLOR};">
                      <a href="${EVENT.zoomJoinUrl}" style="display:inline-block;padding:14px 28px;color:#ffffff;font-size:16px;font-weight:bold;text-decoration:none;">
                        Join Zoom Meeting
                      </a>
                    </td>
                  </tr>
                </table>

                <p style="margin:0 0 8px;color:#374151;font-size:14px;">
                  Meeting chat link: <a href="${EVENT.zoomChatUrl}" style="color:${BRAND_COLOR};">${EVENT.zoomChatUrl}</a>
                </p>
                <p style="margin:0 0 20px;color:#374151;font-size:14px;">
                  View meeting insights: <a href="${EVENT.zoomInsightsUrl}" style="color:${BRAND_COLOR};">${EVENT.zoomInsightsUrl}</a>
                </p>

                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #e5e7eb;padding-top:20px;margin-bottom:20px;">
                  <tr>
                    <td style="padding-top:20px;">
                      <p style="margin:0 0 4px;color:#111827;font-size:14px;"><strong>Meeting ID:</strong> ${EVENT.meetingId}</p>
                      <p style="margin:0 0 16px;color:#111827;font-size:14px;"><strong>Passcode:</strong> ${EVENT.passcode}</p>

                      <p style="margin:0 0 4px;color:#111827;font-size:14px;"><strong>One tap mobile</strong></p>
                      ${EVENT.oneTapMobile
                        .map(
                          (line) =>
                            `<p style="margin:0 0 4px;color:#374151;font-size:14px;">${escapeHtml(line)}</p>`,
                        )
                        .join("")}

                      <p style="margin:16px 0 4px;color:#111827;font-size:14px;"><strong>Join by SIP</strong></p>
                      <p style="margin:0 0 16px;color:#374151;font-size:14px;">${EVENT.sip}</p>

                      <p style="margin:0;color:#374151;font-size:14px;">
                        Join instructions: <a href="${EVENT.joinInstructionsUrl}" style="color:${BRAND_COLOR};">${EVENT.joinInstructionsUrl}</a>
                      </p>
                    </td>
                  </tr>
                </table>

                <p style="margin:0;color:#9ca3af;font-size:12px;">
                  If you weren't expecting this email, you can safely ignore it.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = [
    `You're registered for ${EVENT.topic}`,
    ``,
    `Time: ${easternTime}`,
    ...(localTime ? [`Your local time: ${localTime}`] : []),
    ``,
    `Join Zoom Meeting: ${EVENT.zoomJoinUrl}`,
    `Meeting chat link: ${EVENT.zoomChatUrl}`,
    `View meeting insights: ${EVENT.zoomInsightsUrl}`,
    ``,
    `Meeting ID: ${EVENT.meetingId}`,
    `Passcode: ${EVENT.passcode}`,
    ``,
    `One tap mobile`,
    ...EVENT.oneTapMobile,
    ``,
    `Join by SIP: ${EVENT.sip}`,
    ``,
    `Join instructions: ${EVENT.joinInstructionsUrl}`,
  ].join("\n");

    console.log("[EMAIL-TEMPLATE] Email built successfully", {
      subjectLength: subject.length,
      htmlLength: html.length,
      timestamp: new Date().toISOString(),
    });
    return { subject, html, text };
  } catch (error) {
    console.error("[EMAIL-TEMPLATE] Failed to build email", {
      firstName: registration.firstName,
      timezone: registration.timezone,
      error: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : "",
      timestamp: new Date().toISOString(),
    });
    throw error;
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
