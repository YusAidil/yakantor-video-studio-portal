import { useState, type FormEvent } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/lib/i18n";
import { downloadUrl, saveItem, today, type Release, type Announcement } from "@/lib/portal-data";
import { useAccount } from "@/lib/portal-store";
import { Confirm, Modal } from "./modal";
import { PageHeader, Panel } from "./page";

type Item = Release | Announcement;
export function Publications({ releases = false }: { releases?: boolean }) {
  const { data, save } = useAccount();
  const { t, tr, date } = useI18n();
  const [editing, setEditing] = useState<Item | "new" | null>(null);
  const item = editing === "new" ? null : editing;
  const items = releases ? data.releases : data.announcements;
  const title = releases ? t("Rilis", "Releases") : t("Pengumuman", "Announcements");
  const add = releases
    ? t("Tambah rilis", "Add release")
    : t("Tambah pengumuman", "Add announcement");
  function store(value: Item) {
    if ("version" in value) save({ releases: saveItem(data.releases, value) });
    else save({ announcements: saveItem(data.announcements, value) });
    toast.success(t("Perubahan disimpan.", "Changes saved."));
    setEditing(null);
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fields = new FormData(e.currentTarget);
    const get = (key: string) => String(fields.get(key) ?? "").trim();
    const text = get("body");
    const heading = get("title");
    if (!heading || !text)
      return toast.error(t("Lengkapi judul dan isi.", "Enter a heading and body."));
    const base = {
      id: item?.id ?? crypto.randomUUID(),
      date: get("date"),
      body: { id: text, en: get("bodyEn") || text },
      published: get("state") === "published",
    };
    if (!releases) return store({ ...base, title: { id: heading, en: get("titleEn") || heading } });
    if (!/^v?\d+\.\d+\.\d+$/.test(heading))
      return toast.error(t("Contoh versi: v1.4.0", "Example version: v1.4.0"));
    const version = heading.startsWith("v") ? heading : `v${heading}`;
    if (data.releases.some((r) => r.id !== item?.id && r.version === version))
      return toast.error(t("Versi sudah ada.", "Duplicate version."));
    const url = get("url");
    if (!downloadUrl.safeParse(url).success)
      return toast.error(t("Gunakan tautan HTTPS.", "Use an HTTPS URL."));
    store({ ...base, version, url });
  }
  return (
    <>
      <div className="row mb-4">
        <PageHeader eyebrow="Administrator" title={title} />
        <Button onClick={() => setEditing("new")}>
          <Plus />
          {add}
        </Button>
      </div>
      <div className="stack">
        {items.map((row) => {
          const name = "version" in row ? row.version : tr(row.title);
          return (
            <Panel key={row.id}>
              <div className="row">
                <h2 className="section-title">{name}</h2>
                <span className="muted">
                  {date(row.date)} · {row.published ? t("Terbit", "Published") : t("Draf", "Draft")}
                </span>
              </div>
              <p className="muted my-3 whitespace-pre-wrap">{tr(row.body)}</p>
              <div className="actions">
                <Button variant="outline" onClick={() => setEditing(row)}>
                  Edit
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => store({ ...row, published: !row.published })}
                >
                  {row.published ? t("Jadikan draf", "Unpublish") : t("Terbitkan", "Publish")}
                </Button>
                <Confirm
                  label={t("Hapus", "Delete")}
                  detail={name}
                  action={() => {
                    if (releases) save({ releases: data.releases.filter((r) => r.id !== row.id) });
                    else save({ announcements: data.announcements.filter((r) => r.id !== row.id) });
                    toast.success(t("Data dihapus.", "Deleted."));
                  }}
                />
              </div>
            </Panel>
          );
        })}
        {!items.length && <p className="empty">{t("Belum ada data.", "No entries yet.")}</p>}
      </div>
      {editing && (
        <Modal close={() => setEditing(null)} title={item ? `Edit · ${title}` : add}>
          <form className="stack" onSubmit={submit}>
            <label className="field">
              {releases ? t("Nomor versi", "Version") : t("Judul", "Title")}
              <Input
                name="title"
                required
                maxLength={100}
                placeholder={releases ? "v1.4.0" : ""}
                defaultValue={(item && ("version" in item ? item.version : item.title.id)) || ""}
              />
            </label>
            {!releases && (
              <label className="field">
                {t("Judul Inggris (opsional)", "English title (optional)")}
                <Input
                  name="titleEn"
                  maxLength={100}
                  defaultValue={
                    item && "title" in item && item.title.en !== item.title.id ? item.title.en : ""
                  }
                />
              </label>
            )}
            <div className="row">
              <label className="field">
                {t("Tanggal", "Date")}
                <Input
                  name="date"
                  type="date"
                  min="2000-01-01"
                  max={today()}
                  required
                  defaultValue={item?.date ?? today()}
                />
              </label>
              <label className="field">
                Status
                <select name="state" defaultValue={item?.published ? "published" : "draft"}>
                  <option value="draft">{t("Draf", "Draft")}</option>
                  <option value="published">{t("Terbit", "Published")}</option>
                </select>
              </label>
            </div>
            <label className="field">
              {releases ? t("Catatan perubahan", "Release notes") : t("Isi", "Body")}
              <Textarea required name="body" maxLength={2000} defaultValue={item?.body.id} />
            </label>
            <label className="field">
              {t("Terjemahan Inggris (opsional)", "English translation (optional)")}
              <Textarea
                name="bodyEn"
                maxLength={2000}
                defaultValue={item?.body.en !== item?.body.id ? item?.body.en : ""}
              />
            </label>
            {releases && (
              <label className="field">
                {t("Tautan HTTPS · kosong untuk simulasi", "HTTPS link · leave blank to simulate")}
                <Input
                  name="url"
                  type="url"
                  maxLength={1500}
                  defaultValue={item && "url" in item ? item.url : ""}
                />
              </label>
            )}
            <Button>{t("Simpan", "Save")}</Button>
          </form>
        </Modal>
      )}
    </>
  );
}
