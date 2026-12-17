import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Page, PageHeader } from "@/components/site/page";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/studio")({
  head: () => ({ meta: [{ title: "Creative Hub — YKANTOR" }] }),
  component: Studio,
});
function Studio() {
  const { t } = useI18n();
  const [animation, setAnimation] = useState(false);
  const screenshot = animation ? "/studio/animasi.jpg" : "/studio/kantor.jpg";
  const label = animation ? "Animation Studio" : t("Kantor interaktif", "Interactive office");
  return (
    <Page>
      <PageHeader
        eyebrow="Creative Hub"
        title={t("Jelajahi studio", "Explore the studio")}
        intro={t(
          "Lihat tampilan asli YKANTOR V2.8, pilih tema dan siapkan prompt sebelum membuka proyek di laptop.",
          "Explore YKANTOR V2.8, choose a theme and prepare a prompt before opening your desktop project.",
        )}
      />
      <div className="grid items-center gap-8 lg:grid-cols-[1.7fr_1fr]">
        <figure className="min-w-0">
          <div className="actions mb-4">
            {[false, true].map((mode) => (
              <Button
                key={String(mode)}
                variant={animation === mode ? "default" : "outline"}
                aria-pressed={animation === mode}
                onClick={() => setAnimation(mode)}
              >
                {mode ? "Animation Studio" : t("Kantor interaktif", "Interactive office")}
              </Button>
            ))}
          </div>
          <a href={screenshot} target="_blank" rel="noreferrer" className="block">
            <img
              className="rounded-2xl border shadow-lg"
              width="1440"
              height="900"
              src={screenshot}
              alt={`YKANTOR V2.8 · ${label}`}
            />
            <span className="actions muted mt-3">
              {t("Perbesar tangkapan layar", "View full screenshot")}
              <ArrowUpRight size={16} />
            </span>
          </a>
        </figure>
        <div className="divide-y">
          {(
            [
              [
                "/tema",
                t("Pustaka tema", "Theme library"),
                t(
                  "Lihat contoh gerak dan unduh palet enam tema.",
                  "Explore motion previews and six downloadable palettes.",
                ),
              ],
              [
                "/prompt",
                t("Pustaka prompt AI", "AI prompt library"),
                t(
                  "Susun instruksi berdasarkan topik dan durasi.",
                  "Build a brief with your topic and duration.",
                ),
              ],
              [
                "/galeri",
                t("Sebelum & sesudah", "Before & after"),
                t(
                  "Bandingkan cuplikan asli dan edit Studio Canvas Pro.",
                  "Compare the source clip and the Studio Canvas Pro edit.",
                ),
              ],
            ] as const
          ).map(([to, title, body]) => (
            <Link key={to} to={to} className="group block py-6">
              <h2 className="row section-title group-hover:text-primary">
                {title}
                <ArrowUpRight className="text-primary" />
              </h2>
              <p className="muted mt-2">{body}</p>
            </Link>
          ))}
        </div>
      </div>
    </Page>
  );
}
