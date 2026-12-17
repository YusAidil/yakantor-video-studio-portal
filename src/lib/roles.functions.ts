import { createServerFn } from "@tanstack/react-start";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

// The signed-in caller's account type, checked in the database. Any account without an
// admin role is a client.
export const getMyRole = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<"admin" | "client"> => {
    const { data, error } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (error) {
      console.error("Role check failed", error);
      throw new Error("Role check failed");
    }
    return data === true ? "admin" : "client";
  });
