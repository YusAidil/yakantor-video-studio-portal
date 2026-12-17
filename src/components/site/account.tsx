import { useState, type FormEvent } from "react";
import { Navigate } from "@tanstack/react-router";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { homeFor } from "@/lib/access";
import { useI18n } from "@/lib/i18n";
import { saveItem, today, type User } from "@/lib/portal-data";
import { useAccount, usePortal } from "@/lib/portal-store";
import { PageHeader, Panel } from "./page";
import { Logout } from "./role-gate";
import { Confirm } from "./modal";

// Never persist a typed password. This local verifier is not a production identity service.
async function digest(password: string, id: string) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, [
    "deriveBits",
  ]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: encoder.encode(id), iterations: 120000 },
    key,
    256,
  );
  return btoa(String.fromCharCode(...new Uint8Array(bits)));
}
export function AccountForm({
  account,
  login = false,
  register = false,
  onDone,
}: {
  account?: User | undefined;
  login?: boolean;
  register?: boolean;
  onDone?: () => void;
}) {
  const { data, signIn, save, ready } = usePortal();
  const { t } = useI18n();
  const [error, setError] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fields = new FormData(e.currentTarget);
    const name = String(fields.get("name") ?? "").trim();
    const email = String(fields.get("email")).trim().toLowerCase();
    const password = String(fields.get("password") ?? "");
    if (!login && name.length < 2)
      return setError(t("Nama minimal dua karakter.", "Use at least two characters for the name."));
    if (!z.email().safeParse(email).success)
      return setError(t("Email tidak valid.", "Invalid email."));
    if (!account && password.trim().length < 6)
      return setError(t("Kata sandi minimal 6 karakter.", "Use at least 6 password characters."));
    const found = data.users.find((u) => u.email === email);
    setBusy(true);
    setError("");
    try {
      if (login) {
        if (
          !found ||
          (found.digest
            ? (await digest(password, found.id)) !== found.digest
            : password !== "demo123")
        )
          return setError(t("Email atau kata sandi salah.", "Incorrect email or password."));
        if (!found.active) return setError(t("Akun dinonaktifkan.", "Account disabled."));
        signIn(found.id);
        return;
      }
      if (found && found.id !== account?.id)
        return setError(t("Email sudah digunakan.", "Email already in use."));
      const id = account?.id ?? crypto.randomUUID();
      const updated: User = account
        ? { ...account, name, email }
        : {
            id,
            name,
            email,
            role: "client",
            active: true,
            joined: today(),
            read: [],
            digest: await digest(password, id),
          };
      save({ users: saveItem(data.users, updated) });
      if (register) signIn(id);
      toast.success(t("Akun tersimpan.", "Account saved."));
      onDone?.();
    } catch {
      setError(
        t(
          "Akun tidak dapat diproses. Gunakan HTTPS atau localhost.",
          "Could not process account. Use HTTPS or localhost.",
        ),
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <form className="stack" onSubmit={submit}>
      {!login && (
        <label className="field">
          {t("Nama", "Name")}
          <Input
            name="name"
            required
            maxLength={80}
            autoComplete="name"
            defaultValue={account?.name}
          />
        </label>
      )}
      <label className="field">
        Email
        <Input
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={150}
          defaultValue={account?.email}
        />
      </label>
      {!account && (
        <div className="relative">
          <label className="field">
            {t("Kata sandi", "Password")}
            <Input
              name="password"
              type={show ? "text" : "password"}
              required
              minLength={6}
              maxLength={128}
              autoComplete={login ? "current-password" : "new-password"}
              className="pr-12"
            />
          </label>
          <Button
            type="button"
            className="absolute right-1 bottom-1"
            size="icon"
            variant="ghost"
            onClick={() => setShow(!show)}
            aria-label={
              show
                ? t("Sembunyikan kata sandi", "Hide password")
                : t("Tampilkan kata sandi", "Show password")
            }
          >
            {show ? <EyeOff /> : <Eye />}
          </Button>
        </div>
      )}
      {error && (
        <p role="alert" className="text-sm text-rose-300">
          {error}
        </p>
      )}
      <Button disabled={!ready || busy} size="lg">
        {login ? t("Masuk", "Sign in") : register ? t("Daftar", "Register") : t("Simpan", "Save")}
      </Button>
    </form>
  );
}
export function SignIn() {
  const { t } = useI18n();
  const { data, user, ready, signIn } = usePortal();
  const [register, setRegister] = useState(false);
  if (user) return <Navigate to={homeFor(user.role)} replace />;
  function demo(id: string) {
    if (!data.users.some((u) => u.id === id && u.active))
      return void toast.error(
        t("Akun demo tidak aktif atau telah dihapus.", "Demo account disabled or deleted."),
      );
    signIn(id);
  }
  return (
    <div className="mx-auto max-w-md px-4 py-10">
      <Panel className="stack shadow-xl">
        <p className="eyebrow">YKANTOR Video Studio</p>
        <h1 className="text-3xl font-bold">
          {register
            ? t("Daftar sebagai client", "Create a client account")
            : t("Masuk ke portal", "Sign in to the portal")}
        </h1>
        <p className="muted">
          {t(
            "Simulasi untuk tugas kuliah. Jangan gunakan email, kata sandi, atau data asli.",
            "Coursework simulation. Do not use real email addresses, passwords or personal data.",
          )}
        </p>
        <AccountForm key={String(register)} login={!register} register={register} />
        <button className="py-1 text-sm text-primary" onClick={() => setRegister(!register)}>
          {register
            ? t("Sudah punya akun? Masuk", "Have an account? Sign in")
            : t("Daftar akun client", "Register a client account")}
        </button>
        <div className="grid grid-cols-2 gap-3 border-t pt-5">
          <Button variant="outline" disabled={!ready} onClick={() => demo("admin")}>
            Demo Admin
          </Button>
          <Button variant="outline" disabled={!ready} onClick={() => demo("c0")}>
            Demo Client
          </Button>
        </div>
      </Panel>
    </div>
  );
}
export function Profile() {
  const { user, reset } = useAccount();
  const { t, date } = useI18n();
  return (
    <>
      <PageHeader eyebrow={user.role} title={t("Profil saya", "My profile")} />
      <Panel className="stack max-w-xl">
        <div className="actions gap-4">
          <div className="grid size-14 place-items-center rounded-full bg-violet/20 text-xl font-bold text-violet">
            {user.name
              .split(/\s+/)
              .slice(0, 2)
              .map((n) => n[0])
              .join("")
              .toUpperCase()}
          </div>
          <div className="min-w-0">
            <h2 className="section-title">{user.name}</h2>
            <p className="muted">
              {t("Bergabung", "Joined")} {date(user.joined)}
            </p>
          </div>
        </div>
        <AccountForm account={user} />
        <div className="row border-t pt-4">
          <Logout />
          {user.role === "admin" && (
            <Confirm
              label={t("Reset data demo", "Reset demo data")}
              detail={t(
                "Semua perubahan lokal akan dihapus dan Anda keluar dari portal.",
                "All local changes will be deleted and you will be signed out.",
              )}
              action={reset}
            />
          )}
        </div>
      </Panel>
    </>
  );
}
