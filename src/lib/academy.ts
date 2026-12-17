import type { L } from "./i18n";

type Lesson = {
  id: string;
  tool: string;
  title: L;
  project: string;
  video: string;
  minutes: number;
  steps: L[];
};

export const lessons: Lesson[] = [
  {
    id: "cut",
    tool: "Edit Video",
    project: "Cara Belajar",
    video: "belajar",
    minutes: 8,
    title: { id: "Sunting klip dengan Studio Canvas Pro", en: "Edit with Studio Canvas Pro" },
    steps: [
      {
        id: "Pilih satu gagasan dari rekaman pembicara. Potong di akhir kalimat dan pertahankan suara aslinya.",
        en: "Choose one idea from a talking-head clip. Cut at the end of the sentence and keep the original audio.",
      },
      {
        id: "Gunakan tema Studio Canvas Pro + Core 2.1. Atur bingkai vertikal dan jaga wajah pembicara tetap terlihat saat memperbesar gambar.",
        en: "Use Studio Canvas Pro + Core 2.1. Frame vertically and keep the speaker in view when zooming in.",
      },
      {
        id: "Tampilkan kata kunci setiap kali topik berganti. Periksa kontras teks dan kesesuaian waktunya dengan suara.",
        en: "Show keywords as the topic changes. Check contrast and timing against the speaker’s voice.",
      },
    ],
  },
  {
    id: "type",
    tool: "Motion Graphics",
    project: "Ritme",
    video: "ritme",
    minutes: 10,
    title: { id: "Animasikan tipografi", en: "Animate typography" },
    steps: [
      {
        id: "Buat komposisi 30 fps. Tambahkan satu kata pendek dengan huruf tebal di tengah kanvas.",
        en: "Create a 30 fps composition. Center a short, bold word on the canvas.",
      },
      {
        id: "Pada frame 0, turunkan teks 80 piksel dan atur opasitas ke 0%. Pada frame 18, kembalikan ke tengah dengan opasitas 100%.",
        en: "At frame 0, move the text down 80 pixels and set opacity to 0%. At frame 18, return it to center at 100%.",
      },
      {
        id: "Gunakan ease-out agar teks melambat saat tiba. Sisakan satu detik untuk membaca sebelum teks keluar.",
        en: "Use ease-out to slow the arrival. Leave one second to read the word before the exit.",
      },
    ],
  },
  {
    id: "orbit",
    tool: "Animation Studio",
    project: "Orbit",
    video: "orbit",
    minutes: 12,
    title: { id: "Ciptakan kedalaman dengan paralaks", en: "Create depth with parallax" },
    steps: [
      {
        id: "Buat adegan 2.5D dengan latar bintang, satu planet besar di tengah dan satelit kecil di depan.",
        en: "Build a 2.5D scene with a star background, a planet in the middle and a small satellite in front.",
      },
      {
        id: "Dalam tiga detik, geser bintang 10 piksel, planet 40 piksel dan satelit 120 piksel ke arah yang sama.",
        en: "Over three seconds, move the stars by 10 pixels, the planet by 40 and the satellite by 120 in the same direction.",
      },
      {
        id: "Balik gerakan selama tiga detik berikutnya. Periksa apakah frame awal dan akhir menyambung tanpa lompatan.",
        en: "Reverse the motion over the next three seconds. Check that the start and end frames loop smoothly.",
      },
    ],
  },
];
