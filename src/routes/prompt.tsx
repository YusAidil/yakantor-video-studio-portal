import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Page, PageHeader, Panel } from "@/components/site/page";
import { Input } from "@/components/ui/input";
import { CopyPrompt } from "@/components/site/copy-prompt";
import { themes, prompts } from "@/lib/creative";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/prompt")({
  head: () => ({ meta: [{ title: "Prompt AI — YKANTOR" }] }),
  component: PromptLibrary,
});
function PromptLibrary() {
  const { t, tr } = useI18n();
  const [topic, setTopic] = useState("");
  const [duration, setDuration] = useState("15");
  const [theme, setTheme] = useState(themes[0]!);
  const [brief, setBrief] = useState(prompts[0]!);
  const text = [
    `YKANTOR · ${brief.tool} · 9:16 · ${duration} ${t("detik", "seconds")}`,
    `${t("Topik", "Topic")}: ${topic.trim() || t("[isi topik]", "[enter topic]")}`,
    tr(brief),
    `${theme.name}: ${tr(theme.style)} ${theme.colors.join(", ")}.`,
    t(
      "Berikan urutan adegan dan waktu mulai serta selesai. Sesuaikan total waktu dengan durasi.",
      "List the scenes with start and end times. Match the total runtime to the requested duration.",
    ),
  ].join("\n\n");
  return (
    <Page>
      <PageHeader
        eyebrow="Creative Hub"
        title={t("Pustaka prompt AI", "AI prompt library")}
        intro={t(
          "Siapkan instruksi untuk disalin ke alat AI pilihan Anda. Tidak ada data yang dikirim dari portal.",
          "Prepare a brief to copy into your preferred AI tool. No data is sent from the portal.",
        )}
      />
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[2fr_3fr]">
        <Panel className="stack">
          <label className="field">
            {t("Jenis produksi", "Production type")}
            <select value={brief.tool} onChange={(e) => setBrief(prompts[e.target.selectedIndex]!)}>
              {prompts.map((p) => (
                <option key={p.tool}>{p.tool}</option>
              ))}
            </select>
          </label>
          <label className="field">
            {t("Topik", "Topic")}
            <Input
              maxLength={150}
              placeholder={t("Contoh: perjalanan Moka", "Example: Moka’s journey")}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </label>
          <label className="field">
            {t("Durasi (detik)", "Duration (seconds)")}
            <select value={duration} onChange={(e) => setDuration(e.target.value)}>
              {[8, 15, 30, 60, 90].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <label className="field">
            {t("Tema", "Theme")}
            <select value={theme.name} onChange={(e) => setTheme(themes[e.target.selectedIndex]!)}>
              {themes.map((row) => (
                <option key={row.name}>{row.name}</option>
              ))}
            </select>
          </label>
          <Link to="/tema" className="text-sm text-primary">
            {t("Jelajahi tema", "Browse themes")} →
          </Link>
        </Panel>
        <Panel className="stack">
          <h2 className="section-title">{brief.tool}</h2>
          <p className="whitespace-pre-wrap leading-relaxed">{text}</p>
          <CopyPrompt text={text} />
        </Panel>
      </div>
    </Page>
  );
}
