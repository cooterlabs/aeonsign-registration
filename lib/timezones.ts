export type TimeZoneOption = {
  key: string;
  label: string;
};

export const TIME_ZONE_OPTIONS: TimeZoneOption[] = [
  { key: "America/New_York", label: "(GMT-05:00) Eastern Time — New York" },
  { key: "America/Chicago", label: "(GMT-06:00) Central Time — Chicago" },
  { key: "America/Denver", label: "(GMT-07:00) Mountain Time — Denver" },
  { key: "America/Los_Angeles", label: "(GMT-08:00) Pacific Time — Los Angeles" },
  { key: "America/Anchorage", label: "(GMT-09:00) Alaska Time" },
  { key: "Pacific/Honolulu", label: "(GMT-10:00) Hawaii Time" },
  { key: "America/Toronto", label: "(GMT-05:00) Toronto" },
  { key: "America/Sao_Paulo", label: "(GMT-03:00) São Paulo" },
  { key: "Europe/London", label: "(GMT+00:00) London" },
  { key: "Europe/Berlin", label: "(GMT+01:00) Berlin / Paris / Madrid" },
  { key: "Europe/Athens", label: "(GMT+02:00) Athens / Helsinki" },
  { key: "Africa/Johannesburg", label: "(GMT+02:00) Johannesburg" },
  { key: "Asia/Dubai", label: "(GMT+04:00) Dubai" },
  { key: "Asia/Karachi", label: "(GMT+05:00) Karachi" },
  { key: "Asia/Kolkata", label: "(GMT+05:30) India Standard Time" },
  { key: "Asia/Singapore", label: "(GMT+08:00) Singapore" },
  { key: "Asia/Shanghai", label: "(GMT+08:00) Beijing / Shanghai" },
  { key: "Asia/Tokyo", label: "(GMT+09:00) Tokyo" },
  { key: "Australia/Sydney", label: "(GMT+10:00) Sydney" },
  { key: "Pacific/Auckland", label: "(GMT+12:00) Auckland" },
];

export const DEFAULT_TIMEZONE = "America/New_York";

export function detectTimeZone(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (TIME_ZONE_OPTIONS.some((option) => option.key === tz)) {
      return tz;
    }
  } catch {
    // Intl not available or timezone not recognized — fall back below.
  }
  return DEFAULT_TIMEZONE;
}
