import { createFileRoute, Link } from "@tanstack/react-router";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Stats, Activity } from "@/components/site/activity";
import { PageHeader, Panel } from "@/components/site/page";
import { useAccount } from "@/lib/portal-store";
import { monthly, today } from "@/lib/portal-data";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/admin/")({ component: Overview });
function Overview() {
  const { data } = useAccount();
  const { t, lang } = useI18n();
  const open = data.tickets.filter((q) => q.status !== "done");
  const points = monthly(data, today()).map((p) => ({
    ...p,
    label: new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-GB", {
      month: "short",
      timeZone: "UTC",
    }).format(new Date(p.month + "-01")),
  }));
  const series = [
    { key: "downloads", title: t("Unduhan bulanan", "Monthly downloads"), color: "var(--primary)" },
    { key: "users", title: t("Pengguna baru", "New users"), color: "var(--violet)" },
  ];
  return (
    <>
      <PageHeader eyebrow="Administrator" title={t("Ringkasan portal", "Portal overview")} />
      <Stats
        items={[
          [t("Total pengguna", "Total users"), data.users.length],
          [t("Pengguna aktif", "Active users"), data.users.filter((u) => u.active).length],
          [t("Unduhan", "Downloads"), data.downloads.length],
          [t("Total versi", "Total versions"), data.releases.length],
          [t("Tiket terbuka", "Open tickets"), open.length],
        ]}
      />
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
                {q.subject}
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
