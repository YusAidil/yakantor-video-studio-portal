import { createFileRoute, Link } from "@tanstack/react-router";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Stats, Activity } from "@/components/site/activity";
import { PageHeader, Panel } from "@/components/site/page";
import { useAccount } from "@/lib/portal-store";
import { monthStart, reviews, today } from "@/lib/portal-data";
import { report, exportReport } from "@/lib/report";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/admin/")({ component: Overview });
function Overview() {
  const { data } = useAccount();
  const { t, lang } = useI18n();
  const open = data.tickets.filter((q) => q.status !== "done");
  const [start, setStart] = useState(() => monthStart(today(), -5));
  const [end, setEnd] = useState(today);
  const [busy, setBusy] = useState(false);
  const valid =
    !!start &&
    !!end &&
    start >= "2000-01-01" &&
    end <= today() &&
    start <= end &&
    start >= monthStart(end, -11);
  const summary = valid ? report(data, start, end) : null;
  const ratings = reviews(data.users);
  const avg = ratings.length
    ? (ratings.reduce((sum, r) => sum + r.stars, 0) / ratings.length).toFixed(1)
    : "—";
  async function download(format: "pdf" | "xlsx") {
    if (!summary) return;
    setBusy(true);
    try {
      await exportReport(summary, lang, format);
    } catch (error) {
      console.error(error);
      toast.error(t("Ekspor gagal. Coba lagi.", "Export failed. Try again."));
    } finally {
      setBusy(false);
    }
  }
  const points = (summary?.points ?? []).map((p) => ({
    ...p,
    label: new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-GB", {
      month: "short",
      year: "2-digit",
      timeZone: "UTC",
    }).format(new Date(p.month + "-01")),
  }));
  const series = [
    { key: "downloads", title: t("Unduhan bulanan", "Monthly downloads"), color: "var(--primary)" },
    { key: "users", title: t("Pengguna baru", "New users"), color: "var(--violet)" },
  ];
  return (
    <>
      <PageHeader
        eyebrow="Administrator"
        title={t("Ringkasan portal", "Portal overview")}
        intro={t("Seluruh data demo, tanpa filter waktu.", "All demo data, regardless of date.")}
      />
      <Stats
        items={[
          [t("Total pengguna", "Total users"), data.users.length],
          [t("Pengguna aktif", "Active users"), data.users.filter((u) => u.active).length],
          [t("Unduhan", "Downloads"), data.downloads.length],
          [t("Total versi", "Total versions"), data.releases.length],
          [t("Tiket terbuka", "Open tickets"), open.length],
          [t("Rating rata-rata", "Average rating"), avg],
        ]}
      />
      <div className="actions mb-5 gap-5 text-sm text-primary">
        <Link to="/admin/bug">
          {t("Bug terbuka", "Open bugs")} · {open.filter((q) => q.bug).length}
        </Link>
        <Link to="/admin/fitur">
          {t("Usulan menunggu", "Pending ideas")} ·{" "}
          {data.ideas.filter((row) => row.status === "pending").length}
        </Link>
        <Link to="/admin/galeri">{t("Kelola galeri", "Manage gallery")} →</Link>
      </div>
      <Panel className="mb-5">
        <div className="row">
          <h2 className="section-title">{t("Laporan aktivitas", "Activity report")}</h2>
          <div className="actions">
            <Button disabled={!valid || busy} variant="outline" onClick={() => download("pdf")}>
              PDF
            </Button>
            <Button disabled={!valid || busy} variant="outline" onClick={() => download("xlsx")}>
              Excel
            </Button>
          </div>
        </div>
        <div className="actions my-5 items-end gap-4">
          <label className="field">
            {t("Dari", "From")}
            <Input
              type="date"
              value={start}
              min="2000-01-01"
              max={today()}
              onChange={(e) => setStart(e.target.value)}
            />
          </label>
          <label className="field">
            {t("Sampai", "Through")}
            <Input type="date" value={end} max={today()} onChange={(e) => setEnd(e.target.value)} />
          </label>
          <Button
            variant="secondary"
            onClick={() => {
              setStart(monthStart(today(), -5));
              setEnd(today());
            }}
          >
            {t("6 bulan terakhir", "Last 6 months")}
          </Button>
        </div>
        {summary ? (
          <p className="muted">
            {summary.totals.users} {t("pengguna baru", "new users")} · {summary.totals.downloads}{" "}
            {t("unduhan", "downloads")} · {summary.totals.tickets} {t("tiket baru", "new tickets")}
          </p>
        ) : (
          <p role="alert" className="text-rose-300">
            {t(
              "Pilih rentang yang valid hingga hari ini, maksimal 12 bulan kalender.",
              "Choose a valid range through today, up to 12 calendar months.",
            )}
          </p>
        )}
      </Panel>
      {summary && (
        <div className="mb-5 grid gap-5 md:grid-cols-2">
          {series.map((s) => (
            <Panel key={s.key} className="min-w-0">
              <h2 className="section-title mb-4">{s.title}</h2>
              <ResponsiveContainer width="100%" height={200} minWidth={0}>
                <BarChart data={points}>
                  <XAxis
                    dataKey="label"
                    tickLine={false}
                    axisLine={false}
                    fontSize={13}
                    stroke="var(--muted-foreground)"
                  />
                  <YAxis
                    width={25}
                    allowDecimals={false}
                    tickLine={false}
                    axisLine={false}
                    fontSize={13}
                    stroke="var(--muted-foreground)"
                  />
                  <Tooltip
                    cursor={{ fill: "var(--secondary)" }}
                    contentStyle={{
                      background: "var(--background)",
                      borderRadius: 12,
                      borderColor: "var(--border)",
                    }}
                  />
                  <Bar
                    name={s.title}
                    dataKey={s.key}
                    fill={s.color}
                    radius={[6, 6, 0, 0]}
                    maxBarSize={40}
                  />
                </BarChart>
              </ResponsiveContainer>
            </Panel>
          ))}
        </div>
      )}
      <div className="grid gap-5 md:grid-cols-2">
        <Activity />
        <Panel>
          <div className="row mb-4">
            <h2 className="section-title">{t("Perlu ditangani", "Needs attention")}</h2>
            <Link to="/admin/tiket" className="text-sm text-primary">
              {t("Kelola", "Manage")} →
            </Link>
          </div>
          {open.length ? (
            open.slice(0, 5).map((q) => (
              <p key={q.id} className="border-t py-4 text-sm">
                <Link className="hover:text-primary" to={q.bug ? "/admin/bug" : "/admin/tiket"}>
                  {q.bug ? "Bug · " : ""}
                  {q.subject}
                </Link>
              </p>
            ))
          ) : (
            <p className="muted">{t("Semua tiket selesai.", "All tickets resolved.")}</p>
          )}
        </Panel>
      </div>
    </>
  );
}
