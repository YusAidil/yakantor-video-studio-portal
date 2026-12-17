import { createFileRoute } from "@tanstack/react-router";
import { Tickets } from "@/components/site/tickets";
export const Route = createFileRoute("/akun/bug")({ component: () => <Tickets bugs /> });
