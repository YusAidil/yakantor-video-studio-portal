import { createFileRoute } from "@tanstack/react-router";
import { Downloads } from "@/components/site/downloads";
export const Route = createFileRoute("/akun/unduhan")({ component: () => <Downloads personal /> });
