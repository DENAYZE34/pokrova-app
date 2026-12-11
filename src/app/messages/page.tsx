import Link from "next/link";
import type { Metadata } from "next";
import { requireUserId } from "@/lib/require-auth";
import { getConversations } from "@/server/queries";
import { AppNav } from "@/components/app/AppNav";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { ProfileAvatar } from "@/components/ui/ProfileAvatar";

export const metadata: Metadata = {
  title: "Повідомлення — Pokrova",
};

export default async function MessagesPage() {
  const userId = await requireUserId();
  const conversations = await getConversations(userId);

  return (
    <div className="min-h-screen bg-cream">
      <AppNav userId={userId} />
      <main className="mx-auto max-w-2xl px-6 py-10">
        <h1 className="font-display text-3xl text-ink">Повідомлення</h1>

        {conversations.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-line bg-white/60 p-10 text-center">
            <p className="font-display text-xl text-ink">Поки немає розмов</p>
            <p className="mt-2 text-sm text-ink-soft">
              Перейдіть у добірку та напишіть першою людині, яка вам цікава.
            </p>
            <Link href="/discover" className="mt-4 inline-block text-clay-deep underline">
              До добірки
            </Link>
          </div>
        ) : (
          <ul className="mt-8 divide-y divide-line rounded-2xl border border-line bg-white/70">
            {conversations.map((conversation) => (
              <li key={conversation.partnerId}>
                <Link
                  href={`/messages/${conversation.partnerId}`}
                  className="flex items-center gap-4 p-4 transition-colors hover:bg-cream-deep/50"
                >
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full">
                    <ProfileAvatar
                      name={conversation.partnerProfile?.name ?? "?"}
                      seed={conversation.partnerId}
                      photoUrl={conversation.partnerProfile?.photoUrl}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-2 font-medium text-ink">
                      {conversation.partnerProfile?.name ?? "Учасник"}
                      {conversation.partnerProfile?.verificationStatus === "VERIFIED" ? (
                        <VerifiedBadge />
                      ) : null}
                    </p>
                    <p className="mt-1 line-clamp-1 text-sm text-ink-soft">
                      {conversation.lastMessageBody}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs text-ink-soft/70">
                    {conversation.lastMessageAt.toLocaleDateString("uk-UA")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
