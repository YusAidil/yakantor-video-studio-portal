import { createFileRoute } from "@tanstack/react-router";
import { Publications } from "@/components/site/publications";
export const Route = createFileRoute("/admin/kelola")({
  component: () => <Publications releases />,
});
