import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  AudioLines,
  Box,
  Clapperboard,
  Download,
  Layers3,
  Plus,
  Scissors,
  Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { published } from "@/lib/portal-data";
import { usePortal } from "@/lib/portal-store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "YKANTOR Video Studio — Produksi video AI di laptop Anda" },
      {
        name: "description",
        content:
          "Mulai dari edit video, desain motion graphics hingga animasi 3D. Temukan unduhan, panduan, dan dukungan YKANTOR.",
      },
    ],
  }),
  component: Home,
});

function ProductDemo() {
  const { t } = useI18n();
  const [frame, setFrame] = useState(42);
  return (
    <figure className="min-w-0 rounded-3xl border border-white/15 bg-card p-2.5 shadow-2xl sm:p-4">
      <figcaption className="row mb-3 px-1 text-xs font-medium text-muted-foreground">
        <span className="actions">
          <Clapperboard size={16} /> Moka.studio
        </span>
        <span className="text-[var(--chart-1)]">{t("Demo interaktif", "Interactive demo")}</span>
      </figcaption>
      <div className="overflow-hidden rounded-2xl">
        <img
          width="560"
          height="340"
          className="w-full"
          src="/moka.svg"
          alt={t(
            "Moka, animator kucing berhoodie di meja kerjanya",
            "Moka the cat animator in a hoodie at his desk",
          )}
          style={{
            transform: `scale(${1 + Math.abs(frame - 42) * 0.004}) translateX(${(frame - 42) * 0.1}%)`,
          }}
        />
      </div>
      <div className="row px-1 py-3 font-mono text-xs text-muted-foreground">
        <span>
          00:0{Math.floor(frame / 30)}:{String(frame % 30).padStart(2, "0")}
        </span>
        <span>{t("Geser untuk pratinjau", "Drag to preview")} ↔</span>
        <span>30 fps</span>
      </div>
      <div className="relative grid gap-1.5 pl-7">
        <div className="absolute inset-y-0 left-0 flex flex-col justify-around text-muted-foreground">
          <Video size={16} />
          <AudioLines size={16} />
        </div>
        <div className="flex h-6 gap-1">
          <div className="w-1/4 rounded bg-violet/70" />
          <div className="w-1/2 rounded bg-primary/80" />
          <div className="grow rounded bg-violet/70" />
        </div>
        <div
          className="flex h-6 items-center justify-evenly overflow-hidden rounded bg-[var(--chart-1)]/20"
          aria-hidden
        >
          {Array.from({ length: 95 }, (_, i) => (
            <i
              key={i}
              className="w-0.5 bg-[var(--chart-1)]"
              style={{ height: `${3 + ((i * 13) % 18)}px` }}
            />
          ))}
        </div>
        <div className="absolute inset-y-0 right-0 left-7">
          <div
            className="absolute -top-1 -bottom-1 w-0.5 bg-white shadow"
            style={{ left: `${(frame / 89) * 100}%` }}
          />
          <input
            type="range"
            className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0 focus-visible:opacity-70"
            min={0}
            max={89}
            value={frame}
            aria-label={t("Geser bingkai demo", "Scrub demo frames")}
            onChange={(e) => setFrame(e.target.valueAsNumber)}
          />
        </div>
      </div>
    </figure>
  );
}
function Home() {
  const { t, tr, date } = useI18n();
  const { data } = usePortal();
  const latest = published(data.releases)[0];
  const tools = [
    [
      Scissors,
      "Edit Video",
      t(
        "Ubah potongan MP4 dengan kode berbantuan AI. Atur transisi, potong adegan, lalu tambahkan takarir.",
        "Edit MP4 footage with AI-assisted code. Trim scenes, set transitions and add captions.",
      ),
    ],
    [
      Layers3,
      "Motion Graphics",
      t(
        "Gerakkan judul, logo, dan angka mengikuti irama narasi dengan keyframe.",
        "Use keyframes to move titles, logos and numbers in time with narration.",
      ),
    ],
    [
      Box,
      "Animation Studio",
      t(
        "Susun karakter dan latar dalam ruang 2D, 2.5D, atau 3D. Atur kamera untuk membangun kedalaman.",
        "Arrange characters and backgrounds in 2D, 2.5D or 3D. Position the camera for depth.",
      ),
    ],
  ] as const;
  const faq = [
    [
      t("Apakah saya mengedit video di sini?", "Can I edit videos here?"),
      t(
        "Tidak. Portal ini menyediakan rilis, panduan, dan bantuan. Produksi berlangsung di laptop Anda.",
        "No. This portal distributes releases, guides and support. Production happens on your laptop.",
      ),
    ],
    [
      t("Apakah saya harus selalu online?", "Do I always need internet?"),
      t(
        "Pemasangan awal dan layanan AI daring memerlukan koneksi. Render berjalan lokal setelah semua paket tersedia.",
        "Initial installation and online AI services require internet. Rendering runs locally once dependencies are available.",
      ),
    ],
    [
      t("Mengapa unduhannya berupa simulasi?", "Why are downloads simulated?"),
      t(
        "Ini portal demonstrasi. Jika installer belum tersedia, tombol simulasi tidak mengambil file. Kunjungi GitHub resmi di halaman Unduhan untuk kode sumber.",
        "This is a demo portal. Simulations do not retrieve files. Visit the official GitHub link under Downloads for source code.",
      ),
    ],
    [
      t("Bagaimana meminta bantuan?", "How can I get help?"),
      t(
        "Masuk sebagai client, buka Pusat bantuan, lalu buat tiket dengan versi dan kendala yang Anda temui.",
        "Sign in as a client, open Help center and submit a ticket with your version and issue.",
      ),
    ],
  ];
  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-6">
      <section className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-20">
        <div>
          <p className="eyebrow mb-6">YKANTOR Video Studio</p>
          <h1 className="font-display text-[clamp(2.75rem,5.5vw,5rem)] leading-[1.04] font-bold tracking-[-.055em]">
            {t("Studio video", "A video studio")}
            <br />
            <span className="text-primary">{t("di laptop Anda.", "on your laptop.")}</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            {t(
              "Dari naskah pertama hingga MP4. Edit video, buat motion graphics, dan hidupkan animasi dengan bantuan AI. Render tetap di perangkat Anda.",
              "From first script to MP4. Edit footage, design motion graphics and animate with AI assistance. Rendering stays on your device.",
            )}
          </p>
          <div className="actions mt-8 gap-3">
            <Button size="lg" className="h-12 px-5 font-semibold" asChild>
              <Link to="/unduhan">
                <Download />
                {t("Unduh sekarang", "Download now")}
              </Link>
            </Button>
            <Button size="lg" variant="ghost" className="h-12 px-3" asChild>
              <a href="#fitur">
                {t("Pelajari selengkapnya", "Learn more")}
                <ArrowDownRight />
              </a>
            </Button>
          </div>
          {latest && (
            <p className="muted mt-5">
              {t("Rilis demo", "Demo release")} {latest.version} · {date(latest.date)}
            </p>
          )}
        </div>
        <ProductDemo />
      </section>
      <section id="fitur" className="grid gap-8 border-y py-12 md:grid-cols-3 md:gap-12">
        {tools.map(([Icon, title, body], i) => (
          <div key={title}>
            <Icon
              size={30}
              className={["text-primary", "text-violet", "text-[var(--chart-1)]"][i]}
            />
            <h2 className="mt-5 mb-3 text-2xl font-semibold">{title}</h2>
            <p className="leading-relaxed text-muted-foreground">{body}</p>
          </div>
        ))}
      </section>
      <section className="grid items-start gap-8 py-16 md:grid-cols-2">
        <div>
          <p className="eyebrow">{t("Cara kerja", "Workflow")}</p>
          <h2 className="my-4 text-4xl font-bold">
            {t("Dari ide ke layar", "From idea to screen")}
          </h2>
          <p className="mb-5 max-w-md leading-relaxed text-muted-foreground">
            {t(
              "Atur suara di Audio Mixer, buat transkrip lokal dengan Whisper, dan gunakan kembali aset dari Asset Library.",
              "Mix audio, transcribe locally with Whisper and reuse media from your Asset Library.",
            )}
          </p>
          <Link className="actions text-primary" to="/panduan">
            {t("Buka panduan", "Open the guide")}
            <ArrowRight size={17} />
          </Link>
        </div>
        <ol className="divide-y">
          {[
            t(
              "Siapkan proyek dan pilih format video.",
              "Set up a project and choose a video format.",
            ),
            t("Masukkan naskah, klip, dan suara.", "Add a script, clips and audio."),
            t("Atur gerak dan periksa hasil di Preview.", "Adjust motion and check the preview."),
            t("Render MP4 secara lokal.", "Render an MP4 locally."),
          ].map((step, i) => (
            <li className="flex gap-5 py-4" key={step}>
              <span className="font-mono text-violet">0{i + 1}</span>
              {step}
            </li>
          ))}
        </ol>
      </section>
      {latest && (
        <section className="row rounded-2xl border bg-card p-6 sm:p-9">
          <div className="max-w-2xl">
            <p className="eyebrow">
              {t("Rilis demo terbaru", "Latest demo release")} · {latest.version}
            </p>
            <p className="mt-3">{tr(latest.body)}</p>
          </div>
          <Button asChild variant="outline">
            <Link to="/unduhan">
              {t("Riwayat versi", "Version history")}
              <ArrowRight />
            </Link>
          </Button>
        </section>
      )}
      <section className="mx-auto max-w-3xl py-16">
        <h2 className="mb-6 text-3xl font-bold">
          {t("Pertanyaan umum", "Frequently asked questions")}
        </h2>
        {faq.map(([q, a]) => (
          <details key={q} className="group border-t py-5">
            <summary className="flex list-none items-center justify-between gap-3 font-semibold">
              {q}
              <Plus className="size-5 shrink-0 text-primary transition-transform group-open:rotate-45" />
            </summary>
            <p className="mt-3 leading-relaxed text-muted-foreground">{a}</p>
          </details>
        ))}
      </section>
    </div>
  );
}
