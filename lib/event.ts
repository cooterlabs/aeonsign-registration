export const EVENT = {
  topic: "Aeon Sign - Demo",
  startUtc: "2026-11-20T15:00:00.000Z", // 10:00 AM Eastern (EST, UTC-5) on Nov 20, 2026
  durationMinutes: 60,
  displayTimeZone: "America/New_York",
  zoomJoinUrl:
    "https://us06web.zoom.us/j/85381394186?pwd=K0N4nWyInKzS0WKZgMI2YdFsiDakrM.1",
  zoomChatUrl: "https://us06web.zoom.us/launch/jc/85381394186",
  meetingId: "853 8139 4186",
  passcode: "806741",
  oneTapMobile: [
    "+17193594580,,85381394186#,,,,*806741# US",
    "+19292056099,,85381394186#,,,,*806741# US (New York)",
  ],
  joinInstructionsUrl:
    "https://us06web.zoom.us/meetings/85381394186/invitations?signature=iN_wtt0CixIhDdnsM5Zlbp0qkJ2aQuxdGTm0UuAKlIQ",
} as const;

/** Registration closes once the event has started — no submissions after that. */
export function isRegistrationClosed(): boolean {
  return Date.now() >= new Date(EVENT.startUtc).getTime();
}

export function formatEventTime(timeZone: string): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(new Date(EVENT.startUtc));
}

export function eventDateBadge(timeZone: string): {
  month: string;
  day: string;
  weekday: string;
  time: string;
} {
  const date = new Date(EVENT.startUtc);
  return {
    month: new Intl.DateTimeFormat("en-US", { month: "short", timeZone })
      .format(date)
      .toUpperCase(),
    day: new Intl.DateTimeFormat("en-US", { day: "numeric", timeZone }).format(date),
    weekday: new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone }).format(date),
    time: new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      timeZoneName: "short",
      timeZone,
    }).format(date),
  };
}
