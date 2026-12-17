import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";

import { lovable } from "@/integrations/lovable-client";
import type { Role } from "@/lib/access";
import { getMyRole } from "@/lib/roles.functions";

// The visitor's account type. `role` is null while it is still being checked or when the
// check failed (`failed`), so pages never show an area before the server confirmed it.
export function useRole() {
  const { data: session, isPending } = lovable.auth.useSession();
  const fetchRole = useServerFn(getMyRole);
  const userId = session?.user.id;
  const query = useQuery({
    queryKey: ["my-role", userId],
    queryFn: () => fetchRole(),
    enabled: !!userId,
    staleTime: 60_000,
    retry: false,
  });

  let role: Role | null = null;
  if (session) role = query.data ?? null;
  else if (!isPending) role = "guest";

  return { session, role, failed: !!session && query.isError, refetch: query.refetch };
}
