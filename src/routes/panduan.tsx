import { createFileRoute } from "@tanstack/react-router";

import { Page, PageHeader, Panel } from "@/components/site/page";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useI18n, type L } from "@/lib/i18n";

const description =
  "Panduan memasang dan memakai ykantor: yang perlu disiapkan, langkah pasang, membuat video, dan mengedit MP4.";

export const Route = createFileRoute("/panduan")({
  head: () => ({
    meta: [
      { title: "Panduan — ykantor" },
      { name: "description", content: description },
      { property: "og:title", content: "Panduan — ykantor" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Guide,
});

const needs: L[] = [
  {
    id: "Node.js LTS (disarankan versi 22 atau 24).",
    en: "Node.js LTS (version 22 or 24 recommended).",
  },
  {
    id: "Internet untuk pemasangan pertama; paketnya sekitar 1 GB.",
    en: "Internet for the first install; the packages are about 1 GB.",
  },
  { id: "Ruang disk kosong minimal 3 GB.", en: "At least 3 GB of free disk space." },
  { id: "Browser modern untuk membuka dashboard.", en: "A modern browser to open the dashboard." },
];

const windowsSteps: L[] = [
  {
    id: "Jalankan PASANG_PAKET.bat sekali dan tunggu sampai selesai.",
    en: "Run PASANG_PAKET.bat once and wait until it finishes.",
  },
  {
    id: "Jalankan BUKA_YKANTOR_V2.bat. Dashboard terbuka di http://127.0.0.1:4324.",
    en: "Run BUKA_YKANTOR_V2.bat. The dashboard opens at http://127.0.0.1:4324.",
  },
  {
    id: "Biarkan jendela terminal tetap terbuka selama memakai dashboard.",
    en: "Keep the terminal window open while you use the dashboard.",
  },
];

const unixSteps: L[] = [
  { id: "Buka Terminal di folder ykantor.", en: "Open Terminal in the ykantor folder." },
  {
    id: "Jalankan perintah di bawah ini; dua baris pertama cukup sekali.",
    en: "Run the commands below; the first two lines are needed only once.",
  },
  {
    id: "Di Mac, kedua berkas juga bisa diklik dua kali di Finder setelah chmod.",
    en: "On a Mac you can also double-click both files in Finder after chmod.",
  },
];

const useSteps: L[] = [
  {
    id: "Isi nama episode, judul, dan teks narasi. Satu paragraf menjadi satu scene.",
    en: "Fill in the episode name, title and narration. One paragraph becomes one scene.",
  },
  {
    id: "Unggah voice-over (.wav, .mp3, atau .m4a). Tanpa suara, video dibuat bisu.",
    en: "Upload a voice-over (.wav, .mp3 or .m4a). Without one the video is silent.",
  },
  {
    id: "Klik Kirim ke inbox, lalu pilih episode.",
    en: "Click Send to inbox, then pick the episode.",
  },
  {
    id: "Klik Preview lalu Buka preview untuk memeriksa video. Tutup preview setelah selesai.",
    en: "Click Preview then Open preview to check the video. Close the preview when you are done.",
  },
  {
    id: "Klik Render. MP4 muncul di bagian Hasil dan tersimpan di render-video/hasil.",
    en: "Click Render. The MP4 appears under Results and is saved in render-video/hasil.",
  },
];

const editModes: { name: string; file: string; can: L }[] = [
  {
    name: "JSON",
    file: "rencana-edit-video.json",
    can: {
      id: "Judul, kartu, dan angka animasi, zoom ke tengah, musik dan SFX, volume suara asli.",
      en: "Animated titles, cards and numbers, zoom to centre, music and SFX, original audio volume.",
    },
  },
  {
    name: "Kode",
    file: "EditSaya.tsx",
    can: {
      id: "Semua di atas, ditambah zoom ke titik, pan, getar, transisi, caption mengikuti naskah, color grade, potong, dan freeze.",
      en: "All of the above, plus zoom to a point, pan, shake, transitions, script-following captions, colour grade, cut and freeze.",
    },
  },
];

function Steps({ items }: { items: L[] }) {
  const { tr } = useI18n();
  return (
    <ol className="space-y-3">
      {items.map((item, index) => (
        <li key={item.en} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
          <span className="grid size-7 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
            {index + 1}
          </span>
          <p className="pt-0.5 text-sm text-muted-foreground">{tr(item)}</p>
        </li>
      ))}
    </ol>
  );
}

function Guide() {
  const { tr, t } = useI18n();
  const more = [
    [
      "Motion Graphics",
      t(
        "Buat komposisi, pilih judul atau logo, lalu pasang keyframe posisi awal dan akhir. Geser waktu untuk memeriksa geraknya.",
        "Create a composition, select a title or logo, then set position keyframes at the start and end. Scrub to check the movement.",
      ),
    ],
    [
      "Animation Studio",
      t(
        "Pilih adegan 2D, 2.5D, atau 3D. Susun latar dan karakter pada lapisan terpisah, lalu atur gerakan objek dan kamera.",
        "Choose a 2D, 2.5D or 3D scene. Put characters and scenery on separate layers, then adjust object and camera movement.",
      ),
    ],
    [
      t("Paket AI", "AI pack"),
      t(
        "Buka contoh prompt di paket AI. Isi durasi, format, dan gaya. Tinjau kode yang dihasilkan sebelum menggunakannya di Edit Video, lalu uji melalui Preview.",
        "Open a sample prompt from the AI pack. Specify duration, format and style. Review the generated code before using it in Edit Video, then test with Preview.",
      ),
    ],
    [
      t("Mengatasi masalah", "Troubleshooting"),
      t(
        "Preview kosong? Periksa terminal dan jalankan ulang aplikasi lokal. Jika render pertama lama, periksa internet dan ruang disk. Sertakan versi serta pesan kesalahan saat membuat tiket.",
        "Blank preview? Check your terminal and restart the local app. If the first render takes too long, check connectivity and disk space. Include the version and error when opening a ticket.",
      ),
    ],
  ];
  return (
    <Page>
      <PageHeader
        eyebrow={tr({ id: "Panduan", en: "Guide" })}
        title={tr({ id: "Pasang dan pakai ykantor", en: "Install and use ykantor" })}
        intro={tr({
          id: "Anda tidak perlu mengubah berkas program untuk membuat video biasa.",
          en: "You do not need to change any program file to make a regular video.",
        })}
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Panel>
          <h2 className="text-xl font-semibold">
            {tr({ id: "1. Yang perlu disiapkan", en: "1. What you need" })}
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            {needs.map((need) => (
              <li key={need.en}>{tr(need)}</li>
            ))}
          </ul>
        </Panel>

        <Panel>
          <h2 className="text-xl font-semibold">
            {tr({ id: "2. Pasang dan jalankan", en: "2. Install and run" })}
          </h2>
          <Tabs defaultValue="windows" className="mt-4">
            <TabsList>
              <TabsTrigger value="windows">Windows</TabsTrigger>
              <TabsTrigger value="unix">macOS / Linux</TabsTrigger>
            </TabsList>
            <TabsContent value="windows" className="mt-4">
              <Steps items={windowsSteps} />
            </TabsContent>
            <TabsContent value="unix" className="mt-4 space-y-4">
              <Steps items={unixSteps} />
              <pre className="overflow-x-auto rounded-xl border border-border bg-background p-4 text-xs leading-relaxed">
                {
                  "chmod +x pasang-paket.command buka-kantor.command\n./pasang-paket.command\n./buka-kantor.command"
                }
              </pre>
            </TabsContent>
          </Tabs>
        </Panel>

        <Panel>
          <h2 className="text-xl font-semibold">
            {tr({ id: "3. Membuat video", en: "3. Make a video" })}
          </h2>
          <div className="mt-4">
            <Steps items={useSteps} />
          </div>
        </Panel>

        <Panel>
          <h2 className="text-xl font-semibold">
            {tr({ id: "4. Edit video MP4", en: "4. Edit an MP4 video" })}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {tr({
              id: "Tersedia di kode terbaru. Ada dua mode edit:",
              en: "Available in the latest code. There are two edit modes:",
            })}
          </p>
          <div className="mt-4 space-y-3">
            {editModes.map((mode) => (
              <div key={mode.name} className="rounded-xl border border-border bg-background/50 p-4">
                <p className="font-semibold">
                  {mode.name}{" "}
                  <span className="ml-2 text-xs font-normal text-violet">{mode.file}</span>
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{tr(mode.can)}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 rounded-xl border border-amber/40 bg-amber/10 p-3 text-sm text-foreground">
            {tr({
              id: "Kode .tsx dijalankan saat render. Hanya pakai kode yang Anda buat sendiri atau yang Anda percaya.",
              en: "The .tsx code runs during rendering. Only use code you wrote yourself or that you trust.",
            })}
          </p>
        </Panel>
        {more.map(([title, body], i) => (
          <Panel key={title}>
            <h2 className="section-title">
              {i + 5}. {title}
            </h2>
            <p className="muted mt-3">{body}</p>
          </Panel>
        ))}
      </div>
    </Page>
  );
}
