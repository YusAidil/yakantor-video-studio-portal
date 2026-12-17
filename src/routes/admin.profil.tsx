import { createFileRoute } from "@tanstack/react-router";
import { Profile } from "@/components/site/account";
export const Route = createFileRoute("/admin/profil")({ component: Profile });
