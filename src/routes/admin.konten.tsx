import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Confirm, Modal } from "@/components/site/modal";
import { PageHeader, Panel } from "@/components/site/page";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useAccount } from "@/lib/portal-store";
import { useI18n } from "@/lib/i18n";
import { saveItem, type PortalData } from "@/lib/portal-data";

export const Route = createFileRoute("/admin/konten")({ component: Content });
type FAQ = PortalData["home"]["faq"][number];
function Content() {
  const {
    data: { home },
    save,
  } = useAccount();
  const { t, tr } = useI18n();
  const [editing, setEditing] = useState<FAQ | "new" | null>(null);
  const item = editing === "new" ? null : editing;
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const field = (name: string) => String(form.get(name) ?? "").trim();
    const pair = (key: string) => ({ id: field(key + "-id"), en: field(key + "-en") });
    if (Array.from(form.values()).some((value) => !String(value).trim()))
      return void toast.error(t("Lengkapi kedua bahasa.", "Complete both languages."));
    if (editing) {
      const faq = saveItem(home.faq, {
        id: item?.id ?? crypto.randomUUID(),
        question: pair("question"),
        answer: pair("answer"),
      });
      save({ home: { ...home, faq } });
      setEditing(null);
    } else
      save({
        home: { ...home, title: pair("title"), accent: pair("accent"), intro: pair("intro") },
      });
    toast.success(t("Beranda diperbarui di browser ini.", "Homepage updated in this browser."));
  }
  const languages = ["id", "en"] as const;
  return (
    <>
      <PageHeader
        eyebrow="Administrator"
        title={t("Konten situs", "Site content")}
        intro={t(
          "Perubahan langsung tampil di beranda lokal dalam bahasa yang dipilih.",
          "Changes appear on the local homepage for the selected language.",
        )}
      />
      <Panel>
        <div className="row mb-5">
          <h2 className="section-title">{t("Teks beranda", "Homepage copy")}</h2>
          <Link className="text-primary" to="/">
            {t("Lihat beranda", "View homepage")} →
          </Link>
        </div>
        <form onSubmit={submit} className="stack">
          <div className="grid gap-6 md:grid-cols-2">
            {languages.map((code) => (
              <fieldset className="stack" key={code}>
                <legend className="mb-4 font-semibold">
                  {code === "id" ? "Indonesia" : "English"}
                </legend>
                <label className="field">
                  {t("Judul", "Title")}
                  <Input
                    required
                    name={`title-${code}`}
                    maxLength={45}
                    defaultValue={home.title[code]}
                  />
                </label>
                <label className="field">
                  {t("Sorotan", "Highlight")}
                  <Input
                    required
                    name={`accent-${code}`}
                    maxLength={45}
                    defaultValue={home.accent[code]}
                  />
                </label>
                <label className="field">
                  {t("Deskripsi", "Description")}
                  <Textarea
                    rows={5}
                    required
                    name={`intro-${code}`}
                    maxLength={360}
                    defaultValue={home.intro[code]}
                  />
                </label>
              </fieldset>
            ))}
          </div>
          <Button className="justify-self-start">{t("Simpan beranda", "Save homepage")}</Button>
        </form>
      </Panel>
      <Panel className="mt-6">
        <div className="row mb-3">
          <h2 className="section-title">FAQ</h2>
          <Button variant="outline" onClick={() => setEditing("new")}>
            {t("Tambah FAQ", "Add FAQ")}
          </Button>
        </div>
        {!home.faq.length && (
          <p className="empty">{t("Belum ada pertanyaan.", "No questions yet.")}</p>
        )}
        {home.faq.map((q) => (
          <div key={q.id} className="row border-t py-3">
            <p>{tr(q.question)}</p>
            <div className="actions">
              <Button variant="secondary" onClick={() => setEditing(q)}>
                Edit
              </Button>
              <Confirm
                label={t("Hapus", "Delete")}
                detail={tr(q.question)}
                action={() =>
                  save({ home: { ...home, faq: home.faq.filter((entry) => entry.id !== q.id) } })
                }
              />
            </div>
          </div>
        ))}
      </Panel>
      {editing && (
        <Modal
          title={item ? "Edit FAQ" : t("Tambah FAQ", "Add FAQ")}
          close={() => setEditing(null)}
        >
          <form onSubmit={submit} className="stack">
            {languages.map((code) => (
              <fieldset className="stack" key={code}>
                <legend className="mb-2 font-semibold">
                  {code === "id" ? "Indonesia" : "English"}
                </legend>
                <label className="field">
                  {t("Pertanyaan", "Question")}
                  <Input
                    required
                    name={`question-${code}`}
                    maxLength={120}
                    defaultValue={item?.question[code]}
                  />
                </label>
                <label className="field">
                  {t("Jawaban", "Answer")}
                  <Textarea
                    required
                    name={`answer-${code}`}
                    maxLength={800}
                    defaultValue={item?.answer[code]}
                  />
                </label>
              </fieldset>
            ))}
            <Button>{t("Simpan", "Save")}</Button>
          </form>
        </Modal>
      )}
    </>
  );
}
