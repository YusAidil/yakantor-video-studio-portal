import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Page, PageHeader, Panel } from "@/components/site/page";
import { RoleGate } from "@/components/site/role-gate";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useRole } from "@/hooks/use-role";
import { useI18n } from "@/lib/i18n";
import { usePortal } from "@/lib/portal-store";

export const Route = createFileRoute("/bantuan")({
  head: () => ({
    meta: [
      { title: "Bantuan — ykantor" },
      { name: "description", content: "Kirim pertanyaan tentang ykantor dan lihat jawabannya." },
      { property: "og:title", content: "Bantuan — ykantor" },
      { property: "og:description", content: "Kirim pertanyaan tentang ykantor dan lihat jawabannya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => (
    <RoleGate area="client">
      <Help />
    </RoleGate>
  ),
});

function Help() {
  const { tr, date } = useI18n();
  const { session } = useRole();
  const { questions, askQuestion } = usePortal();
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const mine = questions.filter((q) => q.mine);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const s = subject.trim().slice(0, 120);
    const b = body.trim().slice(0, 2000);
    if (!s || !b) return;
    askQuestion(s, b, session?.user.name || session?.user.email || "Client");
    setSubject("");
    setBody("");
    toast.success(tr({ id: "Pertanyaan terkirim.", en: "Question sent." }));
  };

  return (
    <Page>
      <PageHeader
        eyebrow={tr({ id: "Client", en: "Client" })}
        title={tr({ id: "Bantuan", en: "Help" })}
        intro={tr({
          id: "Kirim pertanyaan dan lihat jawaban dari admin. Daftar ini masih data contoh.",
          en: "Send a question and see the admin's answer. This list is still sample data.",
        })}
      />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <Panel>
          <h2 className="text-lg font-semibold">{tr({ id: "Pertanyaan baru", en: "New question" })}</h2>
          <form onSubmit={submit} className="mt-4 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="subject">{tr({ id: "Judul", en: "Subject" })}</Label>
              <Input id="subject" value={subject} maxLength={120} required onChange={(e) => setSubject(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="body">{tr({ id: "Pertanyaan", en: "Question" })}</Label>
              <Textarea id="body" rows={5} value={body} maxLength={2000} required onChange={(e) => setBody(e.target.value)} />
            </div>
            <Button type="submit">{tr({ id: "Kirim pertanyaan", en: "Send question" })}</Button>
          </form>
        </Panel>

        <div className="space-y-4">
          {mine.map((q) => (
            <Panel key={q.id}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="min-w-0 text-base font-semibold">{q.subject}</h3>
                {q.answer ? (
                  <Badge>{tr({ id: "Dijawab", en: "Answered" })}</Badge>
                ) : (
                  <Badge variant="secondary">{tr({ id: "Menunggu jawaban", en: "Waiting for an answer" })}</Badge>
                )}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{date(q.date)}</p>
              <p className="mt-3 text-sm text-muted-foreground">{q.body}</p>
              {q.answer ? (
                <p className="mt-3 rounded-xl border border-primary/30 bg-primary/10 p-3 text-sm">{q.answer}</p>
              ) : null}
            </Panel>
          ))}
        </div>
      </div>
    </Page>
  );
}
