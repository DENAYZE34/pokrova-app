import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const SEED_PASSWORD_HASH_ROUNDS = 10;

interface SeedProfile {
  email: string;
  name: string;
  age: number;
  city: string;
  denomination: string;
  churchFrequency: string;
  community?: string;
  promptQuestion: string;
  promptAnswer: string;
  verified: boolean;
}

const SEED_PROFILES: SeedProfile[] = [
  {
    email: "maria.lviv@example.com",
    name: "Марія",
    age: 29,
    city: "Львів",
    denomination: "Греко-католицька церква",
    churchFrequency: "Щонеділі",
    community: "Парафія святого Юра",
    promptQuestion: "Недільний ранок виглядає так…",
    promptAnswer: "Служба о 9-й, потім кава з парафіянами і довга прогулянка з книжкою.",
    verified: true,
  },
  {
    email: "andriy.kyiv@example.com",
    name: "Андрій",
    age: 32,
    city: "Київ",
    denomination: "Православ'я (ПЦУ)",
    churchFrequency: "Щонеділі",
    community: "Михайлівський собор",
    promptQuestion: "Віра для мене — це…",
    promptAnswer: "Щоденна молитва вранці і спроба жити чесно, навіть коли важко.",
    verified: true,
  },
  {
    email: "oksana.ternopil@example.com",
    name: "Оксана",
    age: 26,
    city: "Тернопіль",
    denomination: "Греко-католицька церква",
    churchFrequency: "Кілька разів на місяць",
    promptQuestion: "Я шукаю партнера, який…",
    promptAnswer: "Поділяє цінності родини і не боїться говорити про майбутнє.",
    verified: true,
  },
  {
    email: "petro.odesa@example.com",
    name: "Петро",
    age: 35,
    city: "Одеса",
    denomination: "Протестантизм — баптисти",
    churchFrequency: "Щонеділі",
    community: "Церква \"Благодать\"",
    promptQuestion: "Мій улюблений уривок з Біблії…",
    promptAnswer: "Псалом 23 — нагадує мені, що я не один навіть у важкі часи.",
    verified: false,
  },
  {
    email: "yulia.lviv@example.com",
    name: "Юлія",
    age: 27,
    city: "Львів",
    denomination: "Римо-католицька церква",
    churchFrequency: "Щонеділі",
    promptQuestion: "Недільний ранок виглядає так…",
    promptAnswer: "Меса, тоді сімейний обід у батьків — традиція, яку я дуже ціную.",
    verified: true,
  },
  {
    email: "ivan.kharkiv@example.com",
    name: "Іван",
    age: 31,
    city: "Харків",
    denomination: "Протестантизм — п'ятидесятники",
    churchFrequency: "Щонеділі",
    promptQuestion: "Віра для мене — це…",
    promptAnswer: "Живий стосунок з Богом, а не просто традиція по неділях.",
    verified: true,
  },
  {
    email: "nastya.dnipro@example.com",
    name: "Настя",
    age: 24,
    city: "Дніпро",
    denomination: "Просто християнин(-ка), без конкретної конфесії",
    churchFrequency: "На великі свята",
    promptQuestion: "Я шукаю партнера, який…",
    promptAnswer: "Готовий рости разом зі мною духовно, а не тільки про це говорити.",
    verified: false,
  },
  {
    email: "roman.lviv@example.com",
    name: "Роман",
    age: 33,
    city: "Львів",
    denomination: "Греко-католицька церква",
    churchFrequency: "Щонеділі",
    community: "Молитовна група \"Емаус\"",
    promptQuestion: "Мій улюблений уривок з Біблії…",
    promptAnswer: "Притчі 31 — надихає на те, якою хочу бачити свою майбутню родину.",
    verified: true,
  },
  {
    email: "sofia.ivano.frankivsk@example.com",
    name: "Софія",
    age: 28,
    city: "Івано-Франківськ",
    denomination: "Греко-католицька церква",
    churchFrequency: "Щонеділі",
    promptQuestion: "Недільний ранок виглядає так…",
    promptAnswer: "Служба, а потім гори, якщо погода дозволяє — люблю активний відпочинок.",
    verified: true,
  },
  {
    email: "taras.kyiv@example.com",
    name: "Тарас",
    age: 30,
    city: "Київ",
    denomination: "Православ'я (ПЦУ)",
    churchFrequency: "Рідко, але віра важлива",
    promptQuestion: "Віра для мене — це…",
    promptAnswer: "Опора, яка допомогла пережити складні роки — хочу поділити це з кимось.",
    verified: false,
  },
  {
    email: "halyna.lutsk@example.com",
    name: "Галина",
    age: 25,
    city: "Луцьк",
    denomination: "Протестантизм — інше",
    churchFrequency: "Щонеділі",
    community: "Церква \"Слово життя\"",
    promptQuestion: "Я шукаю партнера, який…",
    promptAnswer: "Молиться сам, а не чекає, щоб це робила тільки я.",
    verified: true,
  },
  {
    email: "maksym.vinnytsia@example.com",
    name: "Максим",
    age: 34,
    city: "Вінниця",
    denomination: "Римо-католицька церква",
    churchFrequency: "Кілька разів на місяць",
    promptQuestion: "Мій улюблений уривок з Біблії…",
    promptAnswer: "1 Коринтян 13 — про любов. Простий текст, який важко втілити, але вартий цього.",
    verified: true,
  },
];

const DEMO_PASSWORD = "Demo12345!";

async function main() {
  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, SEED_PASSWORD_HASH_ROUNDS);

  for (const seedProfile of SEED_PROFILES) {
    await prisma.user.upsert({
      where: { email: seedProfile.email },
      update: {},
      create: {
        email: seedProfile.email,
        passwordHash,
        profile: {
          create: {
            name: seedProfile.name,
            age: seedProfile.age,
            city: seedProfile.city,
            denomination: seedProfile.denomination,
            churchFrequency: seedProfile.churchFrequency,
            community: seedProfile.community,
            promptQuestion: seedProfile.promptQuestion,
            promptAnswer: seedProfile.promptAnswer,
            verificationStatus: seedProfile.verified ? "VERIFIED" : "PENDING",
          },
        },
      },
    });
  }

  console.log(`Seeded ${SEED_PROFILES.length} demo profiles. Password for all: ${DEMO_PASSWORD}`);
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
