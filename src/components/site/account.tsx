import { useState, type FormEvent } from "react";
import { Navigate } from "@tanstack/react-router";
import {
  ArrowRight,
  ChevronDown,
  ClipboardCheck,
  Eye,
  EyeOff,
  ShieldCheck,
  UserRound,
} from "lucide-react";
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
function DemoAccess() {
  const { t } = useI18n();
  const { data, ready, signIn } = usePortal();
  const clients = data.users.filter((u) => u.role === "client").length;
  const roles = [
    {
      id: "c0",
      label: t("Masuk Demo Client", "Client demo login"),
      description: t(
        "Buat tiket, laporkan bug, dan pilih fitur.",
        "Open tickets, report bugs and vote for features.",
      ),
      icon: UserRound,
      color: "text-primary bg-primary/10",
    },
    {
      id: "admin",
      label: t("Masuk Demo Admin", "Admin demo login"),
      description: t(
        "Kelola client, balas tiket, dan lihat hasil voting.",
        "Manage clients, reply to tickets and view votes.",
      ),
      icon: ShieldCheck,
      color: "text-violet bg-violet/10",
    },
  ];
  return (
    <section className="min-w-0">
      <h2 className="section-title">{t("Coba akun demo", "Try a demo account")}</h2>
      <p className="muted mt-1">
        {t(
          "Pilih peran untuk langsung masuk tanpa kata sandi.",
          "Choose a role to sign in without a password.",
        )}
      </p>
      <div className="stack mt-5">
        {roles.map(({ id, label, description, icon: Icon, color }) => {
          const available = data.users.some((u) => u.id === id && u.active);
          return (
            <button
              key={id}
              type="button"
              aria-label={label}
              disabled={!ready || !available}
              onClick={() => signIn(id)}
              className="group flex items-center gap-3 rounded-2xl border bg-card p-4 text-left transition-colors hover:border-primary/60 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${color}`}>
                <Icon size={21} />
              </span>
              <span className="min-w-0 grow">
                <span className="block font-semibold">{label}</span>
                <span className="muted mt-1 block">
                  {available
                    ? description
                    : t(
                        "Akun demo tidak aktif atau telah dihapus.",
                        "Demo account disabled or deleted.",
                      )}
                </span>
              </span>
              <ArrowRight
                size={18}
                className="shrink-0 text-muted-foreground group-hover:text-primary"
              />
            </button>
          );
        })}
      </div>
      <details open className="group mt-4">
        <summary className="flex list-none items-center gap-2 py-2 text-sm font-semibold text-primary">
          <ClipboardCheck size={18} />
          {t("Panduan pemeriksaan tugas", "Coursework checklist")}
          <ChevronDown className="transition-transform group-open:rotate-180" size={16} />
        </summary>
        <dl className="mt-2 space-y-3 border-l-2 border-primary/40 pl-4 text-sm">
          <div>
            <dt className="font-semibold">
              {t("1. Halaman Admin dan Client", "1. Admin and client areas")}
            </dt>
            <dd className="muted">
              {t(
                "Client masuk ke /akun dan hanya melihat tiket miliknya. Admin masuk ke /admin untuk menangani tiket semua client.",
                "Clients open /akun and see only their tickets. Admins open /admin to handle tickets from all clients.",
              )}
            </dd>
          </div>
          <div>
            <dt className="font-semibold">
              {t("2. Minimal tiga halaman per peran", "2. At least three pages per role")}
            </dt>
            <dd className="muted">
              {t(
                "Client: Dashboard, Unduhan saya, Pusat bantuan.",
                "Client: Dashboard, My downloads, Help center.",
              )}
            </dd>
            <dd className="muted">
              {t(
                "Admin: Dashboard, Client, Tiket bantuan.",
                "Admin: Dashboard, Clients, Support tickets.",
              )}
            </dd>
          </div>
          <div>
            <dt className="font-semibold">
              {t("3. Data mockup yang saling terhubung", "3. Shared mock data")}
            </dt>
            <dd className="muted">
              {t(
                `Saat ini ada ${clients} client, ${data.tickets.length} tiket, dan ${data.downloads.length} unduhan di browser ini.`,
                `This browser currently holds ${clients} clients, ${data.tickets.length} tickets and ${data.downloads.length} downloads.`,
              )}
            </dd>
          </div>
        </dl>
        <p className="muted mt-4 rounded-xl bg-primary/5 p-3">
          {t(
            "Coba buat tiket di Pusat bantuan sebagai Client. Pilih Keluar, lalu masuk sebagai Admin di browser yang sama. Buka Tiket bantuan dan balas tiket tadi.",
            "As a client, create a ticket in Help center. Sign out, then enter the admin demo in the same browser. Open Support tickets to reply.",
          )}
        </p>
      </details>
    </section>
  );
}

export function SignIn() {
  const { t } = useI18n();
  const { user } = usePortal();
  const [register, setRegister] = useState(false);
  if (user) return <Navigate to={homeFor(user.role)} replace />;
  return (
    <div className="mx-auto max-w-lg px-4 py-8 md:max-w-5xl md:px-8 md:py-12">
      <p className="eyebrow">YKANTOR Video Studio</p>
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
        {t("Masuk ke portal", "Sign in to the portal")}
      </h1>
      <div className="mt-7 grid items-start gap-6 md:grid-cols-2 md:gap-10">
        <DemoAccess />
        <Panel className="stack shadow-lg">
          <h2 className="section-title">
            {register
              ? t("Daftar sebagai client", "Create a client account")
              : t("Masuk dengan email", "Sign in with email")}
          </h2>
          <p className="muted">
            {t(
              "Simulasi tugas kuliah. Gunakan email dan kata sandi fiktif.",
              "Coursework simulation. Use a fictitious email and password.",
            )}
          </p>
          <AccountForm key={String(register)} login={!register} register={register} />
          <button className="py-1 text-sm text-primary" onClick={() => setRegister(!register)}>
            {register
              ? t("Sudah punya akun? Masuk", "Have an account? Sign in")
              : t("Daftar akun client", "Register a client account")}
          </button>
        </Panel>
      </div>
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
