export type OnboardingStepId =
  | "account"
  | "basics"
  | "faith"
  | "photo"
  | "prompts"
  | "verify";

export interface OnboardingStepMeta {
  id: OnboardingStepId;
  title: string;
  reassurance: string;
}

export const ONBOARDING_STEPS: OnboardingStepMeta[] = [
  {
    id: "account",
    title: "Створимо акаунт",
    reassurance: "Лише пошта й пароль — більше нічого на цьому кроці.",
  },
  {
    id: "basics",
    title: "Трохи про вас",
    reassurance: "Ці дані бачать лише ті, кому ви самі покажете профіль.",
  },
  {
    id: "faith",
    title: "Про віру",
    reassurance: "Можна залишити коротко — головне, щиро. Це можна приховати з публічного профілю пізніше.",
  },
  {
    id: "photo",
    title: "Одне фото для початку",
    reassurance: "Решту можна додати пізніше — зараз достатньо одного.",
  },
  {
    id: "prompts",
    title: "Пара слів про себе",
    reassurance: "Оберіть одну підказку й дайте щиру відповідь — краще за довге біо.",
  },
  {
    id: "verify",
    title: "Підтвердьте, що це ви",
    reassurance: "Селфі звіряється з вашим фото автоматично. Це займає менше хвилини.",
  },
];

export interface OnboardingData {
  email: string;
  password: string;
  consent: boolean;
  photoUrl: string;
  name: string;
  age: string;
  city: string;
  denomination: string;
  churchFrequency: string;
  community: string;
  promptQuestion: string;
  promptAnswer: string;
}

export const DEFAULT_PROMPT_QUESTION = "Недільний ранок виглядає так…";

export const EMPTY_ONBOARDING_DATA: OnboardingData = {
  email: "",
  password: "",
  consent: false,
  photoUrl: "",
  name: "",
  age: "",
  city: "",
  denomination: "",
  churchFrequency: "",
  community: "",
  promptQuestion: DEFAULT_PROMPT_QUESTION,
  promptAnswer: "",
};
