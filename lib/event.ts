export const EVENT = {
  topic: "Aeon Sign Live Demo",
  startUtc: "2026-08-07T14:00:00.000Z", // 10:00 AM Eastern (EDT, UTC-4) on Aug 7, 2026
  displayTimeZone: "America/New_York",
  zoomJoinUrl:
    "https://us06web.zoom.us/j/89462619961?pwd=5I8CcUUnNWBcjuFlO9tMQP3QnvJ7Qh.1",
  zoomChatUrl: "https://us06web.zoom.us/launch/jc/89462619961",
  zoomInsightsUrl:
    "https://us06web.zoom.us/launch/edl?muid=20d94ef3-cc7f-4021-b247-67473c43ce7a",
  meetingId: "894 6261 9961",
  passcode: "940023",
  oneTapMobile: [
    "+13863475053,,89462619961#,,,,*940023# US",
    "+15074734847,,89462619961#,,,,*940023# US",
  ],
  sip: "89462619961@zoomcrc.com",
  joinInstructionsUrl:
    "https://us06web.zoom.us/meetings/89462619961/invitations?signature=lEUozGcrG0lutLO8Yr-ywlggFGmG5J0IQrOJVgq9zpA",
} as const;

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
