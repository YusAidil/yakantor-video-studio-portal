import { useI18n } from "@/lib/i18n";
import { REPO_URL } from "@/lib/portal-data";

export function SiteFooter() {
  const { tr } = useI18n();
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-sm text-muted-foreground">
        <p>
          {tr({
            id: "ykantor berjalan di laptop Anda sendiri. Portal ini memakai data contoh.",
            en: "ykantor runs on your own laptop. This portal uses sample data.",
          })}
        </p>
        <a href={REPO_URL} target="_blank" rel="noreferrer" className="text-foreground underline-offset-4 hover:underline">
          GitHub
        </a>
      </div>
    </footer>
  );
}
