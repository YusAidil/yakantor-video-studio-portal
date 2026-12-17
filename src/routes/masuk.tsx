import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { useAuthActions } from "@/hooks/use-auth-actions";
import { useRole } from "@/hooks/use-role";
import { homeFor } from "@/lib/access";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/masuk")({
  validateSearch: (search: Record<string, unknown>): { error?: string; error_description?: string } => {
    const error = search["error"];
    const text = search["error_description"];
    return {
      ...(typeof error === "string" ? { error } : {}),
      ...(typeof text === "string" ? { error_description: text } : {}),
    };
  },
  head: () => ({
    meta: [
      { title: "Masuk — ykantor" },
      { name: "description", content: "Masuk ke portal ykantor sebagai admin atau client." },
      { property: "og:title", content: "Masuk — ykantor" },
      { property: "og:description", content: "Masuk ke portal ykantor sebagai admin atau client." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: SignIn,
});

function SignIn() {
  const { tr } = useI18n();
  const search = Route.useSearch();
  const auth = useAuthActions();
  const { role, failed, refetch } = useRole();
  const navigate = useNavigate();

  // Once the account type is known, send the visitor to their own area.
  useEffect(() => {
    if (role === "admin" || role === "client") void navigate({ to: homeFor(role), replace: true });
  }, [role, navigate]);

  const signedOut = role === "guest";

  return (
    <div className="mx-auto max-w-md px-4 py-20">
      <div className="rounded-3xl border border-border bg-card p-8 text-center">
        <img src="/favicon.svg" alt="" width={56} height={56} className="mx-auto size-14 rounded-2xl" />
        <h1 className="mt-5 text-2xl font-bold">{tr({ id: "Masuk ke portal ykantor", en: "Sign in to the ykantor portal" })}</h1>

        {search.error ? (
          <p role="alert" className="mt-4 rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm">
            {tr({ id: "Proses masuk tidak selesai.", en: "Sign-in did not complete." })}
            {search.error_description ? ` ${search.error_description}` : ""}
          </p>
        ) : null}

        {signedOut ? (
          <>
            <p className="mt-3 text-sm text-muted-foreground">
              {tr({
                id: "Satu pintu untuk admin dan client. Setelah masuk, Anda langsung diarahkan ke halaman sesuai jenis akun.",
                en: "One door for admins and clients. After signing in you go straight to the pages for your account type.",
              })}
            </p>
            <div className="mt-6 grid gap-3">
              <Button size="lg" onClick={auth.signIn}>
                {tr({ id: "Masuk", en: "Sign in" })}
              </Button>
              <Button size="lg" variant="outline" onClick={auth.signUp}>
                {tr({ id: "Buat akun client", en: "Create a client account" })}
              </Button>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              {tr({
                id: "Kata sandi dan lupa kata sandi diatur di halaman masuk yang terbuka setelah tombol ditekan.",
                en: "Passwords and forgotten passwords are handled on the sign-in page that opens after you press a button.",
              })}
            </p>
          </>
        ) : failed ? (
          <div className="mt-6">
            <p className="text-sm text-muted-foreground">
              {tr({ id: "Akun tidak bisa diperiksa.", en: "Your account could not be checked." })}
            </p>
            <Button className="mt-4" onClick={() => void refetch()}>
              {tr({ id: "Coba lagi", en: "Try again" })}
            </Button>
          </div>
        ) : (
          <p className="mt-4 text-sm text-muted-foreground">{tr({ id: "Membuka halaman Anda…", en: "Opening your pages…" })}</p>
        )}
      </div>
    </div>
  );
}
