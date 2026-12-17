import { z } from "zod";
import { lessons } from "./academy";

export const REPO_URL = "https://github.com/YusAidil/ykantor";
export const categories = {
  install: { id: "Instalasi", en: "Installation" },
  video: { id: "Edit video", en: "Video editing" },
  render: { id: "Preview & render", en: "Preview & render" },
  audio: { id: "Audio", en: "Audio" },
  other: { id: "Lainnya", en: "Other" },
};
export const statuses = {
  waiting: { id: "Menunggu", en: "Waiting" },
  progress: { id: "Diproses", en: "In progress" },
  done: { id: "Selesai", en: "Resolved" },
};
const text = z.string();
const localized = z.object({ id: text, en: text });
const day = z.iso.date();
const reviewSchema = z.object({
  stars: z.number().int().min(1).max(5),
  message: text,
  date: day,
  published: z.boolean(),
});
const homepage = z.object({
  title: localized,
  accent: localized,
  intro: localized,
  faq: z.array(z.object({ id: text, question: localized, answer: localized })),
});
export const defaultHome: z.infer<typeof homepage> = {
  title: { id: "Studio video", en: "A video studio" },
  accent: { id: "di laptop Anda.", en: "on your laptop." },
  intro: {
    id: "Dari naskah pertama hingga MP4. Edit video, buat motion graphics, dan hidupkan animasi dengan bantuan AI. Render tetap di perangkat Anda.",
    en: "From first script to MP4. Edit footage, design motion graphics and animate with AI assistance. Rendering stays on your device.",
  },
  faq: [
    {
      id: "local",
      question: { id: "Apakah saya mengedit video di sini?", en: "Can I edit videos here?" },
      answer: {
        id: "Tidak. Portal ini menyediakan rilis, panduan, dan bantuan. Produksi berlangsung di laptop Anda.",
        en: "No. This portal distributes releases, guides and support. Production happens on your laptop.",
      },
    },
    {
      id: "network",
      question: { id: "Apakah saya harus selalu online?", en: "Do I always need internet?" },
      answer: {
        id: "Pemasangan awal dan layanan AI daring memerlukan koneksi. Render berjalan lokal setelah semua paket tersedia.",
        en: "Initial installation and online AI services require internet. Rendering runs locally once dependencies are available.",
      },
    },
    {
      id: "downloads",
      question: { id: "Mengapa unduhannya berupa simulasi?", en: "Why are downloads simulated?" },
      answer: {
        id: "Ini portal demonstrasi. Jika installer belum tersedia, tombol simulasi tidak mengambil file. Kunjungi GitHub resmi di halaman Unduhan untuk kode sumber.",
        en: "This is a demo portal. Simulations do not retrieve files. Visit the official GitHub link under Downloads for source code.",
      },
    },
    {
      id: "help",
      question: { id: "Bagaimana meminta bantuan?", en: "How can I get help?" },
      answer: {
        id: "Masuk sebagai client, buka Pusat bantuan, lalu buat tiket dengan versi dan kendala yang Anda temui.",
        en: "Sign in as a client, open Help center and submit a ticket with your version and issue.",
      },
    },
  ],
};
const userSchema = z.object({
  id: text,
  name: text,
  email: z.email(),
  role: z.enum(["admin", "client"]),
  joined: day,
  active: z.boolean(),
  digest: text.optional(),
  read: z.array(text),
  lessons: z.array(text).optional(),
  review: reviewSchema.optional(),
});
const publication = z.object({ id: text, date: day, published: z.boolean(), body: localized });
export const downloadUrl = z.union([z.literal(""), z.url({ protocol: /^https$/ })]);
const release = publication.extend({ version: text, url: downloadUrl });
const announcement = publication.extend({ title: localized });
const ticket = z.object({
  id: text,
  client: text,
  subject: text,
  category: z.enum(["install", "video", "render", "audio", "other"]),
  status: z.enum(["waiting", "progress", "done"]),
  bug: z.object({ version: text, os: text, steps: text, expected: text }).optional(),
  messages: z.array(z.object({ id: text, admin: z.boolean(), body: text, date: day })).min(1),
});
export const phases = {
  pending: { id: "Menunggu persetujuan", en: "Pending review" },
  open: { id: "Disetujui", en: "Approved" },
  planned: { id: "Direncanakan", en: "Planned" },
  building: { id: "Dalam pengembangan", en: "In development" },
  done: { id: "Selesai", en: "Completed" },
  rejected: { id: "Ditolak", en: "Rejected" },
};
export const phaseSchema = z.enum(["pending", "open", "planned", "building", "done", "rejected"]);
const ideaSchema = z.object({
  id: text,
  author: text,
  title: localized,
  body: localized,
  status: phaseSchema,
  voters: z.array(text),
  update: z.object({ id: text, date: day, note: text }).optional(),
});
export type Idea = z.infer<typeof ideaSchema>;
export function canVote(status: Idea["status"]) {
  return status === "open" || status === "planned" || status === "building";
}
export function toggleVote(idea: Idea, user: User): Idea {
  if (user.role !== "client" || !user.active || !canVote(idea.status)) return idea;
  const voters = new Set(idea.voters);
  if (voters.has(user.id)) voters.delete(user.id);
  else voters.add(user.id);
  return { ...idea, voters: [...voters] };
}
const sampleIdeas: Idea[] = [
  {
    id: "4k",
    author: "c1",
    title: { id: "Ekspor video 4K", en: "4K video export" },
    body: {
      id: "Tambahkan pilihan 2160p untuk layar besar.",
      en: "Add a 2160p option for large displays.",
    },
    status: "planned",
    voters: ["c1", "c2", "c4", "c5", "c7", "c8", "c10"],
  },
  {
    id: "voice",
    author: "c2",
    title: { id: "Narasi suara AI", en: "AI narration" },
    body: {
      id: "Buat narasi dari naskah bahasa Indonesia.",
      en: "Generate narration from an Indonesian script.",
    },
    status: "open",
    voters: ["c1", "c2", "c4", "c7", "c8"],
  },
  {
    id: "remove",
    author: "c4",
    title: { id: "Hapus latar otomatis", en: "Background removal" },
    body: {
      id: "Pisahkan karakter dari latar tanpa layar hijau.",
      en: "Isolate a character without a green screen.",
    },
    status: "building",
    voters: ["c2", "c4", "c5"],
  },
  {
    id: "moka",
    author: "c5",
    title: { id: "Ekspresi baru Moka", en: "New Moka expressions" },
    body: {
      id: "Pilihan ekspresi saat Moka berbicara.",
      en: "More expressions for Moka during dialogue.",
    },
    status: "pending",
    voters: [],
  },
  {
    id: "gif",
    author: "c6",
    title: { id: "Ekspor GIF", en: "GIF export" },
    body: { id: "Simpan cuplikan pendek sebagai GIF.", en: "Save short clips as GIFs." },
    status: "done",
    voters: ["c1", "c6"],
  },
];
export const gallerySource = z.union([
  z.enum(["/galeri/belajar.mp4", "/galeri/ritme.mp4", "/galeri/orbit.mp4"]),
  z.url({ protocol: /^https$/ }),
]);
const workSchema = z.object({
  id: text,
  title: text,
  description: localized,
  lesson: text,
  src: gallerySource,
  published: z.boolean(),
});
export type Work = z.infer<typeof workSchema>;
export const initialWorks: Work[] = lessons.map((l) => ({
  id: l.id,
  title: l.project,
  description: l.title,
  lesson: l.id,
  src: `/galeri/${l.video}.mp4`,
  published: true,
}));
export const dataSchema = z
  .object({
    gallery: z.array(workSchema).default(initialWorks),
    ideas: z.array(ideaSchema).default(sampleIdeas),
    home: homepage.default(defaultHome),
    users: z.array(userSchema),
    releases: z.array(release),
    announcements: z.array(announcement),
    downloads: z.array(z.object({ id: text, client: text, version: text, date: day })),
    tickets: z.array(ticket),
  })
  .transform((data) => {
    const clients = new Set(data.users.filter((u) => u.role === "client").map((u) => u.id));
    return {
      ...data,
      ideas: data.ideas
        .filter((idea) => clients.has(idea.author))
        .map((idea) => ({
          ...idea,
          voters: [...new Set(idea.voters)].filter((id) => clients.has(id)),
        })),
    };
  });
export type User = z.infer<typeof userSchema>;
export type Review = z.infer<typeof reviewSchema>;
export function reviews(users: User[]) {
  return users
    .flatMap(({ id, name, review, role }) =>
      role === "client" && review ? [{ id, name, ...review }] : [],
    )
    .sort((a, b) => b.date.localeCompare(a.date));
}
export type Release = z.infer<typeof release>;
export type Announcement = z.infer<typeof announcement>;
export type Ticket = z.infer<typeof ticket>;
export type PortalData = z.infer<typeof dataSchema>;
export const today = () => new Date().toISOString().slice(0, 10);
export function monthStart(date: string, offset: number) {
  const d = new Date(date);
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + offset, 1))
    .toISOString()
    .slice(0, 10);
}
export function published<T extends { published: boolean; date: string }>(items: T[]) {
  return items.filter((item) => item.published).sort((a, b) => b.date.localeCompare(a.date));
}
export function saveItem<T extends { id: string }>(list: T[], value: T) {
  return [value, ...list.filter((row) => row.id !== value.id)];
}
export function monthly(data: PortalData, now: string, start = monthStart(now, -5)) {
  const first = new Date(start);
  const last = new Date(now);
  const length =
    (last.getUTCFullYear() - first.getUTCFullYear()) * 12 +
    last.getUTCMonth() -
    first.getUTCMonth() +
    1;
  const included = (date: string) => date >= start && date <= now;
  return Array.from({ length }, (_, i) => {
    const month = monthStart(start, i).slice(0, 7);
    return {
      month,
      downloads: data.downloads.filter((d) => included(d.date) && d.date.startsWith(month)).length,
      users: data.users.filter((u) => included(u.joined) && u.joined.startsWith(month)).length,
      tickets: data.tickets.filter(
        (q) => included(q.messages[0]!.date) && q.messages[0]!.date.startsWith(month),
      ).length,
    };
  });
}
const names = [
  "Rina Kartika",
  "Bayu Pratama",
  "Sari Wulandari",
  "Dimas Saputra",
  "Nadia Putri",
  "Andi Maulana",
  "Ratih Larasati",
  "Ahmad Fauzan",
  "Bunga Maharani",
  "Fajar Nugraha",
  "Citra Lestari",
  "Arif Setiawan",
  "Wulan Pertiwi",
  "Sinta Dewi",
  "Raka Hidayat",
  "Eka Ramadhan",
  "Dewi Anggraini",
  "Budi Santoso",
  "Rizki Akbar",
  "Ayu Permata",
];
const versions: [string, string, string][] = [
  ["v1.0.0", "Kantor virtual 3D dan ekspor MP4 lokal.", "3D office and local MP4 export."],
  [
    "v1.1.0",
    "Periksa hasil di Remotion Studio sebelum render.",
    "Review your work in Remotion Studio before rendering.",
  ],
  [
    "v1.2.0",
    "Simpan catatan progres untuk melanjutkan proyek dengan AI.",
    "Save progress notes to resume a project with AI.",
  ],
  ["v1.2.1", "Panduan pemula dan contoh naskah baru.", "Updated starter guide and sample scripts."],
  [
    "v1.3.0",
    "Audio Mixer, transkripsi lokal, dan kontrol animasi 2.5D.",
    "Audio Mixer, local transcription and 2.5D animation controls.",
  ],
];
const news: [string, string, string, string][] = [
  [
    "Selamat datang",
    "Welcome",
    "Mulai dari panduan instalasi untuk laptop Anda.",
    "Start with the installation guide for your laptop.",
  ],
  [
    "Bantuan teknis",
    "Technical support",
    "Sertakan versi aplikasi saat membuat tiket.",
    "Include your app version when submitting a ticket.",
  ],
  [
    "Tips audio",
    "Audio tips",
    "Periksa level musik dan narasi sebelum ekspor.",
    "Check music and voice levels before export.",
  ],
  [
    "Kelas animasi",
    "Animation workshop",
    "Coba latihan keyframe di Panduan.",
    "Try the keyframe exercise in the guide.",
  ],
  [
    "Sebelum memperbarui",
    "Before you update",
    "Salin folder proyek dan aset sebelum memasang versi baru.",
    "Back up project and asset folders before updating.",
  ],
];
const issues: [Ticket["category"], string, string, string][] = [
  [
    "render",
    "Render pertama lama",
    "Apakah render pertama biasanya lebih lama?",
    "Ya, tunggu unduhan browser render pertama selesai.",
  ],
  [
    "render",
    "Preview tidak terbuka",
    "Jendela preview tidak muncul setelah saya klik.",
    "Pastikan terminal masih berjalan lalu buka ulang preview.",
  ],
  [
    "video",
    "Edit video MP4",
    "Bagaimana cara menambahkan judul?",
    "Tambahkan judul di rencana JSON lalu periksa preview.",
  ],
  [
    "audio",
    "Voice-over dari ponsel",
    "Apakah format M4A bisa dipakai?",
    "Bisa, gunakan WAV, MP3 atau M4A.",
  ],
  [
    "install",
    "Instalasi di Mac",
    "Berkas command belum dapat dibuka.",
    "Ikuti langkah macOS pada halaman Panduan.",
  ],
  [
    "audio",
    "Suara latar",
    "Musik menutupi suara narator.",
    "Turunkan volume musik di Audio Mixer.",
  ],
  [
    "video",
    "Durasi adegan",
    "Bagaimana saya membagi narasi?",
    "Pisahkan narasi menjadi beberapa paragraf.",
  ],
  ["other", "Lokasi hasil", "Di mana saya bisa menemukan MP4?", "Buka folder render-video/hasil."],
  ["install", "Versi Node", "Versi Node mana yang disarankan?", "Gunakan Node.js LTS 22 atau 24."],
  [
    "other",
    "Aset proyek",
    "Bagaimana memindahkan proyek ke laptop baru?",
    "Salin proyek beserta seluruh folder asetnya.",
  ],
];
export function seed(now: string): PortalData {
  const month = (i: number) => monthStart(now, i - 5);
  const clients: User[] = names.map((name, i) => ({
    id: `c${i}`,
    name,
    role: "client",
    active: i !== 3 && i !== 13,
    read: [],
    email: i === 0 ? "client@ykantor.test" : `${name.toLowerCase().replace(" ", ".")}@example.com`,
    joined: month(Math.floor((i * 6) / names.length)),
  }));
  clients[1]!.review = {
    stars: 5,
    date: month(5),
    published: true,
    message:
      "Saya bisa mengecek transisi sebelum render. Waktu revisi video kelas jadi lebih singkat.",
  };
  clients[2]!.review = {
    stars: 4,
    date: month(5),
    published: true,
    message: "Latihan keyframe membantu saya membuat judul bergerak untuk video pertama.",
  };
  clients[4]!.review = {
    stars: 4,
    date: now,
    published: false,
    message: "Boleh tambahkan kelas tentang sinkronisasi musik dan narasi?",
  };
  const releases = versions
    .map(([version, id, en], i) => ({
      id: `r${i}`,
      version,
      date: month(i),
      published: true,
      url: "",
      body: { id, en },
    }))
    .reverse();
  const downloads = [7, 11, 9, 15, 12, 18]
    .flatMap((length, i) => {
      const start = month(i);
      const pool = clients.filter((c) => c.joined <= start && c.active);
      const version = versions[Math.min(i, versions.length - 1)]![0];
      return Array.from({ length }, (_, j) => {
        const date = new Date(start);
        date.setUTCDate(1 + ((j * 7) % 27));
        const day = date.toISOString().slice(0, 10);
        return {
          id: `d${i}-${j}`,
          date: day > now ? now : day,
          client: pool[j % pool.length]!.id,
          version,
        };
      });
    })
    .sort((a, b) => b.date.localeCompare(a.date));
  const tickets = issues.map(([category, subject, question, answer], i): Ticket => {
    const date = i === 0 ? now : month(5);
    const status = (["done", "waiting", "progress"] as const)[i % 3]!;
    const messages = [{ id: `m${i}`, body: question, date, admin: false }];
    if (status !== "waiting") messages.push({ id: `a${i}`, body: answer, date, admin: true });
    return { id: `t${i}`, client: i === 2 ? "c0" : `c${i}`, category, status, subject, messages };
  });
  return {
    home: defaultHome,
    gallery: initialWorks,
    ideas: sampleIdeas,
    users: [
      {
        id: "admin",
        name: "Anisa Rahma",
        email: "admin@ykantor.test",
        role: "admin",
        active: true,
        read: [],
        joined: month(0),
      },
      ...clients,
    ],
    releases,
    downloads,
    tickets,
    announcements: news
      .map(([id, en, body, translation], i) => ({
        id: `n${i}`,
        title: { id, en },
        date: month(i + 1),
        body: { id: body, en: translation },
        published: true,
      }))
      .reverse(),
  };
}
