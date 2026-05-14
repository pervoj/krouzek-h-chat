import { useAuthActions } from "@convex-dev/auth/react";
import { createFileRoute, Navigate, Outlet } from "@tanstack/react-router";
import { Unauthenticated } from "convex/react";
import { Button } from "../../components/ui/button";

export const Route = createFileRoute("/app")({
  component: RouteComponent,
});

function RouteComponent() {
  const { signOut } = useAuthActions();

  return (
    <>
      <Unauthenticated>
        <Navigate to="/auth" />
      </Unauthenticated>

      <div className="flex justify-end p-4">
        <Button onClick={() => signOut()}>Sign Out</Button>
      </div>

      <Outlet />
    </>
  );
}
