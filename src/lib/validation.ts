import { z } from "zod";

export const signUpSchema = z.object({
  email: z.string().trim().toLowerCase().email("Некоректна електронна пошта"),
  password: z.string().min(8, "Мінімум 8 символів"),
  name: z.string().trim().min(1, "Вкажіть ім'я").max(60),
  age: z.coerce.number().int().min(18, "Мінімум 18 років").max(99),
  city: z.string().trim().min(1, "Вкажіть місто").max(80),
  denomination: z.string().trim().min(1, "Оберіть конфесію").max(120),
  churchFrequency: z.string().trim().min(1, "Оберіть варіант").max(60),
  community: z.string().trim().max(120).optional().or(z.literal("")),
  promptQuestion: z.string().trim().min(1).max(200),
  promptAnswer: z.string().trim().min(1, "Напишіть відповідь").max(600),
  // Must be a path our own upload action returned, not an arbitrary client-supplied URL.
  photoUrl: z.string().regex(/^\/uploads\/photos\/[\w-]+\.(jpg|png|webp)$/).optional().or(z.literal("")),
});

export type SignUpInput = z.infer<typeof signUpSchema>;

export const signInSchema = z.object({
  email: z.string().trim().toLowerCase().email("Некоректна електронна пошта"),
  password: z.string().min(1, "Введіть пароль"),
});

export type SignInInput = z.infer<typeof signInSchema>;

export const sendMessageSchema = z.object({
  recipientId: z.string().min(1),
  body: z.string().trim().min(1, "Повідомлення не може бути порожнім").max(2000),
});

export const shareContactSchema = z.object({
  partnerId: z.string().min(1),
  contact: z.string().trim().min(3, "Вкажіть контакт").max(100, "Занадто довгий контакт"),
});

export const setPausedSchema = z.object({
  paused: z.boolean(),
});

export const recordOutcomeSchema = z.object({
  outcome: z.enum(["TOGETHER", "NOT_WORKED"]),
});

export const updateProfileSchema = z.object({
  promptAnswer: z.string().trim().min(1, "Напишіть відповідь").max(600),
  community: z.string().trim().max(120).optional().or(z.literal("")),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
