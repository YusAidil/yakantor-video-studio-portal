import { Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  Bell,
  Bug,
  Vote,
  Film,
  BookOpen,
  PanelsTopLeft,
  Star,
  Download,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  MessagesSquare,
  Package,
  UserRound,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { canOpen, homeFor } from "@/lib/access";
import { usePortal } from "@/lib/portal-store";
import { useI18n } from "@/lib/i18n";

export function Logout() {
  const { signIn } = usePortal();
  const navigate = useNavigate();
  const { t } = useI18n();
  return (
    <Button
      variant="ghost"
      onClick={() => {
        signIn(null);
        void navigate({ to: "/masuk", replace: true });
      }}
    >
      <LogOut />
      {t("Keluar", "Sign out")}
    </Button>
  );
}
export function RoleGate({ area }: { area: "admin" | "client" }) {
  const { user, ready } = usePortal();
  const { t } = useI18n();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [menu, setMenu] = useState<string | null>(null);
  const open = menu === pathname;
  if (!ready)
    return (
      <p role="status" className="mx-auto max-w-lg animate-pulse p-12">
        {t("Memeriksa akun…", "Checking account…")}
      </p>
    );
  if (!user || !canOpen(user.role, area))
    return (
      <div className="mx-auto max-w-lg px-5 py-24 text-center">
        <h1 className="mb-5 text-2xl">
          {user
            ? t("Halaman ini untuk peran lain.", "This page is for a different role.")
            : t("Masuk untuk membuka halaman ini", "Sign in to open this page")}
        </h1>
        <Button asChild>
          <Link to={homeFor(user?.role ?? "guest")}>
            {user ? "Dashboard" : t("Masuk", "Sign in")}
          </Link>
        </Button>
      </div>
    );
  const links =
    area === "admin"
      ? ([
          ["/admin", LayoutDashboard, "Dashboard"],
          ["/admin/client", Users, "Client"],
          ["/admin/kelola", Package, t("Rilis", "Releases")],
          ["/admin/tiket", MessagesSquare, t("Tiket bantuan", "Support tickets")],
          ["/admin/bug", Bug, t("Laporan bug", "Bug reports")],
          ["/admin/fitur", Vote, t("Hasil voting", "Voting results")],
          ["/admin/galeri", Film, t("Kelola galeri", "Manage gallery")],
          ["/admin/pengumuman", Megaphone, t("Pengumuman", "Announcements")],
          ["/admin/konten", PanelsTopLeft, t("Konten situs", "Site content")],
          ["/admin/ulasan", Star, t("Ulasan", "Reviews")],
          ["/admin/profil", UserRound, t("Profil admin", "Admin profile")],
        ] as const)
      : ([
          ["/akun", LayoutDashboard, "Dashboard"],
          ["/akun/unduhan", Download, t("Unduhan saya", "My downloads")],
          ["/akun/bantuan", MessagesSquare, t("Pusat bantuan", "Help center")],
          ["/akun/bug", Bug, t("Laporan bug", "Bug reports")],
          ["/akun/fitur", Vote, t("Voting fitur", "Feature voting")],
          ["/akun/notifikasi", Bell, t("Notifikasi", "Notifications")],
          ["/academy", BookOpen, "Academy"],
          ["/akun/ulasan", Star, t("Ulasan saya", "My review")],
          ["/akun/profil", UserRound, t("Profil saya", "My profile")],
        ] as const);
  return (
    <div className="mx-auto grid max-w-7xl items-start gap-6 px-4 py-5 sm:px-6 lg:grid-cols-[218px_minmax(0,1fr)] lg:gap-9 lg:py-10">
      <aside className="min-w-0 rounded-2xl border bg-card p-3 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto">
        <div className="row px-2 lg:py-3">
          <span className="eyebrow">{area === "admin" ? "Administrator" : "Client"}</span>
          <Button
            variant="outline"
            className="lg:hidden"
            aria-expanded={open}
            onClick={() => setMenu(open ? null : pathname)}
          >
            {open ? <X /> : <Menu />}Menu
          </Button>
        </div>
        <div className={`${open ? "block" : "hidden"} mt-3 lg:block`}>
          <nav>
            {links.map(([to, Icon, label]) => (
              <Link
                className="nav-link dash-link"
                key={to}
                to={to}
                activeOptions={{ exact: true }}
                onClick={() => setMenu(null)}
              >
                <Icon size={18} />
                {label}
              </Link>
            ))}
          </nav>
          <div className="mt-6 border-t pt-4">
            <p className="truncate px-4 font-semibold">{user.name}</p>
            <Logout />
          </div>
        </div>
      </aside>
      <div className="min-w-0 pb-10" key={user.id}>
        <Outlet />
      </div>
    </div>
  );
}
