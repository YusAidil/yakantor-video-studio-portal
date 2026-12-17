import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { useAuthActions } from "@/hooks/use-auth-actions";
import { useRole } from "@/hooks/use-role";
import { canOpen, homeFor } from "@/lib/access";
import { useI18n } from "@/lib/i18n";

// Shows a page only once the server confirmed the visitor's account type allows it.
export function RoleGate({ area, children }: { area: "client" | "admin"; children: ReactNode }) {
  const { role, failed, refetch } = useRole();
  const { tr } = useI18n();
  const auth = useAuthActions();

  if (role && canOpen(role, area)) return <>{children}</>;

  let title = tr({ id: "Memeriksa akun…", en: "Checking your account…" });
  let text = "";
  let action: ReactNode = null;

  if (failed) {
    title = tr({ id: "Akun tidak bisa diperiksa", en: "Your account could not be checked" });
    text = tr({ id: "Coba lagi sebentar lagi.", en: "Please try again in a moment." });
    action = <Button onClick={() => void refetch()}>{tr({ id: "Coba lagi", en: "Try again" })}</Button>;
  } else if (role === "guest") {
    title = tr({ id: "Masuk untuk membuka halaman ini", en: "Sign in to open this page" });
    text = tr({
      id: "Halaman ini hanya untuk pengguna yang sudah masuk.",
      en: "This page is only for signed-in users.",
    });
    action = <Button onClick={auth.signIn}>{tr({ id: "Masuk", en: "Sign in" })}</Button>;
  } else if (role) {
    title =
      area === "admin"
        ? tr({ id: "Halaman ini khusus admin", en: "This page is for admins only" })
        : tr({ id: "Halaman ini khusus client", en: "This page is for clients only" });
    text = tr({ id: "Akun Anda tidak punya akses ke sini.", en: "Your account has no access here." });
    action = (
      <Button asChild>
        <Link to={homeFor(role)}>{tr({ id: "Ke halaman saya", en: "Go to my page" })}</Link>
      </Button>
    );
  }

  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <h1 className="text-2xl font-semibold">{title}</h1>
      {text ? <p className="mt-2 text-muted-foreground">{text}</p> : null}
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
