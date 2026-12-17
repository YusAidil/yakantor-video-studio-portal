import type { L } from "@/lib/i18n";

// Sample content for the ykantor companion portal. Release notes and guide steps follow
// the ykantor repository; clients, downloads and questions are made-up demo records.

export const REPO_URL = "https://github.com/YusAidil/ykantor";

export type Release = { version: string; date: string; latest?: boolean; notes: L[]; url: string };

export const initialReleases: Release[] = [
  {
    version: "v1.2.1",
    date: "2026-12-02",
    latest: true,
    url: `${REPO_URL}/archive/refs/tags/v1.2.1.zip`,
    notes: [
      {
        id: "Panduan pemula satu halaman: memasang ykantor, membuat dan merender video, memakai AI, dan melanjutkan pekerjaan setelah limit.",
        en: "A one-page beginner guide: installing ykantor, making and rendering a video, using AI, and continuing after a usage limit.",
      },
      { id: "README menautkan pengguna baru ke panduan tersebut.", en: "The README now points new users to that guide." },
    ],
  },
  {
    version: "v1.2.0",
    date: "2026-12-02",
    url: `${REPO_URL}/archive/refs/tags/v1.2.0.zip`,
    notes: [
      {
        id: "Template PROGRES.md agar pekerjaan bisa dilanjutkan setelah limit atau saat pindah chat, AI, maupun akun.",
        en: "A PROGRES.md template so work can continue after a limit or when moving to another chat, AI or account.",
      },
      {
        id: "Skill ykantor meminta AI mencatat status, keputusan, berkas, pemeriksaan, dan langkah berikutnya.",
        en: "The ykantor skill asks the AI to record status, decisions, files, checks and next steps.",
      },
      { id: "Prompt siap-tempel untuk AI penerus.", en: "Ready-to-paste prompts for the AI that takes over." },
    ],
  },
  {
    version: "v1.1.0",
    date: "2026-12-02",
    url: `${REPO_URL}/archive/refs/tags/v1.1.0.zip`,
    notes: [
      {
        id: "Preview sebelum render: video bisa diputar dan dicek di Remotion Studio sebelum dirender.",
        en: "Preview before rendering: play and check the video in Remotion Studio before you render.",
      },
      {
        id: "Batalkan render: menghentikan render yang berjalan dan menghapus MP4 yang belum jadi.",
        en: "Cancel a render: stops the running render and removes the unfinished MP4.",
      },
    ],
  },
  {
    version: "v1.0.0",
    date: "2026-12-02",
    url: `${REPO_URL}/archive/refs/tags/v1.0.0.zip`,
    notes: [
      {
        id: "Rilis publik pertama: dashboard kantor 3D, kirim naskah, voice, dan kode, render 1080x1920 60 fps di laptop sendiri.",
        en: "First public release: the 3D office dashboard, send script, voice and code, render 1080x1920 at 60 fps on your own laptop.",
      },
      {
        id: "Skill AI ykantor-video-studio, prompt siap pakai, contoh naskah, dan contoh kode dasar.",
        en: "The ykantor-video-studio AI skill, ready-made prompts, a sample script and starter code.",
      },
    ],
  },
];

export type Client = { id: string; name: string; email: string; joined: string; active: boolean; version: string };

export const initialClients: Client[] = [
  { id: "c1", name: "Rina Kartika", email: "rina@contoh.id", joined: "2026-12-03", active: true, version: "v1.2.1" },
  { id: "c2", name: "Bayu Pratama", email: "bayu@contoh.id", joined: "2026-12-04", active: true, version: "v1.2.1" },
  { id: "c3", name: "Sari Wulandari", email: "sari@contoh.id", joined: "2026-12-05", active: true, version: "v1.2.0" },
  { id: "c4", name: "Dimas Saputra", email: "dimas@contoh.id", joined: "2026-12-07", active: false, version: "v1.1.0" },
  { id: "c5", name: "Nadia Putri", email: "nadia@contoh.id", joined: "2026-12-09", active: true, version: "v1.2.1" },
  { id: "c6", name: "Andi Maulana", email: "andi@contoh.id", joined: "2026-12-12", active: true, version: "v1.0.0" },
];

export type Download = { id: string; client: string; version: string; date: string; system: string; mine?: boolean };

export const initialDownloads: Download[] = [
  { id: "d1", client: "Rina Kartika", version: "v1.2.1", date: "2026-12-15", system: "Windows", mine: true },
  { id: "d2", client: "Nadia Putri", version: "v1.2.1", date: "2026-12-14", system: "macOS" },
  { id: "d3", client: "Bayu Pratama", version: "v1.2.1", date: "2026-12-12", system: "Windows" },
  { id: "d4", client: "Rina Kartika", version: "v1.2.0", date: "2026-12-08", system: "Windows", mine: true },
  { id: "d5", client: "Sari Wulandari", version: "v1.2.0", date: "2026-12-06", system: "Linux" },
  { id: "d6", client: "Andi Maulana", version: "v1.0.0", date: "2026-12-05", system: "Windows" },
  { id: "d7", client: "Rina Kartika", version: "v1.1.0", date: "2026-12-03", system: "Windows", mine: true },
];

export type Question = {
  id: string;
  client: string;
  subject: string;
  body: string;
  date: string;
  answer?: string;
  mine?: boolean;
};

export const initialQuestions: Question[] = [
  {
    id: "q1",
    client: "Rina Kartika",
    subject: "Render pertama lama sekali",
    body: "Render pertama saya berhenti lama di awal. Apakah itu normal?",
    date: "2026-12-14",
    answer:
      "Normal. Saat render pertama, Remotion mengunduh browser khusus render. Render berikutnya lebih cepat.",
    mine: true,
  },
  {
    id: "q2",
    client: "Bayu Pratama",
    subject: "Preview tidak terbuka",
    body: "Tombol Buka preview tidak menampilkan apa pun di browser saya.",
    date: "2026-12-15",
  },
  {
    id: "q3",
    client: "Rina Kartika",
    subject: "Fitur edit MP4",
    body: "Saya memakai v1.2.1 tetapi tidak menemukan menu Edit video MP4.",
    date: "2026-12-16",
    mine: true,
  },
  {
    id: "q4",
    client: "Sari Wulandari",
    subject: "Voice-over format m4a",
    body: "Apakah voice-over .m4a dari ponsel bisa langsung dipakai?",
    date: "2026-12-10",
    answer: "Bisa. ykantor menerima .wav, .mp3, dan .m4a, dan durasi video mengikuti panjang suara.",
  },
];
