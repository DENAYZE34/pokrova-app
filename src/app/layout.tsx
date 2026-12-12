import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

// Cormorant: high-contrast display serif with full Cyrillic, the premium
// editorial voice. Manrope: quiet geometric body face (not Inter, per the
// anti-default rule in docs/design-system.md).
const displayFont = Cormorant_Garamond({
  variable: "--font-display-face",
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const bodyFont = Manrope({
  variable: "--font-body-face",
  subsets: ["latin", "latin-ext", "cyrillic"],
});

export const metadata: Metadata = {
  title: "Pokrova — простір для свідомих стосунків",
  description:
    "Pokrova — українська християнська платформа знайомств: довіра, реальні профілі та намір на серйозні стосунки.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="uk"
      className={`${displayFont.variable} ${bodyFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        {children}
      </body>
    </html>
  );
}
