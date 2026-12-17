import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHeader, Panel } from "@/components/site/page";
import { useI18n } from "@/lib/i18n";
import { usePortal } from "@/lib/portal-store";

export const Route = createFileRoute("/admin/")({
  component: Overview,
});

function Overview() {
  const { tr, date } = useI18n();
  const { clients, downloads, questions } = usePortal();
  const open = questions.filter((q) => !q.answer);
  const stats = [
    { label: tr({ id: "Client", en: "Clients" }), value: clients.length },
    { label: tr({ id: "Client aktif", en: "Active clients" }), value: clients.filter((c) => c.active).length },
    { label: tr({ id: "Unduhan", en: "Downloads" }), value: downloads.length },
    { label: tr({ id: "Pertanyaan belum dijawab", en: "Unanswered questions" }), value: open.length },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Admin"
        title={tr({ id: "Ringkasan", en: "Overview" })}
        intro={tr({ id: "Angka di bawah ini berasal dari data contoh.", en: "The numbers below come from sample data." })}
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Panel key={stat.label}>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="mt-2 font-display text-4xl font-bold">{stat.value}</p>
          </Panel>
        ))}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <Panel>
          <h2 className="text-lg font-semibold">{tr({ id: "Unduhan terbaru", en: "Recent downloads" })}</h2>
          <ul className="mt-4 divide-y divide-border">
            {downloads.slice(0, 5).map((d) => (
              <li key={d.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 py-2.5 text-sm">
                <span className="truncate">
                  {d.client} <span className="text-muted-foreground">· {d.system}</span>
                </span>
                <span className="text-muted-foreground">
                  {d.version} · {date(d.date)}
                </span>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel>
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold">{tr({ id: "Menunggu jawaban", en: "Waiting for an answer" })}</h2>
            <Link to="/admin/kelola" className="text-sm text-primary underline-offset-4 hover:underline">
              {tr({ id: "Jawab", en: "Answer" })}
            </Link>
          </div>
          {open.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">{tr({ id: "Semua sudah dijawab.", en: "Everything is answered." })}</p>
          ) : (
            <ul className="mt-4 divide-y divide-border">
              {open.map((q) => (
                <li key={q.id} className="py-2.5 text-sm">
                  <p className="font-medium">{q.subject}</p>
                  <p className="text-muted-foreground">
                    {q.client} · {date(q.date)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </>
  );
}
