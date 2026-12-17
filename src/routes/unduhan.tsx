import { createFileRoute } from "@tanstack/react-router";
import { Download } from "lucide-react";

import { Page, PageHeader, Panel } from "@/components/site/page";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useRole } from "@/hooks/use-role";
import { useI18n } from "@/lib/i18n";
import { REPO_URL } from "@/lib/portal-data";
import { usePortal } from "@/lib/portal-store";

const description = "Unduh ykantor versi terbaru atau versi lama, lengkap dengan catatan perubahan tiap versi.";

export const Route = createFileRoute("/unduhan")({
  head: () => ({
    meta: [
      { title: "Unduhan — ykantor" },
      { name: "description", content: description },
      { property: "og:title", content: "Unduhan — ykantor" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Downloads,
});

function Downloads() {
  const { tr, date } = useI18n();
  const { releases, recordDownload } = usePortal();
  const { session, role } = useRole();
  const clientName = role === "client" ? session?.user.name || session?.user.email || "Client" : null;
  const track = (version: string) => {
    if (clientName) recordDownload(version, clientName);
  };

  return (
    <Page>
      <PageHeader
        eyebrow={tr({ id: "Unduhan", en: "Downloads" })}
        title={tr({ id: "Unduh ykantor", en: "Download ykantor" })}
        intro={tr({
          id: "Setiap versi berupa berkas ZIP. Ekstrak, lalu ikuti langkah pasang di halaman Panduan.",
          en: "Every version is a ZIP file. Extract it, then follow the install steps on the Guide page.",
        })}
      />

      <Panel className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-lg font-semibold">{tr({ id: "Kode terbaru", en: "Latest code" })}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {tr({
              id: "Berisi fitur yang belum dirilis, termasuk edit video MP4.",
              en: "Includes features not released yet, such as MP4 video editing.",
            })}
          </p>
        </div>
        <Button variant="outline" asChild>
          <a href={`${REPO_URL}/archive/refs/heads/main.zip`} onClick={() => track("main")}>
            <Download />
            {tr({ id: "Unduh ZIP terbaru", en: "Download latest ZIP" })}
          </a>
        </Button>
      </Panel>

      <div className="space-y-4">
        {releases.map((release) => (
          <Panel key={release.version}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-xl font-bold">{release.version}</h2>
                {release.latest ? <Badge>{tr({ id: "Terbaru", en: "Latest" })}</Badge> : null}
                <span className="text-sm text-muted-foreground">{date(release.date)}</span>
              </div>
              <Button variant={release.latest ? "default" : "secondary"} asChild>
                <a href={release.url} onClick={() => track(release.version)}>
                  <Download />
                  {tr({ id: "Unduh", en: "Download" })} {release.version}
                </a>
              </Button>
            </div>
            <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
              {release.notes.map((note) => (
                <li key={note.en}>{tr(note)}</li>
              ))}
            </ul>
          </Panel>
        ))}
      </div>
    </Page>
  );
}
