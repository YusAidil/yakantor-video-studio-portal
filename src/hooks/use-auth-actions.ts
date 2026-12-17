import { useRouter } from "@tanstack/react-router";
import { toast } from "sonner";

import { lovable } from "@/integrations/lovable-client";
import { useI18n } from "@/lib/i18n";

// Sign-in controls shared by the header and the sign-in page. Each call starts inside the
// click handler so the browser allows the hosted page to open.
export function useAuthActions() {
  const router = useRouter();
  const { lang, tr } = useI18n();
  const options = { callbackURL: "/masuk", errorCallbackURL: "/masuk", locale: lang };
  const failed = (message?: string) =>
    toast.error(message || tr({ id: "Tidak berhasil. Coba lagi.", en: "That did not work. Please try again." }));

  return {
    signIn: () => {
      void lovable.auth.signIn(options).then(({ error }) => (error ? failed(error.message) : router.invalidate()));
    },
    signUp: () => {
      void lovable.auth.signUp(options).then(({ error }) => (error ? failed(error.message) : router.invalidate()));
    },
    signOut: () => {
      void lovable.auth
        .signOut({ callbackURL: "/" })
        .then(({ error }) => (error ? failed(error.message) : router.invalidate()));
    },
    openAccount: () => {
      const { error } = lovable.auth.openAccount({ locale: lang });
      if (error) failed(error.message);
    },
  };
}
