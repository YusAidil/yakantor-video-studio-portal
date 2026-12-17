import { monthly, type PortalData } from "./portal-data";
import type { Lang } from "./i18n";
import type { Row } from "write-excel-file";

export function report(data: PortalData, start: string, end: string) {
  const points = monthly(data, end, start);
  const totals = points.reduce(
    (sum, p) => ({
      users: sum.users + p.users,
      downloads: sum.downloads + p.downloads,
      tickets: sum.tickets + p.tickets,
    }),
    { users: 0, downloads: 0, tickets: 0 },
  );
  return { start, end, points, totals };
}
type Report = ReturnType<typeof report>;
function table({ points, totals }: Report, lang: Lang) {
  const header =
    lang === "id"
      ? ["Bulan", "Pengguna baru", "Unduhan", "Tiket baru"]
      : ["Month", "New users", "Downloads", "New tickets"];
  return [
    header,
    ...points.map((p) => [p.month, p.users, p.downloads, p.tickets]),
    ["Total", totals.users, totals.downloads, totals.tickets],
  ];
}

export async function exportReport(value: Report, lang: Lang, format: "pdf" | "xlsx") {
  const rows = table(value, lang);
  const name = `YKANTOR_${value.start}_${value.end}.${format}`;
  const period = `${value.start} - ${value.end}`;
  const title = lang === "id" ? "Laporan aktivitas" : "Activity report";
  if (format === "xlsx") {
    const { default: write } = await import("write-excel-file");
    const sheet: Row[] = rows.map((row, i) =>
      row.map((cell) => ({
        type: typeof cell === "number" ? Number : String,
        value: cell,
        ...(i === 0 || i === rows.length - 1
          ? { fontWeight: "bold" as const, backgroundColor: "#241D42", color: "#FFFFFF" }
          : {}),
      })),
    );
    sheet.unshift([
      { value: `YKANTOR • ${title} • ${period}`, span: 4, fontWeight: "bold", height: 28 },
    ]);
    await write(sheet, {
      sheet: title,
      fileName: name,
      columns: [{ width: 20 }, { width: 24 }, { width: 20 }, { width: 20 }],
      stickyRowsCount: 2,
    });
    return;
  }
  const { PDFDocument, StandardFonts, rgb } = await import("pdf-lib");
  const pdf = await PDFDocument.create();
  const page = pdf.addPage([595, 842]);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const ink = rgb(0.075, 0.08, 0.12);
  page.drawRectangle({ x: 0, y: 700, width: 595, height: 142, color: ink });
  page.drawText("YKANTOR   /   VIDEO STUDIO", {
    x: 44,
    y: 800,
    font: bold,
    size: 11,
    color: rgb(1, 0.62, 0.31),
  });
  page.drawText(title, { x: 44, y: 759, font: bold, size: 25, color: rgb(1, 1, 1) });
  page.drawText(period, { x: 44, y: 728, font: regular, size: 13, color: rgb(1, 1, 1) });
  rows.forEach((row, i) => {
    const y = 646 - i * 36;
    const strong = i === 0 || i === rows.length - 1;
    if (strong)
      page.drawRectangle({
        x: 36,
        y: y - 11,
        width: 523,
        height: 34,
        color: rgb(0.94, 0.92, 0.99),
      });
    row.forEach((cell, j) =>
      page.drawText(String(cell), {
        x: 48 + j * 130,
        y,
        font: strong ? bold : regular,
        size: 11,
        color: ink,
      }),
    );
  });
  page.drawText(lang === "id" ? "Data demonstrasi lokal" : "Local demo data", {
    x: 44,
    y: 40,
    size: 10,
    font: regular,
    color: ink,
  });
  const bytes = await pdf.save();
  const url = URL.createObjectURL(new Blob([new Uint8Array(bytes)], { type: "application/pdf" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
