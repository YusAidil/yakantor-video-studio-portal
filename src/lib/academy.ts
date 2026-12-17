import type { L } from "./i18n";

type Lesson = {
  id: string;
  tool: string;
  title: L;
  project: string;
  minutes: number;
  steps: L[];
};

export const lessons: Lesson[] = [
  {
    id: "cut",
    tool: "Edit Video",
    project: "Senja / 01",
    minutes: 8,
    title: { id: "Potong klip mengikuti irama", en: "Cut footage to the beat" },
    steps: [
      {
        id: "Siapkan tiga klip pendek dan musik yang boleh Anda gunakan. Buat proyek berdurasi enam detik.",
        en: "Choose three short clips and music you have rights to use. Create a six-second project.",
      },
      {
        id: "Tempatkan klip di detik 0, 2, dan 4. Potong bagian kosong sebelum gerakan pertama di setiap klip.",
        en: "Place the clips at 0, 2 and 4 seconds. Trim the lead-in before the first movement in each clip.",
      },
      {
        id: "Putar preview dengan musik. Geser titik potong satu atau dua frame sampai pergantian gambar terasa pas dengan ketukan.",
        en: "Preview with music. Nudge cuts by one or two frames until each image change lands on a beat.",
      },
    ],
  },
  {
    id: "type",
    tool: "Motion Graphics",
    project: "Ritme",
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
    project: "Orbit / 03",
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
