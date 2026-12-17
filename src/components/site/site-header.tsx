import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X, Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { homeFor } from "@/lib/access";
import { useI18n } from "@/lib/i18n";
import { usePortal } from "@/lib/portal-store";

export function SiteHeader() {
  const { user, ready } = usePortal();
  const { lang, setLang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);
  useEffect(() => {
    try {
      setLight(localStorage.getItem("ykantor-theme") === "light");
    } catch {
      toast.error("Preferensi tema tidak dapat dibaca.");
    }
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
  }, [light]);
  function toggle() {
    setLight(!light);
    try {
      localStorage.setItem("ykantor-theme", light ? "dark" : "light");
    } catch {
      toast.error(t("Tema tidak tersimpan.", "Theme was not saved."));
    }
  }
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-3 py-3 sm:px-6 md:py-4">
        <Link
          to="/"
          className="flex items-center gap-1.5 font-display text-sm font-bold tracking-[.06em] sm:text-lg"
          onClick={() => setOpen(false)}
        >
          <img src="/favicon.svg" alt="" width="34" height="34" />
          YKANTOR
        </Link>
        <nav
          className={`${open ? "grid" : "hidden"} order-last w-full lg:order-none lg:flex lg:w-auto`}
          onClick={() => setOpen(false)}
        >
          <Link to="/" activeOptions={{ exact: true }} className="nav-link">
            {t("Beranda", "Home")}
          </Link>
          <Link to="/unduhan" className="nav-link">
            {t("Unduhan", "Downloads")}
          </Link>
          <Link to="/panduan" className="nav-link">
            {t("Panduan", "Guide")}
          </Link>
          <Link to="/academy" className="nav-link">
            Academy
          </Link>
          <Link to="/galeri" className="nav-link">
            {t("Galeri", "Gallery")}
          </Link>
          <Link to="/studio" className="nav-link">
            Creative Hub
          </Link>
          <Link to="/tentang" className="nav-link">
            {t("Tentang", "About")}
          </Link>
        </nav>
        <div className="flex items-center gap-0.5 sm:gap-2">
          <Button
            variant="ghost"
            size="icon"
            disabled={!ready}
            onClick={toggle}
            aria-label={light ? t("Tema gelap", "Dark theme") : t("Tema terang", "Light theme")}
          >
            {light ? <Moon /> : <Sun />}
          </Button>
          <Button
            variant="ghost"
            disabled={!ready}
            className="px-2"
            aria-label={lang === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia"}
            onClick={() => setLang(lang === "id" ? "en" : "id")}
          >
            {lang === "id" ? "EN" : "ID"}
          </Button>
          <Button asChild variant="outline" className="px-2.5 sm:px-4">
            <Link to={homeFor(user?.role ?? "guest")} onClick={() => setOpen(false)}>
              {user ? (
                "Dashboard"
              ) : (
                <>
                  {t("Masuk", "Sign in")}
                  <span className="hidden sm:inline">/ Demo</span>
                </>
              )}
              <ArrowUpRight className="hidden sm:inline" />
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label="Menu"
            disabled={!ready}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
    </header>
  );
}
