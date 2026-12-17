import { useState, type FormEvent } from "react";
import { Plus, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { categories, statuses, today, saveItem, type Ticket } from "@/lib/portal-data";
import { useAccount } from "@/lib/portal-store";
import { useI18n } from "@/lib/i18n";
import { Modal } from "./modal";
import { PageHeader, Panel } from "./page";

export function Tickets() {
  const { data, user, save } = useAccount();
  const { tr, t, date } = useI18n();
  const admin = user.role === "admin";
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState("");
  const visible = data.tickets.filter((row) => admin || row.client === user.id);
  const ticket = visible.find((row) => row.id === selected);
  const rows = visible.filter((row) => filter === "all" || row.status === filter);
  const close = () => setSelected("");
  const update = (value: Ticket) => save({ tickets: saveItem(data.tickets, value) });
  const name = (row: Ticket) => data.users.find((u) => u.id === row.client)?.name ?? "Client";
  function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const subject = String(form.get("subject") ?? "").trim();
    const body = String(form.get("body") ?? "").trim();
    if (!body || (!ticket && !subject))
      return void toast.error(t("Lengkapi formulir.", "Complete the form."));
    const message = { id: crypto.randomUUID(), admin, body, date: today() };
    if (ticket) {
      update({
        ...ticket,
        status: admin ? "progress" : "waiting",
        messages: [...ticket.messages, message],
      });
      e.currentTarget.reset();
    } else if (!admin) {
      const category = String(form.get("category")) as Ticket["category"];
      update({
        id: crypto.randomUUID(),
        client: user.id,
        subject,
        category,
        status: "waiting",
        messages: [message],
      });
      close();
    }
    setFilter("all");
    toast.success(t("Pesan terkirim.", "Message sent."));
  }
  const statusOptions = Object.entries(statuses).map(([key, label]) => (
    <option key={key} value={key}>
      {tr(label)}
    </option>
  ));
  return (
    <>
      <PageHeader
        eyebrow={user.role}
        title={admin ? t("Tiket bantuan", "Support tickets") : t("Pusat bantuan", "Help center")}
      />
      <div className="row mb-5">
        <select
          aria-label={t("Filter status", "Filter status")}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">{t("Semua status", "All statuses")}</option>
          {statusOptions}
        </select>
        {!admin && (
          <Button onClick={() => setSelected("new")}>
            <Plus />
            {t("Buat tiket", "New ticket")}
          </Button>
        )}
      </div>
      <Panel>
        {!rows.length && <p className="empty">{t("Tidak ada tiket.", "No tickets.")}</p>}
        <ul className="divide-y">
          {rows.map((row) => (
            <li key={row.id}>
              <button
                className="row group w-full py-4 text-left"
                onClick={() => setSelected(row.id)}
              >
                <span className="min-w-0">
                  <strong className="group-hover:text-primary">{row.subject}</strong>
                  <span className="muted mt-1 block">
                    {admin && `${name(row)} · `}
                    {tr(categories[row.category])} · {date(row.messages[0]!.date)}
                  </span>
                </span>
                <span className="stamp">{tr(statuses[row.status])}</span>
              </button>
            </li>
          ))}
        </ul>
      </Panel>
      {(ticket || selected === "new") && (
        <Modal title={ticket?.subject ?? t("Buat tiket", "New ticket")} close={close}>
          {ticket && (
            <>
              <div className="row">
                <p className="muted">
                  {name(ticket)} · {tr(categories[ticket.category])}
                </p>
                {admin ? (
                  <label className="field">
                    Status
                    <select
                      value={ticket.status}
                      onChange={(e) => {
                        update({ ...ticket, status: e.target.value as Ticket["status"] });
                        toast.success(t("Status diperbarui.", "Status updated."));
                      }}
                    >
                      {statusOptions}
                    </select>
                  </label>
                ) : (
                  <span className="stamp">{tr(statuses[ticket.status])}</span>
                )}
              </div>
              <ol className="stack">
                {ticket.messages.map((m) => (
                  <li
                    key={m.id}
                    className={`rounded-xl p-4 ${m.admin ? "bg-violet/10" : "bg-white/5"}`}
                  >
                    <p className="muted mb-2">
                      {m.admin ? "Admin" : name(ticket)} · {date(m.date)}
                    </p>
                    <p className="whitespace-pre-wrap text-sm">{m.body}</p>
                  </li>
                ))}
              </ol>
            </>
          )}
          {ticket?.status !== "done" && (
            <form className="stack" onSubmit={send}>
              {!ticket && (
                <>
                  <label className="field">
                    {t("Kategori", "Category")}
                    <select name="category">
                      {Object.entries(categories).map(([key, label]) => (
                        <option key={key} value={key}>
                          {tr(label)}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="field">
                    {t("Judul", "Subject")}
                    <Input name="subject" maxLength={120} required />
                  </label>
                </>
              )}
              <label className="field">
                {ticket ? t("Balasan", "Reply") : t("Deskripsi", "Description")}
                <Textarea required rows={4} maxLength={2000} name="body" />
              </label>
              <Button>
                <Send />
                {t("Kirim", "Send")}
              </Button>
            </form>
          )}
        </Modal>
      )}
    </>
  );
}
