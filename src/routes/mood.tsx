import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/mood")({
  component: () => <Outlet />,
});
