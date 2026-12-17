import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { AccountForm } from "@/components/site/account";
import { Confirm, Modal } from "@/components/site/modal";
import { PageHeader, Panel } from "@/components/site/page";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/lib/i18n";
import { useAccount } from "@/lib/portal-store";
import type { User } from "@/lib/portal-data";

export const Route = createFileRoute("/admin/client")({ component: Clients });
function Clients() {
  const { data, save } = useAccount();
  const { t, date } = useI18n();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<{ account?: User; detail?: boolean } | null>(null);
  const clients = data.users.filter(
    (u) =>
      u.role === "client" &&
      (status === "all" || u.active === (status === "on")) &&
      `${u.name} ${u.email}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const pages = Math.max(1, Math.ceil(clients.length / 6));
  const current = Math.min(page, pages);
  const client = selected?.account;
  const close = () => setSelected(null);
  function remove(id: string) {
    save({
      users: data.users.filter((u) => u.id !== id),
      tickets: data.tickets.filter((o) => o.client !== id),
      downloads: data.downloads.filter((o) => o.client !== id),
      ideas: data.ideas
        .filter((idea) => idea.author !== id)
        .map((idea) => ({ ...idea, voters: idea.voters.filter((voter) => voter !== id) })),
    });
    toast.success(t("Client dihapus.", "Client deleted."));
  }
  return (
    <>
      <PageHeader eyebrow="Administrator" title={t("Manajemen client", "Manage clients")} />
      <div className="row mb-5">
        <Input
          className="h-10 w-full max-w-sm"
          placeholder={t("Cari nama atau email", "Search name or email")}
          aria-label={t("Cari client", "Search clients")}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(1);
          }}
        />
        <select
          aria-label="Status"
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
        >
          <option value="all">{t("Semua status", "All statuses")}</option>
          <option value="on">{t("Aktif", "Active")}</option>
          <option value="off">{t("Nonaktif", "Disabled")}</option>
        </select>
        <Button onClick={() => setSelected({})}>
          <Plus />
          {t("Tambah client", "Add client")}
        </Button>
      </div>
      <Panel className="p-3 sm:p-4">
        <table className="block w-full text-left text-sm xl:table">
          <thead className="hidden text-muted-foreground xl:table-header-group">
            <tr>
              <th>Client</th>
              <th>Status</th>
              <th>{t("Tindakan", "Actions")}</th>
            </tr>
          </thead>
          <tbody className="block divide-y xl:table-row-group">
            {clients.slice((current - 1) * 6, current * 6).map((u) => (
              <tr className="grid gap-2 py-4 xl:table-row" key={u.id}>
                <td className="min-w-0 xl:max-w-52 xl:py-4">
                  <strong>{u.name}</strong>
                  <p className="muted">{u.email}</p>
                </td>
                <td className={u.active ? "text-[var(--chart-1)]" : "text-muted-foreground"}>
                  {u.active ? t("Aktif", "Active") : t("Nonaktif", "Disabled")}
                </td>
                <td>
                  <div className="actions gap-1">
                    <Button
                      variant="outline"
                      onClick={() => setSelected({ account: u, detail: true })}
                    >
                      {t("Detail", "Details")}
                    </Button>
                    <Button variant="ghost" onClick={() => setSelected({ account: u })}>
                      Edit
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() => {
                        save({
                          users: data.users.map((row) =>
                            row.id === u.id ? { ...row, active: !row.active } : row,
                          ),
                        });
                        toast.success(t("Status diperbarui.", "Status updated."));
                      }}
                    >
                      {u.active ? t("Nonaktifkan", "Disable") : t("Aktifkan", "Enable")}
                    </Button>
                    <Confirm
                      label={t("Hapus", "Delete")}
                      detail={t(
                        `Hapus ${u.name} beserta unduhan, tiket, usulan, dan suaranya?`,
                        `Delete ${u.name}, their downloads, tickets, suggestions and votes?`,
                      )}
                      action={() => remove(u.id)}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!clients.length && (
          <p className="empty">{t("Client tidak ditemukan.", "No clients found.")}</p>
        )}
        <div className="row mt-4 border-t pt-4">
          <span className="muted">
            {clients.length} client · {current}/{pages}
          </span>
          <div className="actions">
            <Button variant="outline" disabled={current <= 1} onClick={() => setPage(current - 1)}>
              {t("Sebelumnya", "Previous")}
            </Button>
            <Button
              variant="outline"
              disabled={current >= pages}
              onClick={() => setPage(current + 1)}
            >
              {t("Berikutnya", "Next")}
            </Button>
          </div>
        </div>
      </Panel>
      {selected && (
        <Modal
          title={
            selected.detail
              ? t("Detail client", "Client details")
              : client
                ? "Edit client"
                : t("Tambah client", "Add client")
          }
          close={close}
        >
          {selected.detail && client ? (
            <div className="stack">
              <strong>{client.name}</strong>
              <p>{client.email}</p>
              <p>
                {t("Bergabung", "Joined")}: {date(client.joined)}
              </p>
              <p>
                {t("Unduhan", "Downloads")}:{" "}
                {data.downloads.filter((d) => d.client === client.id).length} ·{" "}
                {t("Tiket", "Tickets")}: {data.tickets.filter((d) => d.client === client.id).length}
              </p>
              <Button onClick={() => setSelected({ account: client })}>Edit</Button>
            </div>
          ) : (
            <AccountForm
              account={client}
              onDone={() => {
                close();
                setPage(1);
                setQuery("");
                setStatus("all");
              }}
            />
          )}
        </Modal>
      )}
    </>
  );
}
