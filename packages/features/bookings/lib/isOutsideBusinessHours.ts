import dayjs from "@calcom/dayjs";

// ponytail: fixed Mon-Fri 09:00-18:00 window. Make it configurable per event type if hosts ask for it.
export const BUSINESS_HOURS_START = 9;
export const BUSINESS_HOURS_END = 18;

/**
 * Whether a booking starts on a weekend/holiday or outside 09:00-18:00 in the given timezone.
 * Only the start time is considered, a meeting that merely runs past 18:00 is not flagged.
 */
export const isOutsideBusinessHours = (time: string | Date, timeZone: string): boolean => {
  const parsed = dayjs(time);
  if (!parsed.isValid()) return false;
  const start = parsed.tz(timeZone);
  if (!start.isBusinessDay()) return true;
  return start.hour() < BUSINESS_HOURS_START || start.hour() >= BUSINESS_HOURS_END;
};
