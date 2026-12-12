// Thresholds from docs/retention-strategy.md; the message count is a
// candidate for A/B testing (6 / 10 / 15).
export const SAFE_PERIOD_MIN_MESSAGES_EACH = 10;
export const CHECK_IN_AFTER_DAYS = 14;

const DAY_MS = 24 * 60 * 60 * 1000;

export interface SafePeriodInput {
  myVerified: boolean;
  partnerVerified: boolean;
  mySentCount: number;
  partnerSentCount: number;
}

export interface SafePeriodState {
  unlocked: boolean;
  bothVerified: boolean;
  myRemaining: number;
  partnerRemaining: number;
}

export function computeSafePeriod(input: SafePeriodInput): SafePeriodState {
  const bothVerified = input.myVerified && input.partnerVerified;
  const myRemaining = Math.max(0, SAFE_PERIOD_MIN_MESSAGES_EACH - input.mySentCount);
  const partnerRemaining = Math.max(0, SAFE_PERIOD_MIN_MESSAGES_EACH - input.partnerSentCount);

  return {
    unlocked: bothVerified && myRemaining === 0 && partnerRemaining === 0,
    bothVerified,
    myRemaining,
    partnerRemaining,
  };
}

export interface CheckInInput {
  status: "ACTIVE" | "PAUSED";
  pausedAt: Date | null;
  lastOutcomeAt: Date | null;
}

/** "How did it go?" is asked once per pause, after CHECK_IN_AFTER_DAYS. */
export function isCheckInDue(input: CheckInInput, now: Date = new Date()): boolean {
  if (input.status !== "PAUSED" || !input.pausedAt) return false;
  if (now.getTime() - input.pausedAt.getTime() < CHECK_IN_AFTER_DAYS * DAY_MS) return false;
  return !input.lastOutcomeAt || input.lastOutcomeAt < input.pausedAt;
}
