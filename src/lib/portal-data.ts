import { z } from "zod";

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
const userSchema = z.object({
  id: text,
  name: text,
  email: z.email(),
  role: z.enum(["admin", "client"]),
  joined: day,
  active: z.boolean(),
  digest: text.optional(),
  read: z.array(text),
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
  messages: z.array(z.object({ id: text, admin: z.boolean(), body: text, date: day })).min(1),
});
export const dataSchema = z.object({
  users: z.array(userSchema),
  releases: z.array(release),
  announcements: z.array(announcement),
  downloads: z.array(z.object({ id: text, client: text, version: text, date: day })),
  tickets: z.array(ticket),
});
export type User = z.infer<typeof userSchema>;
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
export function monthly(data: PortalData, now: string) {
  return Array.from({ length: 6 }, (_, i) => {
    const month = monthStart(now, i - 5).slice(0, 7);
    return {
      month,
      downloads: data.downloads.filter((d) => d.date.startsWith(month)).length,
      users: data.users.filter((u) => u.joined.startsWith(month)).length,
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
