import { createFileRoute } from "@tanstack/react-router";
import { Tickets } from "@/components/site/tickets";
export const Route = createFileRoute("/admin/bug")({ component: () => <Tickets bugs /> });
