import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { PageHeader, Panel } from "@/components/site/page";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useI18n } from "@/lib/i18n";
import { usePortal } from "@/lib/portal-store";

export const Route = createFileRoute("/admin/client")({
  component: Clients,
});

function Clients() {
  const { tr, date } = useI18n();
  const { clients, toggleClient } = usePortal();
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const shown = clients.filter((c) => !needle || `${c.name} ${c.email}`.toLowerCase().includes(needle));

  return (
    <>
      <PageHeader
        eyebrow="Admin"
        title={tr({ id: "Kelola client", en: "Manage clients" })}
        intro={tr({ id: "Daftar client contoh beserta statusnya.", en: "Sample clients and their status." })}
      />
      <Panel>
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={tr({ id: "Cari nama atau email", en: "Search name or email" })}
          aria-label={tr({ id: "Cari client", en: "Search clients" })}
          className="max-w-sm"
        />
        <Table className="mt-4">
          <TableHeader>
            <TableRow>
              <TableHead>{tr({ id: "Nama", en: "Name" })}</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>{tr({ id: "Bergabung", en: "Joined" })}</TableHead>
              <TableHead>{tr({ id: "Versi", en: "Version" })}</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">{tr({ id: "Tindakan", en: "Action" })}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {shown.map((c) => (
              <TableRow key={c.id}>
                <TableCell className="font-medium">{c.name}</TableCell>
                <TableCell className="text-muted-foreground">{c.email}</TableCell>
                <TableCell>{date(c.joined)}</TableCell>
                <TableCell>{c.version}</TableCell>
                <TableCell>
                  {c.active ? (
                    <Badge>{tr({ id: "Aktif", en: "Active" })}</Badge>
                  ) : (
                    <Badge variant="secondary">{tr({ id: "Nonaktif", en: "Inactive" })}</Badge>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="outline" size="sm" onClick={() => toggleClient(c.id)}>
                    {c.active ? tr({ id: "Nonaktifkan", en: "Deactivate" }) : tr({ id: "Aktifkan", en: "Activate" })}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {shown.length === 0 ? (
          <p className="mt-4 text-sm text-muted-foreground">{tr({ id: "Tidak ada client yang cocok.", en: "No matching clients." })}</p>
        ) : null}
      </Panel>
    </>
  );
}
