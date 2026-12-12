import "server-only";
import { prisma } from "@/lib/prisma";
import type { Profile } from "@prisma/client";
import { computeSafePeriod, isCheckInDue, type SafePeriodState } from "@/lib/safe-period";

const AGE_MATCH_RANGE = 5;

export type MatchReason = "denomination" | "city" | "age";

export interface ScoredProfile extends Profile {
  score: number;
  matchReasons: MatchReason[];
}

/**
 * MVP scoring: hard signals first (shared denomination, city, age range),
 * then rank by score. See docs/research/forum-research-tech-build.md —
 * "hard filters -> ranking" is the realistic MVP approach; embeddings-based
 * matching is a planned upgrade, not a blocker. matchReasons surfaces the
 * same signals to the user as compatibility chips (eHarmony's "See what
 * connects you" pattern, docs/research/_summary.md) instead of computing a
 * score that is never explained.
 */
function scoreCandidate(me: Profile, candidate: Profile): { score: number; matchReasons: MatchReason[] } {
  const matchReasons: MatchReason[] = [];
  if (candidate.denomination === me.denomination) matchReasons.push("denomination");
  if (candidate.city.toLowerCase() === me.city.toLowerCase()) matchReasons.push("city");
  if (Math.abs(candidate.age - me.age) <= AGE_MATCH_RANGE) matchReasons.push("age");

  const score = matchReasons.reduce((sum, reason) => sum + (reason === "denomination" ? 2 : 1), 0);
  return { score, matchReasons };
}

export async function getProfileByUserId(userId: string): Promise<Profile | null> {
  return prisma.profile.findUnique({ where: { userId } });
}

export async function getProfileById(profileId: string): Promise<Profile | null> {
  return prisma.profile.findUnique({ where: { id: profileId } });
}

export async function getPendingVerifications(): Promise<Profile[]> {
  return prisma.profile.findMany({
    where: { verificationStatus: "PENDING", selfieUrl: { not: null } },
    // Likely-easy matches (low distance = high similarity) first, so an
    // admin clears the obvious ones fast; null (no face detected) goes last.
    orderBy: [{ faceMatchDistance: { sort: "asc", nulls: "last" } }, { createdAt: "asc" }],
  });
}

export async function getDiscoveryProfiles(currentUserId: string): Promise<ScoredProfile[]> {
  const me = await getProfileByUserId(currentUserId);
  if (!me) return [];

  const candidates = await prisma.profile.findMany({
    where: { userId: { not: currentUserId }, status: "ACTIVE" },
    orderBy: { createdAt: "desc" },
  });

  return candidates
    .map((candidate) => ({ ...candidate, ...scoreCandidate(me, candidate) }))
    .sort((a, b) => b.score - a.score);
}

export interface ConversationSummary {
  partnerId: string;
  partnerProfile: Profile | null;
  lastMessageBody: string;
  lastMessageAt: Date;
}

export async function getConversations(currentUserId: string): Promise<ConversationSummary[]> {
  const messages = await prisma.message.findMany({
    where: {
      OR: [{ senderId: currentUserId }, { recipientId: currentUserId }],
    },
    orderBy: { createdAt: "desc" },
  });

  const seenPartners = new Set<string>();
  const summaries: ConversationSummary[] = [];

  for (const message of messages) {
    const partnerId = message.senderId === currentUserId ? message.recipientId : message.senderId;
    if (seenPartners.has(partnerId)) continue;
    seenPartners.add(partnerId);

    const partnerProfile = await getProfileByUserId(partnerId);
    summaries.push({
      partnerId,
      partnerProfile,
      lastMessageBody: message.body,
      lastMessageAt: message.createdAt,
    });
  }

  return summaries;
}

export async function getSafePeriodState(currentUserId: string, partnerId: string): Promise<SafePeriodState> {
  const [me, partner, mySentCount, partnerSentCount] = await Promise.all([
    getProfileByUserId(currentUserId),
    getProfileByUserId(partnerId),
    prisma.message.count({ where: { senderId: currentUserId, recipientId: partnerId } }),
    prisma.message.count({ where: { senderId: partnerId, recipientId: currentUserId } }),
  ]);

  return computeSafePeriod({
    myVerified: me?.verificationStatus === "VERIFIED",
    partnerVerified: partner?.verificationStatus === "VERIFIED",
    mySentCount,
    partnerSentCount,
  });
}

export interface ContactExchangeState {
  myContact: string | null;
  partnerHasShared: boolean;
  // Only revealed once both sides have shared (mutual consent).
  partnerContact: string | null;
}

export async function getContactExchangeState(
  currentUserId: string,
  partnerId: string,
): Promise<ContactExchangeState> {
  const [mine, theirs] = await Promise.all([
    prisma.contactShare.findUnique({
      where: { fromUserId_toUserId: { fromUserId: currentUserId, toUserId: partnerId } },
    }),
    prisma.contactShare.findUnique({
      where: { fromUserId_toUserId: { fromUserId: partnerId, toUserId: currentUserId } },
    }),
  ]);

  return {
    myContact: mine?.contact ?? null,
    partnerHasShared: theirs !== null,
    partnerContact: mine && theirs ? theirs.contact : null,
  };
}

export async function getCheckInDue(currentUserId: string): Promise<boolean> {
  const [profile, lastOutcome] = await Promise.all([
    getProfileByUserId(currentUserId),
    prisma.connectionOutcome.findFirst({
      where: { userId: currentUserId },
      orderBy: { createdAt: "desc" },
    }),
  ]);
  if (!profile) return false;

  return isCheckInDue({
    status: profile.status,
    pausedAt: profile.pausedAt,
    lastOutcomeAt: lastOutcome?.createdAt ?? null,
  });
}

export async function getThreadMessages(currentUserId: string, partnerId: string) {
  return prisma.message.findMany({
    where: {
      OR: [
        { senderId: currentUserId, recipientId: partnerId },
        { senderId: partnerId, recipientId: currentUserId },
      ],
    },
    orderBy: { createdAt: "asc" },
  });
}
