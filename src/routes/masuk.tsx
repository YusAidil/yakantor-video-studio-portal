import { createFileRoute } from "@tanstack/react-router";
import { SignIn } from "@/components/site/account";
export const Route = createFileRoute("/masuk")({
  head: () => ({
    meta: [{ title: "Masuk & Daftar — YKANTOR" }, { name: "robots", content: "noindex" }],
  }),
  component: SignIn,
});
