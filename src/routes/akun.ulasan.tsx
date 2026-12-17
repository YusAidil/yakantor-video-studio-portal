import { createFileRoute } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Confirm } from "@/components/site/modal";
import { PageHeader, Panel } from "@/components/site/page";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useAccount } from "@/lib/portal-store";
import { useI18n } from "@/lib/i18n";
import { today, type Review } from "@/lib/portal-data";

export const Route = createFileRoute("/akun/ulasan")({ component: ReviewForm });
function ReviewForm() {
  const { data, user, save } = useAccount();
  const { t } = useI18n();
  const [stars, setStars] = useState(user.review?.stars ?? 0);
  const [message, setMessage] = useState(user.review?.message ?? "");
  function update(review?: Review) {
    save({ users: data.users.map((row) => (row.id === user.id ? { ...row, review } : row)) });
  }
  function submit(e: FormEvent) {
    e.preventDefault();
    if (!stars || !message.trim())
      return void toast.error(
        t("Pilih bintang dan isi ulasan.", "Select a rating and write a review."),
      );
    update({ stars, message: message.trim(), published: false, date: today() });
    toast.success(t("Ulasan dikirim ke admin.", "Review sent to admin."));
  }
  return (
    <>
      <PageHeader
        eyebrow="Client"
        title={t("Ulasan saya", "My review")}
        intro={t(
          "Bagikan pengalaman atau saran. Nama dan ulasan dapat ditampilkan di beranda setelah disetujui admin. Jangan gunakan data pribadi.",
          "Share feedback. Your name and review may appear on the homepage after moderation. Avoid personal information.",
        )}
      />
      <Panel className="max-w-xl">
        <form className="stack" onSubmit={submit}>
          {user.review && (
            <p className="stamp justify-self-start">
              {user.review.published
                ? t("Tampil di beranda", "On homepage")
                : t("Belum dipublikasikan", "Not published")}
            </p>
          )}
          <div className="actions gap-1" role="group" aria-label="Rating">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                type="button"
                key={n}
                aria-label={`${n}/5`}
                aria-pressed={n === stars}
                className="p-2 text-primary"
                onClick={() => setStars(n)}
              >
                <Star size={26} fill={stars >= n ? "currentColor" : "none"} />
              </button>
            ))}
          </div>
          <label className="field">
            {t("Ulasan dan saran", "Review and feedback")}
            <Textarea
              rows={6}
              maxLength={600}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </label>
          <div className="row">
            <Button>
              {user.review
                ? t("Perbarui ulasan", "Update review")
                : t("Kirim ulasan", "Submit review")}
            </Button>
            {user.review && (
              <Confirm
                label={t("Hapus", "Delete")}
                detail={t(
                  "Ulasan akan dihapus dari portal.",
                  "Your review will be removed from the portal.",
                )}
                action={() => {
                  update();
                  setMessage("");
                  setStars(0);
                }}
              />
            )}
          </div>
        </form>
      </Panel>
    </>
  );
}
