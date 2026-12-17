import { createFileRoute, Link } from "@tanstack/react-router";
import { Download, MessagesSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Stats, Activity } from "@/components/site/activity";
import { PageHeader, Panel } from "@/components/site/page";
import { useAccount } from "@/lib/portal-store";
import { published } from "@/lib/portal-data";
import { useI18n } from "@/lib/i18n";
import { lessons } from "@/lib/academy";

export const Route = createFileRoute("/akun/")({ component: Dashboard });
function Dashboard() {
  const { user, data } = useAccount();
  const { t, tr, date } = useI18n();
  const latest = published(data.releases)[0];
  const news = published(data.announcements);
  const tickets = data.tickets.filter((q) => q.client === user.id);
  const downloads = data.downloads.filter((d) => d.client === user.id);
  return (
    <>
      <PageHeader eyebrow="Dashboard" title={`${t("Halo", "Hi")}, ${user.name}`} />
      <Stats
        items={[
          [t("Versi terbaru", "Latest version"), latest?.version ?? "—"],
          [t("Unduhan", "Downloads"), downloads.length],
          [t("Total tiket", "Total tickets"), tickets.length],
          [t("Belum selesai", "Open tickets"), tickets.filter((q) => q.status !== "done").length],
        ]}
      />
      <div className="mb-6 rounded-2xl border border-primary/30 bg-primary/5 p-5">
        <h2 className="section-title">
          {latest ? `YKANTOR ${latest.version}` : t("Belum ada rilis", "No releases yet")}
        </h2>
        {latest && (
          <p className="muted my-3">
            {date(latest.date)} · {tr(latest.body)}
          </p>
        )}
        <div className="actions mt-4">
          <Button asChild>
            <Link to="/akun/unduhan">
              <Download />
              {t("Unduhan saya", "My downloads")}
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/akun/bantuan">
              <MessagesSquare />
              {t("Pusat bantuan", "Help center")}
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/akun/bug">{t("Laporkan bug", "Report a bug")}</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/akun/fitur">{t("Voting fitur", "Feature voting")}</Link>
          </Button>
        </div>
      </div>
      <div className="row mb-6 rounded-xl border p-4">
        <Link to="/academy" className="font-semibold hover:text-primary">
          Academy · {lessons.filter((l) => user.lessons?.includes(l.id)).length}/{lessons.length}{" "}
          {t("kelas selesai", "lessons complete")} →
        </Link>
        <Link to="/akun/ulasan" className="text-primary">
          {t("Ulasan saya", "My review")} →
        </Link>
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        <Panel>
          <h2 className="section-title">{t("Pengumuman", "Announcements")}</h2>
          {!news.length && (
            <p className="muted">{t("Belum ada pengumuman.", "No announcements yet.")}</p>
          )}
          {news.slice(0, 3).map((a) => (
            <div key={a.id} className="my-4">
              <h3 className="font-semibold">{tr(a.title)}</h3>
              <p className="muted">{tr(a.body)}</p>
            </div>
          ))}
          <Link to="/akun/notifikasi" className="text-sm text-primary">
            {t("Semua notifikasi", "All notifications")} →
          </Link>
        </Panel>
        <Activity />
      </div>
    </>
  );
}
