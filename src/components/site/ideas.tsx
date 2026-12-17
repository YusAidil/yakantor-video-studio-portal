import { useState, type FormEvent } from "react";
import { Check, ChevronUp, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useAccount } from "@/lib/portal-store";
import {
  canVote,
  phases,
  phaseSchema,
  saveItem,
  today,
  toggleVote,
  type Idea,
} from "@/lib/portal-data";
import { useI18n } from "@/lib/i18n";
import { Modal } from "./modal";
import { PageHeader, Panel } from "./page";

export function Ideas() {
  const { data, user, save } = useAccount();
  const { t, tr } = useI18n();
  const admin = user.role === "admin";
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState("");
  const accessible = data.ideas.filter(
    (row) =>
      admin || row.author === user.id || (row.status !== "pending" && row.status !== "rejected"),
  );
  const rows = accessible
    .filter(
      (row) =>
        filter === "all" || row.status === filter || (filter === "mine" && row.author === user.id),
    )
    .sort((a, b) => b.voters.length - a.voters.length);
  const item = accessible.find((row) => row.id === selected);
  const options = Object.entries(phases).map(([key, label]) => (
    <option key={key} value={key}>
      {tr(label)}
    </option>
  ));
  function store(idea: Idea) {
    save({ ideas: saveItem(data.ideas, idea) });
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const field = (key: string) => String(form.get(key) ?? "").trim();
    if (admin && item) {
      const status = phaseSchema.parse(field("status"));
      const note = field("note");
      if (status === "rejected" && !note)
        return void toast.error(t("Tuliskan alasan penolakan.", "Enter the reason for rejection."));
      store({ ...item, status, update: { id: crypto.randomUUID(), date: today(), note } });
      toast.success(t("Status diperbarui.", "Status updated."));
    } else if (!admin) {
      const title = field("title"),
        body = field("body");
      if (!title || !body)
        return void toast.error(t("Lengkapi usulan.", "Complete your suggestion."));
      if (accessible.some((row) => tr(row.title).toLowerCase() === title.toLowerCase()))
        return void toast.error(t("Usulan ini sudah ada.", "This suggestion already exists."));
      store({
        id: crypto.randomUUID(),
        author: user.id,
        title: { id: title, en: title },
        body: { id: body, en: body },
        status: "pending",
        voters: [],
      });
      toast.success(t("Dikirim untuk ditinjau admin.", "Submitted for review."));
    }
    setSelected("");
    setFilter(admin ? "all" : "mine");
  }
  return (
    <>
      <PageHeader
        eyebrow={user.role}
        title={admin ? t("Hasil voting", "Voting results") : t("Voting fitur", "Feature voting")}
        intro={
          admin
            ? t(
                "Urutan berdasarkan jumlah suara. Setujui usulan untuk membuka voting.",
                "Ranked by votes. Approve suggestions to open voting.",
              )
            : t(
                "Satu suara per fitur. Klik lagi untuk menarik suara. Usulan baru ditinjau admin sebelum dibuka.",
                "One vote per feature. Click again to withdraw. New ideas are reviewed before voting opens.",
              )
        }
      />
      <div className="row mb-5">
        <select
          aria-label={t("Filter usulan", "Filter suggestions")}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">{t("Semua usulan", "All suggestions")}</option>
          {!admin && <option value="mine">{t("Usulan saya", "My suggestions")}</option>}
          {options}
        </select>
        {admin ? (
          <p className="muted">
            {rows.length} {t("usulan", "suggestions")} ·{" "}
            {rows.reduce((sum, row) => sum + row.voters.length, 0)} {t("suara", "votes")}
          </p>
        ) : (
          <Button onClick={() => setSelected("new")}>
            <Plus />
            {t("Usulkan fitur", "Suggest feature")}
          </Button>
        )}
      </div>
      <div className="stack">
        {!rows.length && <p className="empty">{t("Belum ada usulan.", "No suggestions yet.")}</p>}
        {rows.map((row, index) => {
          const voted = row.voters.includes(user.id);
          return (
            <Panel key={row.id}>
              <div className="row">
                <span className="stamp">{tr(phases[row.status])}</span>
                <span className="muted">
                  #{index + 1} · {row.voters.length} {t("suara", "votes")}
                </span>
              </div>
              <h2 className="section-title mt-3">{tr(row.title)}</h2>
              <p className="muted my-2 whitespace-pre-wrap">{tr(row.body)}</p>
              {row.update?.note && (
                <p className="my-3 border-l-2 border-primary pl-3 text-sm">
                  Admin: {row.update.note}
                </p>
              )}
              {admin ? (
                <div className="row mt-4">
                  <span className="muted">{data.users.find((u) => u.id === row.author)?.name}</span>
                  <Button variant="outline" onClick={() => setSelected(row.id)}>
                    {t("Tinjau", "Review")}
                  </Button>
                </div>
              ) : (
                canVote(row.status) && (
                  <Button
                    aria-pressed={voted}
                    className="mt-2"
                    variant={voted ? "secondary" : "default"}
                    onClick={() => store(toggleVote(row, user))}
                  >
                    {voted ? <Check /> : <ChevronUp />}
                    {voted ? t("Tarik suara", "Withdraw vote") : t("Beri suara", "Vote")}
                  </Button>
                )
              )}
            </Panel>
          );
        })}
      </div>
      {(item || selected === "new") && (
        <Modal
          title={item ? tr(item.title) : t("Usulkan fitur", "Suggest feature")}
          close={() => setSelected("")}
        >
          <form className="stack" onSubmit={submit}>
            {item ? (
              <>
                <label className="field">
                  Status
                  <select name="status" defaultValue={item.status}>
                    {options}
                  </select>
                </label>
                <label className="field">
                  {t("Catatan untuk client", "Note to client")}
                  <Textarea name="note" maxLength={600} defaultValue={item.update?.note} />
                </label>
              </>
            ) : (
              <>
                <label className="field">
                  {t("Judul", "Title")}
                  <Input required name="title" maxLength={100} />
                </label>
                <label className="field">
                  {t("Masalah dan manfaat fitur", "Problem and benefits")}
                  <Textarea name="body" required maxLength={1000} />
                </label>
              </>
            )}
            <Button>{admin ? t("Simpan", "Save") : t("Kirim", "Submit")}</Button>
          </form>
        </Modal>
      )}
    </>
  );
}
