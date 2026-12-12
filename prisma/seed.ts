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

// AI-generated demo portraits (Google Flow), fictional people; see docs/photo-brief.md.
const SEED_PHOTOS: Record<string, string> = {
  "maria.lviv@example.com": "/images/seed/mariia.webp",
  "andriy.kyiv@example.com": "/images/seed/andriy.webp",
  "oksana.ternopil@example.com": "/images/seed/oksana.webp",
  "petro.odesa@example.com": "/images/seed/petro.webp",
  "yulia.lviv@example.com": "/images/seed/yuliia.webp",
  "ivan.kharkiv@example.com": "/images/seed/ivan.webp",
  "nastya.dnipro@example.com": "/images/seed/nastia.webp",
  "roman.lviv@example.com": "/images/seed/roman.webp",
  "sofia.ivano.frankivsk@example.com": "/images/seed/sofiia.webp",
  "taras.kyiv@example.com": "/images/seed/taras.webp",
  "halyna.lutsk@example.com": "/images/seed/halyna.webp",
  "maksym.vinnytsia@example.com": "/images/seed/maksym.webp",
};

async function main() {
  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, SEED_PASSWORD_HASH_ROUNDS);

  for (const seedProfile of SEED_PROFILES) {
    const photoUrl = SEED_PHOTOS[seedProfile.email] ?? null;
    await prisma.user.upsert({
      where: { email: seedProfile.email },
      update: photoUrl ? { profile: { update: { photoUrl } } } : {},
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
            photoUrl,
            verificationStatus: seedProfile.verified ? "VERIFIED" : "PENDING",
          },
        },
      },
    });
  }

  await seedConversations();

  console.log(`Seeded ${SEED_PROFILES.length} demo profiles. Password for all: ${DEMO_PASSWORD}`);
}

// Demo threads for the showcase login (maria.lviv@example.com). "me" = Марія.
// The Andriy thread passes the safe period (10+ messages each way) so the
// contact-exchange panel is unlocked; the others show earlier stages.
type Line = ["me" | "them", string];

const DEMO_CONVERSATIONS: { partner: string; hoursAgo: number; lines: Line[] }[] = [
  {
    partner: "andriy.kyiv@example.com",
    hoursAgo: 96,
    lines: [
      ["them", "Привіт, Маріє! Прочитав твою відповідь про недільний ранок і усміхнувся: у мене майже так само, тільки кава замість чаю."],
      ["me", "Привіт! Кава теж аргумент 🙂 А ти ходиш на ранню службу чи пізнішу?"],
      ["them", "На пізнішу, о 10-й. Після неї ми з друзями часто йдемо на Поділ гуляти."],
      ["me", "Звучить затишно. У Львові ми після служби збираємося з парафіянами на каву."],
      ["them", "Я давно не був у Львові. Що б ти порадила показати людині, яка любить тихі місця?"],
      ["me", "Личаківський парк зранку і маленькі кав'ярні біля Святого Юра. Там зовсім інший ритм міста."],
      ["them", "Записав. А чим ти займаєшся, коли не на роботі?"],
      ["me", "Читаю, співаю в хорі, по суботах волонтерю в нашому центрі для дітей."],
      ["them", "Хор — це круто. Я колись грав на гітарі в молодіжному служінні, зараз більше для себе."],
      ["me", "Може, колись заграєш щось? Мені подобаються прості пісні, без зайвого пафосу."],
      ["them", "Домовились. А що для тебе найважливіше в стосунках?"],
      ["me", "Чесність і щоб можна було разом молитися, навіть коли важко. А для тебе?"],
      ["them", "Те саме. І щоб людина була поруч не лише у свята, а в звичайні вівторки."],
      ["me", "Гарно сказав про вівторки 🙂"],
      ["them", "Я наступного місяця буду у Львові у справах. Якщо захочеш, можемо зустрітися на ту саму каву."],
      ["me", "Із задоволенням. Давай поки поговоримо голосом, а там вирішимо."],
      ["them", "Супер. Тоді обміняймося контактами, тут уже відкрилося."],
      ["me", "Так, бачу. Зараз поділюся."],
      ["them", "Дякую за розмову, Маріє. Рідко буває так легко писати."],
      ["me", "Взаємно, Андрію. Гарного вечора!"],
      ["them", "І тобі. До зв'язку 🙏"],
    ],
  },
  {
    partner: "roman.lviv@example.com",
    hoursAgo: 30,
    lines: [
      ["them", "Добрий день! Ми, здається, з однієї парафії, я часто буваю на вечірніх службах."],
      ["me", "Справді? Я майже завжди на ранковій. Мабуть, тому не бачилися."],
      ["them", "Можливо. Твоя відповідь про прогулянку з книжкою мені дуже відгукнулася. Що зараз читаєш?"],
      ["me", "Перечитую «Листи Баламута» Льюїса. Щоразу щось нове знаходжу."],
      ["them", "Одна з моїх улюблених! Я більше люблю «Просто християнство»."],
    ],
  },
  {
    partner: "petro.odesa@example.com",
    hoursAgo: 6,
    lines: [
      ["them", "Привіт з Одеси 🌊 Твоє фото з бруківкою дуже львівське. Як справи?"],
      ["me", "Привіт! Дякую 🙂 Усе добре, щойно з репетиції хору."],
    ],
  },
  {
    partner: "taras.kyiv@example.com",
    hoursAgo: 2,
    lines: [["them", "Маріє, привіт! Бачу, ти теж волонтериш. Чим саме займаєшся в центрі?"]],
  },
];

async function seedConversations() {
  const me = await prisma.user.findUnique({ where: { email: "maria.lviv@example.com" } });
  if (!me) return;

  for (const conversation of DEMO_CONVERSATIONS) {
    const partner = await prisma.user.findUnique({ where: { email: conversation.partner } });
    if (!partner) continue;

    const existing = await prisma.message.count({
      where: {
        OR: [
          { senderId: me.id, recipientId: partner.id },
          { senderId: partner.id, recipientId: me.id },
        ],
      },
    });
    if (existing > 0) continue;

    const start = Date.now() - conversation.hoursAgo * 60 * 60 * 1000;
    const STEP_MS = 7 * 60 * 1000;
    await prisma.message.createMany({
      data: conversation.lines.map(([from, body], index) => ({
        senderId: from === "me" ? me.id : partner.id,
        recipientId: from === "me" ? partner.id : me.id,
        body,
        createdAt: new Date(start + index * STEP_MS),
      })),
    });
  }
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
