import { describe, expect, it } from "vitest";

import { canOpen, homeFor } from "@/lib/access";

describe("portal access", () => {
  it("lets only admins open the admin pages", () => {
    expect(canOpen("admin", "admin")).toBe(true);
    expect(canOpen("client", "admin")).toBe(false);
    expect(canOpen("guest", "admin")).toBe(false);
  });

  it("lets only signed-in clients open the client pages", () => {
    expect(canOpen("client", "client")).toBe(true);
    expect(canOpen("guest", "client")).toBe(false);
  });

  it("sends each account type to its own area after sign-in", () => {
    expect(homeFor("admin")).toBe("/admin");
    expect(homeFor("client")).toBe("/akun");
  });
});
