import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/bantuan")({
  beforeLoad: () => {
    throw redirect({ to: "/akun/bantuan", replace: true });
  },
});
