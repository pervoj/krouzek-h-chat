import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/auth/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Welcome to the chat app</CardTitle>
        <CardDescription>Please sign in to continue</CardDescription>
      </CardHeader>

      <CardContent className="grid gap-2">
        <Button asChild>
          <Link to="/auth/signin">Sign In</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to="/auth/signup">Sign Up</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
