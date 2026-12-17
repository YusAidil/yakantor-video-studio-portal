import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Page, PageHeader } from "@/components/site/page";
import { useI18n } from "@/lib/i18n";
import { lessons } from "@/lib/academy";

export const Route = createFileRoute("/galeri")({
  head: () => ({ meta: [{ title: "Galeri karya — YKANTOR Video Studio" }] }),
  component: Gallery,
});
function Gallery() {
  const { t, tr } = useI18n();
  const [playing, setPlaying] = useState("");
  return (
    <Page>
      <PageHeader
        eyebrow="YKANTOR Studio"
        title={t("Galeri karya", "Showcase")}
        intro={t(
          "Putar tiga studi gerak orisinal untuk melihat teknik yang dipelajari di Academy. Ini contoh visual, bukan hasil render pengguna.",
          "Play three original motion studies illustrating Academy techniques. These are visual examples, not user renders.",
        )}
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {lessons.map((l) => {
          const active = playing === l.id;
          return (
            <article
              key={l.id}
              id={l.id}
              className="scroll-mt-28 overflow-hidden rounded-2xl border bg-card"
            >
              <div className={`study ${l.id}`} data-playing={active} aria-hidden>
                {l.id === "cut" ? (
                  <>
                    <i />
                    <i />
                    <i />
                  </>
                ) : l.id === "type" ? (
                  <strong>RITME.</strong>
                ) : (
                  <>
                    <i />
                    <i />
                    <i />
                  </>
                )}
              </div>
              <div className="p-5">
                <p className="eyebrow">{l.tool}</p>
                <h2 className="my-2 font-display text-3xl font-bold">{l.project}</h2>
                <p className="muted">{tr(l.title)}</p>
                <div className="actions mt-5 gap-4">
                  <Button aria-pressed={active} onClick={() => setPlaying(active ? "" : l.id)}>
                    {active ? <Pause /> : <Play />}
                    {active ? t("Jeda", "Pause") : t("Putar", "Play")}
                  </Button>
                  <Link to="/academy" hash={l.id} className="text-sm font-semibold text-primary">
                    {t("Buka kelas", "Open lesson")} →
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </Page>
  );
}
