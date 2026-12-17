import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { PageHeader, Panel } from "@/components/site/page";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/lib/i18n";
import type { Question } from "@/lib/portal-data";
import { usePortal } from "@/lib/portal-store";

export const Route = createFileRoute("/admin/kelola")({
  component: Manage,
});

function AnswerForm({ question }: { question: Question }) {
  const { tr } = useI18n();
  const { answerQuestion } = usePortal();
  const [answer, setAnswer] = useState("");
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const text = answer.trim().slice(0, 2000);
    if (!text) return;
    answerQuestion(question.id, text);
    toast.success(tr({ id: "Jawaban terkirim.", en: "Answer sent." }));
  };
  return (
    <form onSubmit={submit} className="mt-3 space-y-3">
      <Label htmlFor={`answer-${question.id}`}>{tr({ id: "Jawaban", en: "Answer" })}</Label>
      <Textarea id={`answer-${question.id}`} rows={3} value={answer} maxLength={2000} required onChange={(e) => setAnswer(e.target.value)} />
      <Button type="submit" size="sm">
        {tr({ id: "Kirim jawaban", en: "Send answer" })}
      </Button>
    </form>
  );
}

function Manage() {
  const { tr, date } = useI18n();
  const { releases, questions, addRelease } = usePortal();
  const [version, setVersion] = useState("");
  const [noteId, setNoteId] = useState("");
  const [noteEn, setNoteEn] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const v = version.trim();
    if (!/^v\d+\.\d+\.\d+$/.test(v)) {
      toast.error(tr({ id: "Tulis versi seperti v1.3.0.", en: "Write the version like v1.3.0." }));
      return;
    }
    if (releases.some((r) => r.version === v)) {
      toast.error(tr({ id: "Versi itu sudah ada.", en: "That version already exists." }));
      return;
    }
    const note = noteId.trim().slice(0, 500);
    if (!note) return;
    addRelease(v, note, noteEn.trim().slice(0, 500));
    setVersion("");
    setNoteId("");
    setNoteEn("");
    toast.success(tr({ id: "Rilis ditambahkan.", en: "Release added." }));
  };

  return (
    <>
      <PageHeader
        eyebrow="Admin"
        title={tr({ id: "Rilis dan pertanyaan", en: "Releases and questions" })}
        intro={tr({
          id: "Perubahan di sini masih contoh dan kembali seperti semula saat halaman dimuat ulang.",
          en: "Changes here are still a demo and reset when the page is reloaded.",
        })}
      />
      <Tabs defaultValue="releases">
        <TabsList>
          <TabsTrigger value="releases">{tr({ id: "Rilis", en: "Releases" })}</TabsTrigger>
          <TabsTrigger value="questions">{tr({ id: "Pertanyaan", en: "Questions" })}</TabsTrigger>
        </TabsList>

        <TabsContent value="releases" className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          <Panel>
            <h2 className="text-lg font-semibold">{tr({ id: "Tambah versi baru", en: "Add a new version" })}</h2>
            <form onSubmit={submit} className="mt-4 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="version">{tr({ id: "Versi", en: "Version" })}</Label>
                <Input id="version" placeholder="v1.3.0" value={version} maxLength={20} required onChange={(e) => setVersion(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="note-id">{tr({ id: "Catatan (Indonesia)", en: "Notes (Indonesian)" })}</Label>
                <Textarea id="note-id" rows={3} value={noteId} maxLength={500} required onChange={(e) => setNoteId(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="note-en">{tr({ id: "Catatan (Inggris)", en: "Notes (English)" })}</Label>
                <Textarea id="note-en" rows={3} value={noteEn} maxLength={500} onChange={(e) => setNoteEn(e.target.value)} />
              </div>
              <Button type="submit">{tr({ id: "Tambah rilis", en: "Add release" })}</Button>
            </form>
          </Panel>
          <Panel>
            <h2 className="text-lg font-semibold">{tr({ id: "Daftar rilis", en: "Release list" })}</h2>
            <ul className="mt-4 divide-y divide-border">
              {releases.map((r) => (
                <li key={r.version} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3 text-sm">
                  <span className="flex items-center gap-2 font-medium">
                    {r.version}
                    {r.latest ? <Badge>{tr({ id: "Terbaru", en: "Latest" })}</Badge> : null}
                  </span>
                  <span className="text-muted-foreground">{date(r.date)}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </TabsContent>

        <TabsContent value="questions" className="mt-5 space-y-4">
          {questions.map((q) => (
            <Panel key={q.id}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="min-w-0 text-base font-semibold">{q.subject}</h2>
                {q.answer ? (
                  <Badge>{tr({ id: "Dijawab", en: "Answered" })}</Badge>
                ) : (
                  <Badge variant="secondary">{tr({ id: "Belum dijawab", en: "Unanswered" })}</Badge>
                )}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {q.client} · {date(q.date)}
              </p>
              <p className="mt-3 text-sm text-muted-foreground">{q.body}</p>
              {q.answer ? (
                <p className="mt-3 rounded-xl border border-primary/30 bg-primary/10 p-3 text-sm">{q.answer}</p>
              ) : (
                <AnswerForm question={q} />
              )}
            </Panel>
          ))}
        </TabsContent>
      </Tabs>
    </>
  );
}
