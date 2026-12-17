import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PageHeader, Panel } from "@/components/site/page";
import { Confirm, Modal } from "@/components/site/modal";
import { useI18n } from "@/lib/i18n";
import { lessons } from "@/lib/academy";
import { gallerySource, initialWorks, saveItem, type Work } from "@/lib/portal-data";
import { useAccount } from "@/lib/portal-store";

export const Route = createFileRoute("/admin/galeri")({ component: ManageGallery });
function ManageGallery() {
  const { t, tr } = useI18n();
  const { data, save } = useAccount();
  const [editing, setEditing] = useState<Work | "new" | null>(null);
  const item = editing === "new" ? null : editing;
  function store(value: Work) {
    save({ gallery: saveItem(data.gallery, value) });
    setEditing(null);
    toast.success(t("Galeri diperbarui.", "Gallery updated."));
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const input = (name: string) => String(form.get(name) ?? "").trim();
    const title = input("title"),
      id = input("description");
    const source = gallerySource.safeParse(input("src"));
    if (!title || !id)
      return void toast.error(
        t("Lengkapi judul dan deskripsi.", "Complete the title and description."),
      );
    if (!source.success)
      return void toast.error(
        t(
          "Pilih video bawaan atau tautan video HTTPS.",
          "Use a built-in video or an HTTPS video link.",
        ),
      );
    store({
      id: item?.id ?? crypto.randomUUID(),
      title,
      lesson: input("lesson"),
      description: { id, en: input("english") || id },
      src: source.data,
      published: input("status") === "published",
    });
  }
  return (
    <>
      <PageHeader eyebrow="Administrator" title={t("Kelola galeri", "Manage gallery")} />
      <div className="row mb-5">
        <Button onClick={() => setEditing("new")}>
          <Plus />
          {t("Tambah karya", "Add work")}
        </Button>
        <Link to="/galeri" className="text-primary">
          {t("Lihat galeri", "View gallery")} →
        </Link>
      </div>
      <div className="stack">
        {data.gallery.map((work) => (
          <Panel key={work.id}>
            <div className="row">
              <h2 className="section-title">{work.title}</h2>
              <span className="stamp">
                {work.published ? t("Terbit", "Published") : t("Draf", "Draft")}
              </span>
            </div>
            <p className="muted my-3">{tr(work.description)}</p>
            <div className="actions">
              <Button variant="outline" onClick={() => setEditing(work)}>
                Edit
              </Button>
              <Button
                variant="secondary"
                onClick={() => store({ ...work, published: !work.published })}
              >
                {work.published ? t("Jadikan draf", "Unpublish") : t("Terbitkan", "Publish")}
              </Button>
              <Confirm
                label={t("Hapus", "Delete")}
                detail={t(
                  `Hapus ${work.title} dari galeri? Berkas video tidak dihapus.`,
                  `Remove ${work.title} from the gallery? The video file is kept.`,
                )}
                action={() => save({ gallery: data.gallery.filter((row) => row.id !== work.id) })}
              />
            </div>
          </Panel>
        ))}
        {!data.gallery.length && <p className="empty">{t("Galeri kosong.", "Gallery empty.")}</p>}
      </div>
      {editing && (
        <Modal
          title={item ? t("Edit karya", "Edit work") : t("Tambah karya", "Add work")}
          close={() => setEditing(null)}
        >
          <form onSubmit={submit} className="stack">
            <label className="field">
              {t("Judul", "Title")}
              <Input required name="title" maxLength={80} defaultValue={item?.title} />
            </label>
            <label className="field">
              {t("Kelas terkait", "Related lesson")}
              <select name="lesson" defaultValue={item?.lesson}>
                {lessons.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.tool}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              {t(
                "Video bawaan atau URL HTTPS langsung ke MP4",
                "Built-in video or direct HTTPS MP4 URL",
              )}
              <Input list="videos" name="src" required defaultValue={item?.src} maxLength={1500} />
              <datalist id="videos">
                {initialWorks.map((w) => (
                  <option value={w.src} key={w.id}>
                    {w.title}
                  </option>
                ))}
              </datalist>
            </label>
            <label className="field">
              {t("Deskripsi", "Description")}
              <Textarea
                name="description"
                required
                maxLength={360}
                defaultValue={item?.description.id}
              />
            </label>
            <label className="field">
              {t("Terjemahan Inggris (opsional)", "English translation (optional)")}
              <Textarea
                name="english"
                maxLength={360}
                defaultValue={
                  item?.description.en !== item?.description.id ? item?.description.en : ""
                }
              />
            </label>
            <label className="field">
              Status
              <select name="status" defaultValue={item?.published ? "published" : "draft"}>
                <option value="draft">{t("Draf", "Draft")}</option>
                <option value="published">{t("Terbit", "Published")}</option>
              </select>
            </label>
            <Button>{t("Simpan", "Save")}</Button>
          </form>
        </Modal>
      )}
    </>
  );
}
