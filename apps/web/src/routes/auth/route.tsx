import { createFileRoute, Navigate, Outlet } from "@tanstack/react-router";
import { Authenticated } from "convex/react";

export const Route = createFileRoute("/auth")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <Authenticated>
        <Navigate to="/app" />
      </Authenticated>

      <div className="flex h-dvh flex-col justify-center p-4">
        <div className="mx-auto w-full max-w-xs">
          <Outlet />
        </div>
      </div>
    </>
  );
}
