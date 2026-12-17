import { createFileRoute } from "@tanstack/react-router";
import { RoleGate } from "@/components/site/role-gate";
export const Route = createFileRoute("/akun")({
  head: () => ({ meta: [{ title: "Client — YKANTOR" }, { name: "robots", content: "noindex" }] }),
  component: () => <RoleGate area="client" />,
});
