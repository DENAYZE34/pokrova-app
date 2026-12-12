import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireUserId } from "@/lib/require-auth";
import {
  getContactExchangeState,
  getProfileByUserId,
  getSafePeriodState,
  getThreadMessages,
} from "@/server/queries";
import { AppNav } from "@/components/app/AppNav";
import { ContactExchangePanel } from "@/components/messages/ContactExchangePanel";
import { MessageComposer } from "@/components/messages/MessageComposer";
import { MessageThread } from "@/components/messages/MessageThread";
import { ProfileAvatar } from "@/components/ui/ProfileAvatar";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";

interface ThreadPageProps {
  params: Promise<{ partnerId: string }>;
}

export const metadata: Metadata = {
  title: "Розмова — Pokrova",
};

export default async function ThreadPage({ params }: ThreadPageProps) {
  const userId = await requireUserId();
  const { partnerId } = await params;

  const [partnerProfile, myProfile, messages, safePeriod, exchange] = await Promise.all([
    getProfileByUserId(partnerId),
    getProfileByUserId(userId),
    getThreadMessages(userId, partnerId),
    getSafePeriodState(userId, partnerId),
    getContactExchangeState(userId, partnerId),
  ]);

  if (!partnerProfile) {
    notFound();
  }

  const canSend = myProfile?.verificationStatus === "VERIFIED";

  return (
    <div className="min-h-screen bg-cream">
      <AppNav userId={userId} />
      <main className="mx-auto flex max-w-2xl flex-col px-6 py-10">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full">
            <ProfileAvatar
              name={partnerProfile.name}
              seed={partnerProfile.userId}
              photoUrl={partnerProfile.photoUrl}
            />
          </div>
          <h1 className="flex items-center gap-2 font-display text-2xl text-ink">
            {partnerProfile.name}
            {partnerProfile.verificationStatus === "VERIFIED" ? <VerifiedBadge /> : null}
          </h1>
        </div>

        <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-line bg-white/60 p-4">
          <MessageThread messages={messages} currentUserId={userId} />
        </div>

        <div className="mt-6">
          <ContactExchangePanel
            partnerId={partnerId}
            partnerName={partnerProfile.name}
            safePeriod={safePeriod}
            exchange={exchange}
            myProfileActive={myProfile?.status !== "PAUSED"}
          />
        </div>

        <div className="mt-6">
          <MessageComposer recipientId={partnerId} canSend={canSend} />
        </div>
      </main>
    </div>
  );
}
