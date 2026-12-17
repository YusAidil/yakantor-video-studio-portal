import { createFileRoute, Link } from "@tanstack/react-router";
import { Bot, Download, Laptop, MonitorPlay, Scissors, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useI18n, type L } from "@/lib/i18n";
import { usePortal } from "@/lib/portal-store";

const description =
  "ykantor adalah dashboard kantor 3D untuk membuat dan mengedit video vertikal di laptop sendiri. Unduh, pelajari, dan dapatkan bantuan di sini.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ykantor — Dashboard kantor 3D untuk video vertikal" },
      { name: "description", content: description },
      { property: "og:title", content: "ykantor — Dashboard kantor 3D untuk video vertikal" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const rooms: { name: L; file: string; state: L; tone: "done" | "busy" | "wait" }[] = [
  { name: { id: "Naskah", en: "Script" }, file: "naskah.json", state: { id: "Siap", en: "Ready" }, tone: "done" },
  { name: { id: "Suara", en: "Voice" }, file: "voice.mp3", state: { id: "Siap", en: "Ready" }, tone: "done" },
  { name: { id: "Preview", en: "Preview" }, file: "127.0.0.1:4311", state: { id: "Terbuka", en: "Open" }, tone: "busy" },
  { name: { id: "Render", en: "Render" }, file: "1080×1920 · 60 fps", state: { id: "Menunggu", en: "Waiting" }, tone: "wait" },
];

const toneClass = {
  done: "border-primary/60 text-primary shadow-glow",
  busy: "border-amber/60 text-amber",
  wait: "border-border text-muted-foreground",
} as const;

const features: { icon: typeof Laptop; title: L; text: L }[] = [
  {
    icon: Laptop,
    title: { id: "Berjalan di laptop sendiri", en: "Runs on your own laptop" },
    text: {
      id: "Tanpa server cloud dan tanpa AI saat render. Bisa dipakai di Windows, macOS, dan Linux.",
      en: "No cloud server and no AI while rendering. Works on Windows, macOS and Linux.",
    },
  },
  {
    icon: MonitorPlay,
    title: { id: "Preview sebelum render", en: "Preview before rendering" },
    text: {
      id: "Putar dan geser video di Remotion Studio, perbaiki, lalu render MP4 1080×1920 60 fps.",
      en: "Play and scrub the video in Remotion Studio, fix it, then render a 1080×1920 60 fps MP4.",
    },
  },
  {
    icon: Scissors,
    title: { id: "Edit MP4 yang sudah ada", en: "Edit an existing MP4" },
    text: {
      id: "Tambahkan judul, zoom, caption, musik, dan efek lewat rencana JSON atau kode edit bebas.",
      en: "Add titles, zooms, captions, music and effects through a JSON plan or free-form edit code.",
    },
  },
  {
    icon: Bot,
    title: { id: "Siap bekerja dengan AI", en: "Ready to work with AI" },
    text: {
      id: "Skill, prompt siap pakai, dan catatan progres agar pekerjaan bisa dilanjutkan di AI mana pun.",
      en: "A skill, ready-made prompts and a progress note so work can continue in any AI.",
    },
  },
];

const steps: L[] = [
  { id: "Isi naskah: satu paragraf menjadi satu scene.", en: "Write the script: one paragraph becomes one scene." },
  { id: "Unggah voice-over; durasi video mengikuti suara.", en: "Upload a voice-over; the video follows its length." },
  { id: "Buka preview dan periksa hasilnya.", en: "Open the preview and check the result." },
  { id: "Klik Render dan ambil MP4 di bagian Hasil.", en: "Click Render and collect the MP4 under Results." },
];

function Index() {
  const { tr } = useI18n();
  const { releases } = usePortal();
  const latest = releases[0];

  return (
    <div>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:py-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <Sparkles className="size-3.5 text-primary" />
            {tr({ id: "Rilis terbaru", en: "Latest release" })} {latest?.version}
          </p>
          <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            {tr({ id: "Kantor 3D untuk ", en: "A 3D office for " })}
            <span className="text-primary">{tr({ id: "video vertikal", en: "vertical video" })}</span>
            {tr({ id: " Anda.", en: "." })}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            {tr({
              id: "Kirim naskah, suara, atau MP4 lewat dashboard, lihat preview, lalu klik Render. Semua berjalan di laptop Anda sendiri.",
              en: "Send a script, a voice-over or an MP4 through the dashboard, preview it, then click Render. Everything runs on your own laptop.",
            })}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <Link to="/unduhan">
                <Download />
                {tr({ id: "Unduh ykantor", en: "Download ykantor" })}
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/panduan">{tr({ id: "Baca panduan", en: "Read the guide" })}</Link>
            </Button>
          </div>
        </div>

        <div aria-hidden className="rounded-3xl border border-border bg-card/70 p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-display font-semibold tracking-[0.25em] text-foreground">KANTOR</span>
            <span className="inline-flex items-center gap-2">
              <i className="size-2.5 rounded-full bg-primary shadow-glow" />
              {tr({ id: "Tersambung", en: "Connected" })}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {rooms.map((room) => (
              <div key={room.file} className={`rounded-2xl border bg-background/60 p-4 ${toneClass[room.tone]}`}>
                <p className="font-display text-base font-semibold text-foreground">{tr(room.name)}</p>
                <p className="mt-1 truncate text-xs text-muted-foreground">{room.file}</p>
                <p className="mt-6 text-xs font-bold uppercase tracking-wider">{tr(room.state)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title.en} className="rounded-2xl border border-border bg-card p-5">
              <feature.icon className="size-6 text-violet" />
              <h2 className="mt-4 text-lg font-semibold">{tr(feature.title)}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{tr(feature.text)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
          <h2 className="text-2xl font-bold">{tr({ id: "Dari naskah ke MP4 dalam empat langkah", en: "From script to MP4 in four steps" })}</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.en} className="rounded-2xl border border-border bg-background/50 p-4">
                <span className="font-display text-2xl font-bold text-primary">{index + 1}</span>
                <p className="mt-2 text-sm text-muted-foreground">{tr(step)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
