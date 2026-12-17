import { useAccount } from "@/lib/portal-store";
import { useI18n } from "@/lib/i18n";
import { Panel } from "./page";

export function Stats({ items }: { items: [string, number | string][] }) {
  return (
    <dl className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fit,minmax(135px,1fr))]">
      {items.map(([label, value]) => (
        <div key={label} className="rounded-2xl border bg-card p-4">
          <dt className="muted">{label}</dt>
          <dd className="mt-2 font-display text-3xl font-bold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
export function Activity() {
  const { data, user } = useAccount();
  const { date, t } = useI18n();
  const admin = user.role === "admin";
  const list = [
    ...data.downloads.map((d) => ({ ...d, label: `${t("Unduhan", "Download")} · ${d.version}` })),
    ...data.tickets.map((q) => ({
      client: q.client,
      id: q.id,
      date: q.messages.at(-1)!.date,
      label: `${t("Tiket", "Ticket")} · ${q.subject}`,
    })),
    ...data.users.map((u) => ({
      client: u.id,
      id: u.id,
      date: u.joined,
      label: t("Bergabung", "Joined"),
    })),
  ]
    .filter((row) => admin || row.client === user.id)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 6);
  return (
    <Panel>
      <h2 className="section-title">{t("Aktivitas terakhir", "Recent activity")}</h2>
      <ul className="mt-3 divide-y">
        {list.map((row) => (
          <li key={row.id} className="row py-3 text-sm">
            <div className="min-w-0">
              {admin && (
                <p className="muted">{data.users.find((u) => u.id === row.client)?.name}</p>
              )}
              {row.label}
            </div>
            <time className="muted">{date(row.date)}</time>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
