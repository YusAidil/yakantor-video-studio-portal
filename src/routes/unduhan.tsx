import { createFileRoute } from "@tanstack/react-router";
import { Downloads } from "@/components/site/downloads";
import { Page } from "@/components/site/page";
export const Route = createFileRoute("/unduhan")({
  head: () => ({
    meta: [
      { title: "Unduhan — YKANTOR" },
      {
        name: "description",
        content: "Versi, catatan perubahan, dan persyaratan perangkat YKANTOR Video Studio.",
      },
    ],
  }),
  component: () => (
    <Page>
      <Downloads />
    </Page>
  ),
});
