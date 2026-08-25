export const EVENT = {
  topic: "Aeon Sign Demo By Meenal Verma",
  startUtc: "2026-09-11T17:00:00.000Z", // 1:00 PM Eastern (EDT, UTC-4) on Sep 11, 2026
  durationMinutes: 90,
  displayTimeZone: "America/New_York",
  zoomJoinUrl:
    "https://us06web.zoom.us/j/84799146169?pwd=7pemEtv6XrlRdVcbHA8tYp07pZy2a7.1",
  zoomChatUrl: "https://us06web.zoom.us/launch/jc/84799146169",
  zoomInsightsUrl:
    "https://us06web.zoom.us/launch/edl?muid=b9e53311-8e9d-4ac7-9002-a0cc9cedc25a",
  meetingId: "847 9914 6169",
  passcode: "057889",
  oneTapMobile: [
    "+13092053325,,84799146169#,,,,*057889# US",
    "+13126266799,,84799146169#,,,,*057889# US (Chicago)",
  ],
  sip: "84799146169@zoomcrc.com",
  joinInstructionsUrl:
    "https://us06web.zoom.us/meetings/84799146169/invitations?signature=TcmsOO3WMRujy5ic8-6fqUYj1mrsbnGqdrHe7eEMUYk",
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
