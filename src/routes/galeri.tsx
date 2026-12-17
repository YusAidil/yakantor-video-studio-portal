import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Page, PageHeader } from "@/components/site/page";
import { useI18n } from "@/lib/i18n";
import { lessons } from "@/lib/academy";
import type { Work } from "@/lib/portal-data";
import { usePortal } from "@/lib/portal-store";
import { Comparison } from "@/components/site/comparison";
import { Button } from "@/components/ui/button";

function canCompare(work: Work) {
  return work.lesson === "cut" && work.src === "/galeri/belajar.mp4";
}

export const Route = createFileRoute("/galeri")({
  head: () => ({ meta: [{ title: "Galeri karya — YKANTOR Video Studio" }] }),
  component: Gallery,
});
function Gallery() {
  const { t, tr } = useI18n();
  const current = useRef<{ video: HTMLVideoElement; work: Work } | null>(null);
  const [failed, setFailed] = useState<string[]>([]);
  const [compare, setCompare] = useState(true);
  const { data } = usePortal();
  const works = data.gallery.filter((row) => row.published);
  return (
    <Page>
      <PageHeader
        eyebrow="YKANTOR Studio"
        title={t("Galeri karya", "Showcase")}
        intro={t(
          "Putar karya YKANTOR, lalu pelajari tekniknya di Academy.",
          "Watch projects made with YKANTOR and explore the techniques in Academy.",
        )}
      />
      {!works.length && (
        <p className="empty">{t("Belum ada karya terbit.", "No published works yet.")}</p>
      )}
      {works.some(canCompare) && (
        <div className="actions mb-6 gap-4">
          <Button
            aria-pressed={compare}
            onClick={() => {
              if (current.current && canCompare(current.current.work))
                current.current.video.pause();
              setCompare(!compare);
            }}
          >
            {compare
              ? t("Lihat hasil saja", "Show final only")
              : t("Bandingkan sebelum & sesudah", "Compare before & after")}
          </Button>
          {compare && (
            <p className="muted">
              {t(
                "Geser garis pada Edit Video untuk membandingkan rekaman asli dan hasil edit.",
                "Drag the divider on Edit Video to compare the original and the edit.",
              )}
            </p>
          )}
        </div>
      )}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {works.map((work) => {
          const lesson = lessons.find((l) => l.id === work.lesson);
          return (
            <article
              key={work.id}
              id={work.id}
              className="mx-auto w-full max-w-sm scroll-mt-28 overflow-hidden rounded-2xl border bg-card"
            >
              <Comparison
                key={work.src}
                title={`${lesson?.tool ?? "YKANTOR"} — ${work.title}`}
                enabled={compare && canCompare(work)}
                src={work.src}
                onPlay={(video) => {
                  if (current.current?.video !== video) current.current?.video.pause();
                  current.current = { video, work };
                }}
                onError={() => setFailed((ids) => [...ids, work.src])}
              />
              <div className="p-5">
                {failed.includes(work.src) && (
                  <p role="alert" className="mb-3 text-sm">
                    {t("Video gagal diputar.", "Playback failed.")}{" "}
                    <a className="underline" href={work.src} download>
                      {t("Unduh MP4", "Download MP4")}
                    </a>
                  </p>
                )}
                <p className="eyebrow">{lesson?.tool}</p>
                <h2 className="my-2 font-display text-3xl font-bold">{work.title}</h2>
                <p className="muted">{tr(work.description)}</p>
                <div className="actions mt-5 gap-4">
                  <Link
                    to="/academy"
                    hash={work.lesson}
                    className="text-sm font-semibold text-primary"
                  >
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
