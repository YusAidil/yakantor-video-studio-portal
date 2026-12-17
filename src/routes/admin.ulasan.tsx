import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { PageHeader, Panel } from "@/components/site/page";
import { Button } from "@/components/ui/button";
import { useAccount } from "@/lib/portal-store";
import { useI18n } from "@/lib/i18n";
import { reviews } from "@/lib/portal-data";

export const Route = createFileRoute("/admin/ulasan")({ component: Reviews });
function Reviews() {
  const { data, save } = useAccount();
  const { t, date } = useI18n();
  const [filter, setFilter] = useState("all");
  const rows = reviews(data.users).filter(
    (r) => filter === "all" || r.published === (filter === "live"),
  );
  function toggle(id: string) {
    save({
      users: data.users.map((row) =>
        row.id === id && row.review
          ? { ...row, review: { ...row.review, published: !row.review.published } }
          : row,
      ),
    });
    toast.success(t("Status ulasan diperbarui.", "Review status updated."));
  }
  return (
    <>
      <PageHeader
        eyebrow="Administrator"
        title={t("Ulasan dan saran", "Reviews and feedback")}
        intro={t(
          "Beranda menampilkan empat ulasan terbit terbaru. Ulasan yang diedit perlu disetujui kembali.",
          "The homepage features the four latest published reviews. Edited reviews require a new approval.",
        )}
      />
      <select
        className="mb-5"
        aria-label="Status"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="all">{t("Semua ulasan", "All reviews")}</option>
        <option value="pending">{t("Belum dipublikasikan", "Not published")}</option>
        <option value="live">{t("Terbit", "Published")}</option>
      </select>
      <div className="stack">
        {rows.map((r) => (
          <Panel key={r.id}>
            <div className="row">
              <h2 className="font-semibold">
                {r.name} · <span className="text-primary">{r.stars}/5</span>
              </h2>
              <span className="muted">{date(r.date)}</span>
            </div>
            <p className="my-4 whitespace-pre-wrap">{r.message}</p>
            <Button variant={r.published ? "secondary" : "default"} onClick={() => toggle(r.id)}>
              {r.published ? t("Sembunyikan", "Hide") : t("Terbitkan", "Publish")}
            </Button>
          </Panel>
        ))}
        {!rows.length && <p className="empty">{t("Belum ada ulasan.", "No reviews yet.")}</p>}
      </div>
    </>
  );
}
