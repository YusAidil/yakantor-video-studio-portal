import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Page, PageHeader } from "@/components/site/page";
import { useI18n } from "@/lib/i18n";
import { usePortal } from "@/lib/portal-store";
import { lessons } from "@/lib/academy";

export const Route = createFileRoute("/academy")({
  head: () => ({ meta: [{ title: "Academy — YKANTOR Video Studio" }] }),
  component: Academy,
});
function Academy() {
  const { t, tr } = useI18n();
  const { user, data, save } = usePortal();
  const completed = user?.lessons ?? [];
  const count = lessons.filter((l) => completed.includes(l.id)).length;
  function toggle(id: string) {
    if (user?.role !== "client") return;
    const next = completed.includes(id) ? completed.filter((k) => k !== id) : [...completed, id];
    save({
      users: data.users.map((row) => (row.id === user.id ? { ...row, lessons: next } : row)),
    });
  }
  return (
    <Page>
      <PageHeader
        eyebrow="YKANTOR Academy"
        title={t("Mulai dari satu adegan", "Start with one scene")}
        intro={t(
          "Tiga latihan singkat untuk dikerjakan di aplikasi desktop. Buka setiap kelas untuk mengikuti langkahnya.",
          "Three short exercises to try in the desktop app. Open each lesson for instructions.",
        )}
      />
      {user?.role === "client" ? (
        <div className="mb-6 max-w-xl">
          <label className="field">
            {t("Progres belajar", "Learning progress")} · {count}/{lessons.length}
            <progress max={lessons.length} value={count} className="h-2 w-full accent-primary" />
          </label>
        </div>
      ) : (
        !user && (
          <Link className="mb-6 block text-primary" to="/masuk">
            {t(
              "Masuk sebagai client untuk menyimpan progres",
              "Sign in as a client to save your progress",
            )}{" "}
            →
          </Link>
        )
      )}
      <div className="stack">
        {lessons.map((l, i) => {
          const done = completed.includes(l.id);
          const sample = data.gallery.find((work) => work.lesson === l.id && work.published);
          return (
            <details
              id={l.id}
              key={l.id}
              className="group scroll-mt-28 rounded-2xl border bg-card p-5 sm:p-7"
            >
              <summary className="flex list-none items-center gap-4">
                <span className="font-display text-3xl font-semibold text-violet">0{i + 1}</span>
                <span className="grow">
                  <span className="muted">
                    {l.tool} · {l.minutes} {t("menit", "min")}
                  </span>
                  <span className="section-title block">{tr(l.title)}</span>
                </span>
                {done ? (
                  <CheckCircle2 className="shrink-0 text-[var(--chart-1)]" />
                ) : (
                  <Circle className="shrink-0 text-muted-foreground group-open:text-primary" />
                )}
              </summary>
              <ol className="my-6 max-w-3xl list-decimal space-y-3 pl-5 leading-relaxed text-muted-foreground">
                {l.steps.map((step) => (
                  <li key={step.en}>{tr(step)}</li>
                ))}
              </ol>
              <div className="actions gap-4">
                {user?.role === "client" && (
                  <Button variant={done ? "secondary" : "default"} onClick={() => toggle(l.id)}>
                    {done
                      ? t("Batalkan selesai", "Mark incomplete")
                      : t("Tandai selesai", "Mark complete")}
                  </Button>
                )}
                {sample && (
                  <Link className="text-primary" to="/galeri" hash={sample.id}>
                    {t("Lihat contoh", "View example")} · {sample.title} →
                  </Link>
                )}
              </div>
            </details>
          );
        })}
      </div>
    </Page>
  );
}
