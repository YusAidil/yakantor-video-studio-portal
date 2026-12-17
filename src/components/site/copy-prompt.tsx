import { Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

export function CopyPrompt({ text }: { text: string }) {
  const { t } = useI18n();
  const [manual, setManual] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setManual(false);
      toast.success(t("Prompt disalin.", "Prompt copied."));
    } catch {
      setManual(true);
      toast.error(t("Salin manual dari kotak teks.", "Copy manually from the text box."));
    }
  }
  return (
    <>
      <Button onClick={copy}>
        <Copy />
        {t("Salin prompt", "Copy prompt")}
      </Button>
      {manual && (
        <textarea
          className="w-full rounded-lg border bg-background p-3"
          rows={5}
          aria-label="Prompt"
          readOnly
          value={text}
          onFocus={(e) => e.target.select()}
        />
      )}
    </>
  );
}
