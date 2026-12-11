import Link from "next/link";
import { getProfileByUserId } from "@/server/queries";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { LogoutButton } from "@/components/app/LogoutButton";
import { Logo } from "@/components/ui/Logo";
import { NavLink } from "@/components/app/NavLink";

interface AppNavProps {
  userId: string;
}

export async function AppNav({ userId }: AppNavProps) {
  const profile = await getProfileByUserId(userId);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link href="/discover">
          <Logo />
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <NavLink href="/discover">Добірка</NavLink>
          <NavLink href="/messages">Повідомлення</NavLink>
          <NavLink href="/profile">Мій профіль</NavLink>
        </nav>
        <div className="flex items-center gap-3">
          {profile?.verificationStatus === "VERIFIED" ? <VerifiedBadge /> : null}
          <LogoutButton />
        </div>
      </div>
    </header>
  );
}
