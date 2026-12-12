import { test } from "node:test";
import assert from "node:assert/strict";
import { computeSafePeriod, isCheckInDue, SAFE_PERIOD_MIN_MESSAGES_EACH, CHECK_IN_AFTER_DAYS } from "./safe-period";

const DAY_MS = 24 * 60 * 60 * 1000;

test("locked until both sides are verified", () => {
  const state = computeSafePeriod({
    myVerified: true,
    partnerVerified: false,
    mySentCount: 50,
    partnerSentCount: 50,
  });
  assert.equal(state.unlocked, false);
  assert.equal(state.bothVerified, false);
});

test("locked until each side sent enough messages, and reports what is left", () => {
  const state = computeSafePeriod({
    myVerified: true,
    partnerVerified: true,
    mySentCount: SAFE_PERIOD_MIN_MESSAGES_EACH,
    partnerSentCount: 3,
  });
  assert.equal(state.unlocked, false);
  assert.equal(state.myRemaining, 0);
  assert.equal(state.partnerRemaining, SAFE_PERIOD_MIN_MESSAGES_EACH - 3);
});

test("unlocks when both verified and both reached the threshold", () => {
  const state = computeSafePeriod({
    myVerified: true,
    partnerVerified: true,
    mySentCount: SAFE_PERIOD_MIN_MESSAGES_EACH,
    partnerSentCount: SAFE_PERIOD_MIN_MESSAGES_EACH + 4,
  });
  assert.equal(state.unlocked, true);
  assert.equal(state.myRemaining, 0);
  assert.equal(state.partnerRemaining, 0);
});

test("check-in is due only for paused profiles after the waiting period without a newer answer", () => {
  const now = new Date("2026-12-31T12:00:00Z");
  const pausedLongAgo = new Date(now.getTime() - (CHECK_IN_AFTER_DAYS + 1) * DAY_MS);
  const pausedRecently = new Date(now.getTime() - 2 * DAY_MS);

  assert.equal(isCheckInDue({ status: "PAUSED", pausedAt: pausedLongAgo, lastOutcomeAt: null }, now), true);
  assert.equal(isCheckInDue({ status: "PAUSED", pausedAt: pausedRecently, lastOutcomeAt: null }, now), false);
  assert.equal(isCheckInDue({ status: "ACTIVE", pausedAt: null, lastOutcomeAt: null }, now), false);
  assert.equal(
    isCheckInDue({ status: "PAUSED", pausedAt: pausedLongAgo, lastOutcomeAt: new Date(now.getTime() - DAY_MS) }, now),
    false,
  );
});
