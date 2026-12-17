import { createFileRoute } from "@tanstack/react-router";
import { RoleGate } from "@/components/site/role-gate";
export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [{ title: "Administrator — YKANTOR" }, { name: "robots", content: "noindex" }],
  }),
  component: () => <RoleGate area="admin" />,
});
