import { createFileRoute, Link } from "@tanstack/react-router";
import { Page, PageHeader } from "@/components/site/page";
import { useI18n } from "@/lib/i18n";
import { REPO_URL } from "@/lib/portal-data";

export const Route = createFileRoute("/tentang")({
  head: () => ({
    meta: [
      { title: "Tentang — YKANTOR Video Studio" },
      {
        name: "description",
        content: "Tentang studio produksi video lokal yang dikembangkan oleh Yus Aidil.",
      },
    ],
  }),
  component: About,
});
function About() {
  const { t } = useI18n();
  return (
    <Page>
      <PageHeader
        eyebrow={t("Tentang", "About")}
        title="YKANTOR Video Studio"
        intro={t(
          "Dikembangkan oleh Yus Aidil untuk membantu kreator memproduksi video berbantuan AI di laptop mereka sendiri.",
          "Developed by Yus Aidil to help creators produce AI-assisted videos on their own laptops.",
        )}
      />
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
        <img className="w-full rounded-3xl" src="/moka.svg" alt="Moka" width="560" height="340" />
        <div className="stack leading-relaxed">
          <h2 className="section-title">{t("Satu ruang untuk berkarya", "A space to create")}</h2>
          <p className="text-muted-foreground">
            {t(
              "Di kantor virtual 3D bersama Moka, kreator dapat menyunting klip, merancang grafis bergerak, dan membuat animasi. Remotion menangani preview dan render, Whisper membuat transkrip lokal, dan Creative Core V2.1 mengelola audio.",
              "In a 3D office with Moka, creators edit clips, design motion graphics and animate. Remotion handles preview and rendering, Whisper transcribes locally and Creative Core V2.1 manages audio.",
            )}
          </p>
          <p className="text-muted-foreground">
            {t(
              "Portal web berbasis React dan TanStack Start ini memusatkan distribusi versi, panduan, dan layanan bantuan. Data pengguna dan unduhan di sini adalah simulasi.",
              "This React and TanStack Start portal brings together releases, guides and support. User and download data here are simulated.",
            )}
          </p>
          <div className="actions gap-5 text-primary">
            <Link to="/panduan">{t("Panduan", "Guide")}</Link>
            <a href={REPO_URL} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </div>
        </div>
      </div>
    </Page>
  );
}
