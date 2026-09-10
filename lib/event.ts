export const EVENT = {
  topic: "Aeon Scheduler Demo",
  startUtc: "2026-09-18T17:00:00.000Z", // 1:00 PM Eastern (EDT, UTC-4) on Sep 18, 2026
  durationMinutes: 90,
  displayTimeZone: "America/New_York",
  zoomJoinUrl:
    "https://us06web.zoom.us/j/82387042774?pwd=AnQURcyNkK4bLBwhgC5v5tSlznSecz.1",
  zoomChatUrl: "https://us06web.zoom.us/launch/jc/82387042774",
  meetingId: "823 8704 2774",
  passcode: "729550",
  oneTapMobile: [
    "+13092053325,,82387042774#,,,,*729550# US",
    "+13126266799,,82387042774#,,,,*729550# US (Chicago)",
  ],
  sip: "82387042774@zoomcrc.com",
  joinInstructionsUrl:
    "https://us06web.zoom.us/meetings/82387042774/invitations?signature=Uifi2_tDhQWaCxv_G-LHFFqMQ-Ga1OdnPDXo2AboP-o",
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
