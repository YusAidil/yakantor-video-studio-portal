import { Link } from "@tanstack/react-router";
import { LogOut, UserCog } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuthActions } from "@/hooks/use-auth-actions";
import { useRole } from "@/hooks/use-role";
import { useI18n, type L } from "@/lib/i18n";

const linkClass =
  "rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground data-[status=active]:bg-secondary data-[status=active]:text-foreground";

export function SiteHeader() {
  const { lang, setLang, tr } = useI18n();
  const { session, role } = useRole();
  const auth = useAuthActions();

  const links: { to: "/" | "/unduhan" | "/panduan" | "/akun" | "/bantuan" | "/admin"; label: L; exact?: boolean }[] = [
    { to: "/", label: { id: "Beranda", en: "Home" }, exact: true },
    { to: "/unduhan", label: { id: "Unduhan", en: "Downloads" } },
    { to: "/panduan", label: { id: "Panduan", en: "Guide" } },
  ];
  if (role === "client") {
    links.push({ to: "/akun", label: { id: "Akun saya", en: "My account" } });
    links.push({ to: "/bantuan", label: { id: "Bantuan", en: "Help" } });
  }
  if (role === "admin") links.push({ to: "/admin", label: { id: "Admin", en: "Admin" } });

  const userLabel = session?.user.name || session?.user.email || tr({ id: "Akun", en: "Account" });

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
        <Link to="/" className="flex shrink-0 items-center gap-2.5">
          <img src="/favicon.svg" alt="" width={32} height={32} className="size-8 rounded-lg" />
          <span className="font-display text-lg font-bold tracking-[0.2em]">YKANTOR</span>
        </Link>

        <div className="ml-auto flex shrink-0 items-center gap-2 md:order-3">
          <div
            role="group"
            aria-label={tr({ id: "Pilih bahasa", en: "Choose language" })}
            className="flex rounded-full border border-border p-0.5 text-xs font-semibold"
          >
            {(["id", "en"] as const).map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
                className="rounded-full px-2.5 py-1 uppercase text-muted-foreground transition-colors aria-pressed:bg-primary aria-pressed:text-primary-foreground"
              >
                {code}
              </button>
            ))}
          </div>

          {session ? (
            <>
              <span className="hidden max-w-40 truncate text-sm text-muted-foreground lg:inline">{userLabel}</span>
              <Button
                variant="ghost"
                size="icon"
                onClick={auth.openAccount}
                aria-label={tr({ id: "Kelola akun", en: "Manage account" })}
                title={tr({ id: "Kelola akun", en: "Manage account" })}
              >
                <UserCog />
              </Button>
              <Button variant="outline" size="sm" onClick={auth.signOut}>
                <LogOut />
                {tr({ id: "Keluar", en: "Sign out" })}
              </Button>
            </>
          ) : (
            <Button size="sm" onClick={auth.signIn}>
              {tr({ id: "Masuk", en: "Sign in" })}
            </Button>
          )}
        </div>

        <nav className="-mx-1 flex w-full items-center gap-1 overflow-x-auto md:order-2 md:mx-0 md:w-auto">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={linkClass}
              activeOptions={{ exact: link.exact ?? false }}
            >
              {tr(link.label)}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
