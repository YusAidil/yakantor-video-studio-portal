export type Role = "guest" | "client" | "admin";
export type Area = "public" | "client" | "admin";

// Who may open which part of the portal. The admin area is for admins only and the
// client area for clients only; an admin has no client account pages.
export function canOpen(role: Role, area: Area): boolean {
  if (area === "public") return true;
  if (area === "admin") return role === "admin";
  return role === "client";
}

// Where a visitor lands right after signing in.
export function homeFor(role: Role): "/admin" | "/akun" | "/masuk" {
  if (role === "admin") return "/admin";
  if (role === "client") return "/akun";
  return "/masuk";
}
