import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Page, PageHeader } from "@/components/site/page";
import { CopyPrompt } from "@/components/site/copy-prompt";
import { themes } from "@/lib/creative";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/tema")({
  head: () => ({ meta: [{ title: "Tema — YKANTOR" }] }),
  component: Themes,
});
function Themes() {
  const { t, tr } = useI18n();
  const [active, setActive] = useState("");
  return (
    <Page>
      <PageHeader
        eyebrow="Creative Hub"
        title={t("Pustaka tema", "Theme library")}
        intro={t(
          "Pratinjau gerak menggunakan warna tema asli. Unduhan JSON berisi palet referensi, bukan paket instalasi.",
          "Motion previews use the original theme colors. JSON downloads contain reference palettes, not installers.",
        )}
      />
      <div className="mb-6">
        <Link to="/prompt" className="text-primary">
          {t("Buat prompt dengan tema", "Build a themed prompt")} →
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {themes.map(({ name, colors, style }, i) => {
          const [utama, sekunder, aksen] = colors;
          const playing = active === name;
          const palette = JSON.stringify({ name, utama, sekunder, aksen }, null, 2);
          return (
            <article
              key={name}
              className="flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-card"
            >
              <button
                className="relative grid aspect-[16/9] place-items-center overflow-hidden text-left"
                style={{ background: utama, color: sekunder }}
                aria-pressed={playing}
                onClick={() => setActive(playing ? "" : name)}
              >
                <span className="absolute top-4 left-5 font-mono text-xs">YK / 0{i + 1}</span>
                <span
                  className={`font-display text-3xl font-bold ${playing ? "theme-sample" : ""}`}
                  style={{ borderBottom: `6px solid ${aksen}` }}
                >
                  {["CANVAS", "Journal.", "GERAK", "Minimal", "CORE", "Studio"][i]}
                </span>
                <span
                  className="absolute right-4 bottom-4 rounded-full px-3 py-1 text-sm"
                  style={{ background: aksen, color: utama }}
                >
                  {playing ? t("Hentikan", "Stop") : t("Pratinjau", "Preview")}
                </span>
              </button>
              <div className="flex grow flex-col gap-4 p-5">
                <h2 className="section-title">{name}</h2>
                <p className="muted grow">{tr(style)}</p>
                <div className="actions text-xs">
                  {colors.map((color) => (
                    <span key={color} className="actions">
                      <i className="size-4 rounded-full border" style={{ background: color }} />
                      {color}
                    </span>
                  ))}
                </div>
                <div className="actions">
                  <CopyPrompt
                    text={`YKANTOR · ${name}. ${tr(style)} ${t("Palet", "Palette")}: ${colors.join(", ")}.`}
                  />
                  <a
                    className="p-2 text-sm text-primary"
                    href={`data:application/json;charset=utf-8,${encodeURIComponent(palette)}`}
                    download={`ykantor-${i + 1}.json`}
                  >
                    {t("Unduh palet", "Download palette")}
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </Page>
  );
}
