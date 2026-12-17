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
  MessageCircle,
  Plus,
  Scissors,
  Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { published, reviews } from "@/lib/portal-data";
import { Modal } from "@/components/site/modal";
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
  const [guide, setGuide] = useState(false);
  const { user } = usePortal();
  return (
    <figure className="studio-demo">
      <figcaption className="row mb-3 px-1 text-xs font-medium text-muted-foreground">
        <span className="actions">
          <Clapperboard size={16} /> Moka.studio
        </span>
        <span className="text-[var(--chart-1)]">{t("Demo interaktif", "Interactive demo")}</span>
      </figcaption>
      <button
        type="button"
        onClick={() => setGuide(true)}
        className="relative block w-full overflow-hidden rounded-2xl"
      >
        <img
          width="560"
          height="340"
          className="moka-preview w-full"
          src="/moka.svg"
          alt={t(
            "Moka, animator kucing berhoodie di meja kerjanya",
            "Moka the cat animator in a hoodie at his desk",
          )}
          style={{
            transform: `scale(${1 + Math.abs(frame - 42) * 0.004}) translateX(${(frame - 42) * 0.1}%)`,
          }}
        />
        <span className="actions absolute right-3 bottom-3 rounded-full bg-black/80 px-4 py-2 text-sm font-medium text-white">
          <MessageCircle size={16} />
          {t("Tanya Moka", "Ask Moka")}
        </span>
      </button>
      {guide && (
        <Modal title={t("Halo, saya Moka!", "Hi, I’m Moka!")} close={() => setGuide(false)}>
          <p className="muted">
            {t(
              "Mau mulai dari mana? Pilih tujuan dan saya tunjukkan langkahnya.",
              "Where would you like to start? Pick a goal and I’ll show you the way.",
            )}
          </p>
          {(
            [
              [
                "/panduan",
                t("Pasang aplikasi", "Install the app"),
                t(
                  "Siapkan Node.js LTS dan pilih panduan sesuai sistem operasi.",
                  "Prepare Node.js LTS and pick your operating system.",
                ),
              ],
              [
                "/academy",
                t("Buat video pertama", "Make my first video"),
                t(
                  "Mulai dari latihan memotong klip pendek.",
                  "Start with the short clip exercise.",
                ),
              ],
              [
                "/galeri",
                t("Cari ide animasi", "Find animation ideas"),
                t(
                  "Putar karya contoh untuk melihat tekniknya.",
                  "Play a sample project to see how it works.",
                ),
              ],
              [
                user?.role === "admin" ? "/admin/tiket" : user ? "/akun/bantuan" : "/masuk",
                t("Butuh bantuan", "Get help"),
                t("Buka tiket di dashboard setelah masuk.", "Sign in to access support tickets."),
              ],
            ] as const
          ).map(([to, title, description]) => (
            <Link to={to} key={to} className="rounded-xl border p-3 hover:border-primary">
              <span className="row font-semibold">
                {title}
                <ArrowRight size={16} />
              </span>
              <span className="muted">{description}</span>
            </Link>
          ))}
        </Modal>
      )}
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
  const { home } = data;
  const visible = reviews(data.users).filter((r) => r.published);
  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-6">
      <section className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-20">
        <div>
          <p className="eyebrow mb-6">YKANTOR Video Studio</p>
          <h1 className="font-display text-[clamp(2.75rem,5.5vw,5rem)] leading-[1.04] font-bold tracking-[-.055em]">
            {tr(home.title)}
            <br />
            <span className="text-primary">{tr(home.accent)}</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            {tr(home.intro)}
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
        <div className="studio-grid min-w-0 rounded-3xl p-1 sm:p-4">
          <ProductDemo />
        </div>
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
      <section className="row my-12 gap-6 rounded-3xl border bg-violet/10 p-6 sm:p-9">
        <div>
          <p className="eyebrow">YKANTOR Academy</p>
          <h2 className="mt-3 text-3xl font-bold">
            {t("Belajar lewat proyek kecil", "Learn with small projects")}
          </h2>
        </div>
        <div className="actions">
          <Button asChild>
            <Link to="/academy">
              {t("Buka kelas", "Explore classes")}
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/galeri">{t("Galeri karya", "Showcase")}</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/studio">Creative Hub</Link>
          </Button>
        </div>
      </section>
      {!!visible.length && (
        <section>
          <h2 className="mb-5 text-2xl font-bold">{t("Ulasan kreator", "Creator reviews")}</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {visible.slice(0, 4).map((r) => (
              <figure className="rounded-2xl border bg-card p-6" key={r.id}>
                <figcaption className="row font-semibold">
                  {r.name}
                  <span className="text-primary" aria-label={`${r.stars}/5`}>
                    {"★".repeat(r.stars)}
                  </span>
                </figcaption>
                <blockquote className="mt-3 text-muted-foreground">{r.message}</blockquote>
              </figure>
            ))}
          </div>
        </section>
      )}
      {!!home.faq.length && (
        <section className="mx-auto max-w-3xl py-16">
          <h2 className="mb-6 text-3xl font-bold">
            {t("Pertanyaan umum", "Frequently asked questions")}
          </h2>
          {home.faq.map(({ id, question, answer }) => (
            <details key={id} className="group border-t py-5">
              <summary className="flex list-none items-center justify-between gap-3 font-semibold">
                {tr(question)}
                <Plus className="size-5 shrink-0 text-primary transition-transform group-open:rotate-45" />
              </summary>
              <p className="mt-3 leading-relaxed text-muted-foreground">{tr(answer)}</p>
            </details>
          ))}
        </section>
      )}
    </div>
  );
}
