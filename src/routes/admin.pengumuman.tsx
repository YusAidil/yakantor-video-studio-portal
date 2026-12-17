import { createFileRoute } from "@tanstack/react-router";
import { Publications } from "@/components/site/publications";
export const Route = createFileRoute("/admin/pengumuman")({ component: Publications });
