import { createFileRoute } from "@tanstack/react-router";

import { Page, PageHeader, Panel } from "@/components/site/page";
import { RoleGate } from "@/components/site/role-gate";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAuthActions } from "@/hooks/use-auth-actions";
import { useRole } from "@/hooks/use-role";
import { useI18n } from "@/lib/i18n";
import { usePortal } from "@/lib/portal-store";

export const Route = createFileRoute("/akun")({
  head: () => ({
    meta: [
      { title: "Akun saya — ykantor" },
      { name: "description", content: "Versi ykantor yang Anda unduh dan riwayat unduhan Anda." },
      { property: "og:title", content: "Akun saya — ykantor" },
      { property: "og:description", content: "Versi ykantor yang Anda unduh dan riwayat unduhan Anda." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => (
    <RoleGate area="client">
      <Account />
    </RoleGate>
  ),
});

function Account() {
  const { tr, date } = useI18n();
  const { session } = useRole();
  const auth = useAuthActions();
  const { downloads, releases } = usePortal();
  const mine = downloads.filter((d) => d.mine);
  const last = mine[0];
  const latest = releases[0];
  const upToDate = !!last && !!latest && last.version === latest.version;

  return (
    <Page>
      <PageHeader
        eyebrow={tr({ id: "Client", en: "Client" })}
        title={tr({ id: "Akun saya", en: "My account" })}
        intro={tr({ id: "Riwayat di bawah ini masih data contoh.", en: "The history below is still sample data." })}
      />

      <div className="grid gap-5 lg:grid-cols-3">
        <Panel>
          <h2 className="text-sm font-medium text-muted-foreground">{tr({ id: "Profil", en: "Profile" })}</h2>
          <p className="mt-3 truncate text-xl font-semibold">{session?.user.name || tr({ id: "Client", en: "Client" })}</p>
          <p className="truncate text-sm text-muted-foreground">{session?.user.email}</p>
          <Button variant="outline" size="sm" className="mt-5" onClick={auth.openAccount}>
            {tr({ id: "Kelola akun", en: "Manage account" })}
          </Button>
        </Panel>

        <Panel>
          <h2 className="text-sm font-medium text-muted-foreground">{tr({ id: "Versi terakhir diunduh", en: "Last version downloaded" })}</h2>
          <p className="mt-3 font-display text-3xl font-bold">{last?.version ?? "—"}</p>
          <div className="mt-3">
            {upToDate ? (
              <Badge>{tr({ id: "Sudah terbaru", en: "Up to date" })}</Badge>
            ) : (
              <Badge variant="secondary">
                {tr({ id: "Versi baru tersedia:", en: "New version available:" })} {latest?.version}
              </Badge>
            )}
          </div>
        </Panel>

        <Panel>
          <h2 className="text-sm font-medium text-muted-foreground">{tr({ id: "Jumlah unduhan", en: "Total downloads" })}</h2>
          <p className="mt-3 font-display text-3xl font-bold">{mine.length}</p>
        </Panel>
      </div>

      <Panel className="mt-5">
        <h2 className="text-lg font-semibold">{tr({ id: "Riwayat unduhan", en: "Download history" })}</h2>
        <Table className="mt-3">
          <TableHeader>
            <TableRow>
              <TableHead>{tr({ id: "Versi", en: "Version" })}</TableHead>
              <TableHead>{tr({ id: "Tanggal", en: "Date" })}</TableHead>
              <TableHead>{tr({ id: "Sistem", en: "System" })}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mine.map((d) => (
              <TableRow key={d.id}>
                <TableCell className="font-medium">{d.version}</TableCell>
                <TableCell>{date(d.date)}</TableCell>
                <TableCell>{d.system}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Panel>
    </Page>
  );
}
