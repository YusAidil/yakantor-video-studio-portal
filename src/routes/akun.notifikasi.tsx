import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, Panel } from "@/components/site/page";
import { Button } from "@/components/ui/button";
import { useAccount } from "@/lib/portal-store";
import { published, phases } from "@/lib/portal-data";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/akun/notifikasi")({ component: Notifications });
function Notifications() {
  const { data, user, save } = useAccount();
  const { t, tr, date } = useI18n();
  const items = [
    ...data.ideas.flatMap((idea) =>
      idea.update && (idea.author === user.id || idea.voters.includes(user.id))
        ? [
            {
              id: idea.update.id,
              date: idea.update.date,
              title: tr(idea.title),
              body: [tr(phases[idea.status]), idea.update.note].filter(Boolean).join(" · "),
              to: "/akun/fitur" as const,
            },
          ]
        : [],
    ),
    ...data.tickets
      .filter((q) => q.client === user.id)
      .flatMap((q) =>
        q.messages
          .filter((m) => m.admin)
          .map((m) => ({
            id: m.id,
            title: `${t("Balasan", "Reply")} · ${q.subject}`,
            date: m.date,
            body: m.body,
            to: q.bug ? ("/akun/bug" as const) : ("/akun/bantuan" as const),
          })),
      ),
    ...published(data.announcements).map((a) => ({
      id: a.id,
      title: tr(a.title),
      date: a.date,
      body: tr(a.body),
      to: null,
    })),
    ...published(data.releases).map((r) => ({
      id: r.id,
      title: `${t("Rilis", "Release")} ${r.version}`,
      date: r.date,
      body: tr(r.body),
      to: "/akun/unduhan" as const,
    })),
  ].sort((a, b) => b.date.localeCompare(a.date));
  const unread = items.filter((item) => !user.read.includes(item.id));
  function read(ids: string[]) {
    save({
      users: data.users.map((row) =>
        row.id === user.id ? { ...user, read: [...user.read, ...ids] } : row,
      ),
    });
  }
  return (
    <>
      <PageHeader eyebrow="Client" title={t("Notifikasi", "Notifications")} />
      <div className="row mb-5">
        <p>
          {unread.length} {t("belum dibaca", "unread")}
        </p>
        <Button
          variant="outline"
          disabled={!unread.length}
          onClick={() => read(unread.map((i) => i.id))}
        >
          {t("Tandai semua dibaca", "Mark all as read")}
        </Button>
      </div>
      <Panel>
        {!items.length && (
          <p className="empty">{t("Belum ada notifikasi.", "No notifications yet.")}</p>
        )}
        <ul className="divide-y">
          {items.map((item) => (
            <li key={item.id} className="py-4">
              <div className="row">
                <strong>{item.title}</strong>
                <time className="muted">{date(item.date)}</time>
              </div>
              <p className="muted my-2 whitespace-pre-wrap">{item.body}</p>
              <div className="actions">
                {item.to && (
                  <Link className="mr-3 text-sm text-primary" to={item.to}>
                    {t("Buka", "Open")} →
                  </Link>
                )}
                {!user.read.includes(item.id) && (
                  <Button variant="secondary" onClick={() => read([item.id])}>
                    {t("Tandai sudah dibaca", "Mark as read")}
                  </Button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Panel>
    </>
  );
}
