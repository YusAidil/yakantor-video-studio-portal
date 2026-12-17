import { Download, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { published, REPO_URL, today, type Release } from "@/lib/portal-data";
import { usePortal } from "@/lib/portal-store";
import { PageHeader, Panel } from "./page";

export function Downloads({ personal = false }: { personal?: boolean }) {
  const { data, user, save, ready } = usePortal();
  const { t, tr, date } = useI18n();
  const versions = published(data.releases);
  const history = data.downloads.filter((d) => d.client === user?.id);
  function track(r: Release) {
    if (user?.role === "client")
      save({
        downloads: [
          { id: crypto.randomUUID(), client: user.id, version: r.version, date: today() },
          ...data.downloads,
        ],
      });
    if (!r.url)
      toast.success(
        t(
          `Simulasi ${r.version} selesai. Tidak ada file yang diunduh.`,
          `Simulated ${r.version}. No file downloaded.`,
        ),
      );
  }
  return (
    <>
      <PageHeader
        eyebrow={personal ? "Client" : "YKANTOR Video Studio"}
        title={personal ? t("Unduhan saya", "My downloads") : t("Unduhan", "Downloads")}
        intro={t(
          "Windows, macOS, Linux · Node.js 22 atau 24 LTS · Ruang kosong 3 GB · Internet untuk instalasi awal.",
          "Windows, macOS, Linux · Node.js 22 or 24 LTS · 3 GB free disk space · Internet for initial installation.",
        )}
      />
      <div className="row mb-6">
        <p className="muted max-w-lg">
          {t(
            "Versi contoh tanpa installer menggunakan simulasi. Masuk sebagai client untuk mencatat unduhan.",
            "Sample releases without installers use simulation. Sign in as a client to record downloads.",
          )}
        </p>
        <Button asChild variant="outline">
          <a href={REPO_URL} target="_blank" rel="noreferrer">
            {t("GitHub resmi", "Official GitHub")}
            <ExternalLink />
          </a>
        </Button>
      </div>
      <div className="stack">
        {versions.map((r, i) => (
          <div key={r.id}>
            {i === 1 && (
              <h2 className="section-title my-4">{t("Riwayat versi", "Version history")}</h2>
            )}
            <Panel className={i === 0 ? "border-primary/50" : ""}>
              <div className="row">
                <div className="actions gap-3">
                  <h3 className="text-2xl font-bold">{r.version}</h3>
                  {!i && <span className="stamp">{t("Terbaru", "Latest")}</span>}
                  <span className="muted">{date(r.date)}</span>
                </div>
                {r.url ? (
                  <Button asChild>
                    <a href={r.url} rel="noreferrer" target="_blank" onClick={() => track(r)}>
                      <Download />
                      {t("Unduh", "Download")}
                    </a>
                  </Button>
                ) : (
                  <Button
                    disabled={!ready}
                    variant={i === 0 ? "default" : "outline"}
                    onClick={() => track(r)}
                  >
                    <Download />
                    {t("Simulasi unduhan", "Simulate download")}
                  </Button>
                )}
              </div>
              <p className="mt-4 whitespace-pre-wrap text-muted-foreground">{tr(r.body)}</p>
            </Panel>
          </div>
        ))}
        {!versions.length && (
          <p className="empty">{t("Belum ada rilis terbit.", "No published releases.")}</p>
        )}
        {personal && (
          <Panel>
            <h2 className="section-title">
              {t("Riwayat unduhan", "Download history")} · {history.length}
            </h2>
            {!history.length && (
              <p className="muted mt-3">{t("Belum ada unduhan.", "No downloads yet.")}</p>
            )}
            <ul className="mt-3 divide-y">
              {history.map((d) => (
                <li className="row py-3" key={d.id}>
                  <span>{d.version}</span>
                  <span className="muted">{date(d.date)}</span>
                </li>
              ))}
            </ul>
          </Panel>
        )}
      </div>
    </>
  );
}
