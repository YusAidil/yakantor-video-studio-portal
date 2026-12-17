import { createFileRoute, Link, Outlet } from "@tanstack/react-router";

import { Page } from "@/components/site/page";
import { RoleGate } from "@/components/site/role-gate";
import { useI18n, type L } from "@/lib/i18n";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — ykantor" },
      { name: "description", content: "Halaman admin portal ykantor." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminLayout,
});

const tabs: { to: "/admin" | "/admin/client" | "/admin/kelola"; label: L; exact?: boolean }[] = [
  { to: "/admin", label: { id: "Ringkasan", en: "Overview" }, exact: true },
  { to: "/admin/client", label: { id: "Kelola client", en: "Manage clients" } },
  { to: "/admin/kelola", label: { id: "Rilis dan pertanyaan", en: "Releases and questions" } },
];

function AdminLayout() {
  const { tr } = useI18n();
  return (
    <RoleGate area="admin">
      <Page>
        <nav className="mb-8 flex gap-1 overflow-x-auto rounded-full border border-border bg-card p-1 sm:w-fit">
          {tabs.map((tab) => (
            <Link
              key={tab.to}
              to={tab.to}
              activeOptions={{ exact: tab.exact ?? false }}
              className="whitespace-nowrap rounded-full px-4 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground data-[status=active]:bg-primary data-[status=active]:text-primary-foreground"
            >
              {tr(tab.label)}
            </Link>
          ))}
        </nav>
        <Outlet />
      </Page>
    </RoleGate>
  );
}
