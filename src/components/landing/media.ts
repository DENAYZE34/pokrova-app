// Landing photography slots. Portraits and scenes are AI-generated
// (Google Flow, Nano Banana 3) fictional people, never real members — the
// landing must not show real users' photos publicly. Style rules:
// docs/photo-brief.md (lifestyle photoshoot, real skin, no religious props).
// `src: null` renders the linen placeholder.
export interface LandingPhoto {
  src: string | null;
  alt: string;
}

export const LANDING_PHOTOS = {
  faith: {
    src: "/images/landing/faith.webp",
    alt: "Жінка читає книжку біля вікна кав'ярні в ранковому світлі",
  },
  community: {
    src: "/images/seed/petro.webp",
    alt: "Усміхнений чоловік на приморському бульварі",
  },
  olena: { src: "/images/landing/olena.webp", alt: "Олена, 29 років, Львів" },
  andriy: { src: "/images/landing/andriy.webp", alt: "Андрій, 33 роки, Київ" },
  mariia: { src: "/images/landing/mariia.webp", alt: "Марія, 27 років, Тернопіль" },
  taras: { src: "/images/landing/taras.webp", alt: "Тарас, 35 років, Вінниця" },
  momentMessage: { src: "/images/seed/andriy.webp", alt: "Чоловік на набережній увечері" },
  momentCall: { src: "/images/seed/oksana.webp", alt: "Дівчина сміється на набережній озера" },
  momentWalk: { src: "/images/seed/mariia.webp", alt: "Дівчина на бруківці старого міста" },
} satisfies Record<string, LandingPhoto>;

export type LandingPhotoKey = keyof typeof LANDING_PHOTOS;
