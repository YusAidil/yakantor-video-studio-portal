import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { dataSchema, seed, today, type PortalData, type User } from "./portal-data";
import { useI18n } from "./i18n";

const key = "ykantor-demo-v1";
const sessionKey = "ykantor-user";
type Store = {
  data: PortalData;
  user: User | undefined;
  ready: boolean;
  save: (changes: Partial<PortalData>) => void;
  signIn: (id: string | null) => void;
  reset: () => void;
};
const StoreContext = createContext<Store | null>(null);

export function PortalStoreProvider({
  children,
  today: initialDate,
}: {
  children: ReactNode;
  today: string;
}) {
  const { t } = useI18n();
  const [data, setData] = useState(() => seed(initialDate));
  const [session, setSession] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [problem, setProblem] = useState<"invalid" | "storage" | null>(null);
  useEffect(() => {
    function load() {
      try {
        const raw = localStorage.getItem(key);
        if (raw) setData(dataSchema.parse(JSON.parse(raw)));
        else {
          const fresh = seed(initialDate);
          localStorage.setItem(key, JSON.stringify(fresh));
          setData(fresh);
        }
        setSession(sessionStorage.getItem(sessionKey));
        setProblem(null);
      } catch (error) {
        setProblem(error instanceof DOMException ? "storage" : "invalid");
      } finally {
        setReady(true);
      }
    }
    load();
    function sync(event: StorageEvent) {
      if (event.key === key || event.key === null) load();
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [initialDate]);
  const user = data.users.find((u) => u.id === session && u.active);
  useEffect(() => {
    if (ready && session && !user) {
      setSession(null);
      try {
        sessionStorage.removeItem(sessionKey);
      } catch {
        setProblem("storage");
      }
    }
  }, [ready, session, user]);
  function signIn(id: string | null) {
    setSession(id);
    try {
      if (id) sessionStorage.setItem(sessionKey, id);
      else sessionStorage.removeItem(sessionKey);
    } catch {
      setProblem("storage");
    }
  }
  function save(changes: Partial<PortalData>) {
    const next = { ...data, ...changes };
    setData(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setProblem(null);
    } catch {
      setProblem("storage");
    }
  }
  function reset() {
    signIn(null);
    save(seed(today()));
    toast.info(t("Data demo direset.", "Demo data reset."));
  }
  if (problem === "invalid")
    return (
      <div className="mx-auto max-w-md p-10" role="alert">
        <p>
          {t(
            "Data demo tidak dapat dibaca. Reset akan menghapus perubahan lokal.",
            "Cannot read demo data. Resetting will erase local changes.",
          )}
        </p>
        <button
          className="mt-4 text-primary"
          onClick={() => {
            if (window.confirm(t("Reset data demo?", "Reset demo data?"))) reset();
          }}
        >
          Reset demo
        </button>
      </div>
    );
  return (
    <StoreContext.Provider value={{ data, user, ready, save, signIn, reset }}>
      {problem === "storage" && (
        <p role="alert" className="bg-primary p-3 text-center text-primary-foreground">
          {t(
            "Penyimpanan tidak tersedia. Perubahan bisa hilang saat dimuat ulang.",
            "Storage unavailable. Changes may be lost on refresh.",
          )}
        </p>
      )}
      {children}
    </StoreContext.Provider>
  );
}
export function usePortal() {
  const store = useContext(StoreContext);
  if (!store) throw new Error("Missing PortalStoreProvider");
  return store;
}
export function useAccount() {
  const portal = usePortal();
  if (!portal.user) throw new Error("Missing account boundary");
  return { ...portal, user: portal.user };
}
