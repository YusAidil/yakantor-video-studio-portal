import type { L } from "./i18n";

type Theme = { name: string; colors: [string, string, string]; style: L };
export const themes: Theme[] = [
  {
    name: "Studio Canvas Pro + Core 2.1",
    colors: ["#261249", "#FFFEFA", "#CCFF39"],
    style: {
      id: "Judul tebal, aksen neon, dan transisi geser untuk video pembicara.",
      en: "Bold headlines, neon highlights and sliding transitions for talking heads.",
    },
  },
  {
    name: "Matcha Journal",
    colors: ["#213E25", "#FAFAEF", "#BEDF69"],
    style: {
      id: "Catatan editorial dengan lapisan kertas dan gerakan lembut.",
      en: "Editorial notes with paper layers and gentle movement.",
    },
  },
  {
    name: "Kinetic Typography",
    colors: ["#FEFDFF", "#170840", "#D6B7FF"],
    style: {
      id: "Kata kunci muncul bergantian mengikuti ketukan.",
      en: "Keywords appear in sequence on the beat.",
    },
  },
  {
    name: "Modern Minimalist",
    colors: ["#F6F5EF", "#202824", "#16654F"],
    style: {
      id: "Ruang kosong luas, satu fokus, dan takarir singkat.",
      en: "Generous negative space, one focal point and short captions.",
    },
  },
  {
    name: "Core V2",
    colors: ["#142F35", "#FFF9EE", "#FFD36B"],
    style: {
      id: "Diagram edukasi dengan garis penghubung dan sorotan bertahap.",
      en: "Educational diagrams with connectors and progressive highlights.",
    },
  },
  {
    name: "Studio Default",
    colors: ["#292441", "#FFFFFF", "#FFB35C"],
    style: {
      id: "Komposisi seimbang dengan takarir kotak dan aksen hangat.",
      en: "Balanced composition with boxed captions and warm accents.",
    },
  },
];
export const prompts = [
  {
    tool: "Edit Video",
    id: "Ambil bagian rekaman yang memuat satu gagasan utuh. Pertahankan suara pembicara. Tentukan titik potong dan tampilkan kata kunci tanpa menutupi wajah.",
    en: "Select a complete idea from the footage. Keep the original speech. Specify cuts and show keywords away from the face.",
  },
  {
    tool: "Motion Graphics",
    id: "Tulis naskah tiga bagian: pertanyaan, penjelasan, dan kesimpulan. Rancang transisi tipografi dengan keyframe masuk dan keluar untuk setiap bagian.",
    en: "Write a question, an explanation and a conclusion. Design typography transitions with entry and exit keyframes for each section.",
  },
  {
    tool: "Animation Studio",
    id: "Susun storyboard 2.5D dengan satu karakter, tujuan dan penyelesaian. Tentukan pose, posisi kamera dan kecepatan paralaks untuk tiap lapisan.",
    en: "Create a 2.5D storyboard with one character, a goal and a resolution. Specify poses, camera position and parallax speed for each layer.",
  },
  {
    tool: "Audio Mixer",
    id: "Susun rencana audio per adegan. Tandai saat musik diturunkan di bawah narasi, titik efek suara, dan durasi fade-out.",
    en: "Plan audio per scene. Mark music ducking under narration, sound effect cues and the fade-out duration.",
  },
];
