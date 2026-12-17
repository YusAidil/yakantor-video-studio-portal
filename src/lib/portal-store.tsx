import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

import {
  initialClients,
  initialDownloads,
  initialQuestions,
  initialReleases,
  REPO_URL,
  type Client,
  type Download,
  type Question,
  type Release,
} from "@/lib/portal-data";

type Store = {
  releases: Release[];
  clients: Client[];
  downloads: Download[];
  questions: Question[];
  addRelease: (version: string, noteId: string, noteEn: string) => void;
  toggleClient: (id: string) => void;
  recordDownload: (version: string, client: string) => void;
  askQuestion: (subject: string, body: string, client: string) => void;
  answerQuestion: (id: string, answer: string) => void;
};

const StoreContext = createContext<Store | null>(null);

const today = () => new Date().toISOString().slice(0, 10);
const newId = (prefix: string) => `${prefix}${Date.now()}`;

// Demo data lives in memory for the visit: changes show across pages and reset on reload.
export function PortalStoreProvider({ children }: { children: ReactNode }) {
  const [releases, setReleases] = useState(initialReleases);
  const [clients, setClients] = useState(initialClients);
  const [downloads, setDownloads] = useState(initialDownloads);
  const [questions, setQuestions] = useState(initialQuestions);

  const value = useMemo<Store>(
    () => ({
      releases,
      clients,
      downloads,
      questions,
      addRelease: (version, noteId, noteEn) =>
        setReleases((list) => [
          {
            version,
            date: today(),
            latest: true,
            url: `${REPO_URL}/archive/refs/tags/${version}.zip`,
            notes: [{ id: noteId, en: noteEn || noteId }],
          },
          ...list.map((r) => ({ version: r.version, date: r.date, url: r.url, notes: r.notes })),
        ]),
      toggleClient: (id) =>
        setClients((list) => list.map((c) => (c.id === id ? { ...c, active: !c.active } : c))),
      recordDownload: (version, client) =>
        setDownloads((list) => [
          { id: newId("d"), client, version, date: today(), system: "Web", mine: true },
          ...list,
        ]),
      askQuestion: (subject, body, client) =>
        setQuestions((list) => [{ id: newId("q"), client, subject, body, date: today(), mine: true }, ...list]),
      answerQuestion: (id, answer) =>
        setQuestions((list) => list.map((q) => (q.id === id ? { ...q, answer } : q))),
    }),
    [releases, clients, downloads, questions],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function usePortal(): Store {
  const value = useContext(StoreContext);
  if (!value) throw new Error("usePortal must be used inside PortalStoreProvider");
  return value;
}
