import { createFileRoute, Navigate } from "@tanstack/react-router";
import { Authenticated, Unauthenticated } from "convex/react";
import { Item, ItemContent, ItemMedia, ItemTitle } from "../components/ui/item";
import { Spinner } from "../components/ui/spinner";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <Unauthenticated>
        <Navigate to="/auth" />
      </Unauthenticated>

      <Authenticated>
        <Navigate to="/app" />
      </Authenticated>

      <div className="flex h-dvh flex-col justify-center p-4">
        <div className="mx-auto w-full max-w-max">
          <Item>
            <ItemMedia>
              <Spinner />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>The app is loading...</ItemTitle>
            </ItemContent>
          </Item>
        </div>
      </div>
    </>
  );
}
