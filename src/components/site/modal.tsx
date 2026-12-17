import { useState, type ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

export function Modal({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) close();
      }}
    >
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[90dvh] w-[94vw] grid-cols-1 overflow-y-auto rounded-2xl p-5 sm:p-7"
      >
        <DialogTitle className="pr-7 leading-normal">{title}</DialogTitle>
        {children}
      </DialogContent>
    </Dialog>
  );
}
export function Confirm({
  label,
  detail,
  action,
}: {
  label: string;
  detail: string;
  action: () => void;
}) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" className="text-rose-300">
          {label}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90dvh] w-[94vw] overflow-y-auto rounded-2xl">
        <DialogTitle>{label}?</DialogTitle>
        <DialogDescription>{detail}</DialogDescription>
        <div className="actions justify-end">
          <DialogClose asChild>
            <Button variant="outline">{t("Batal", "Cancel")}</Button>
          </DialogClose>
          <Button
            variant="destructive"
            onClick={() => {
              setOpen(false);
              action();
            }}
          >
            {t("Ya, lanjutkan", "Yes, continue")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
