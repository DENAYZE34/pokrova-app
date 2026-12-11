import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Підтримка — Pokrova",
};

export default function SupportPage() {
  return (
    <LegalPage title="Підтримка" updatedAt="[ДАТА — заповнити перед публікацією]">
      <p>
        Є питання щодо акаунту, верифікації чи ви хочете поскаржитись на
        профіль? Напишіть нам.
      </p>
      <p>{"[КОНТАКТНА ПОШТА ПІДТРИМКИ — заповнити перед публікацією]"}</p>
    </LegalPage>
  );
}
