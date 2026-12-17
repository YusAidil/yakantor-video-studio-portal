import { Link } from "@tanstack/react-router";
import { REPO_URL } from "@/lib/portal-data";
import { useI18n } from "@/lib/i18n";

export function SiteFooter() {
  const { t } = useI18n();
  return (
    <footer className="border-t">
      <div className="row mx-auto max-w-7xl px-5 py-7 text-sm text-muted-foreground">
        <p>YKANTOR Video Studio &middot; Yus Aidil</p>
        <div className="actions gap-5">
          <Link to="/panduan">{t("Panduan", "Guide")}</Link>
          <Link to="/tentang">{t("Tentang", "About")}</Link>
          <a href={REPO_URL} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        </div>
        <p>{t("Demo lokal · Gunakan data fiktif.", "Local demo · Use fictitious data.")}</p>
      </div>
    </footer>
  );
}
