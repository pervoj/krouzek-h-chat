import { useAuthActions } from "@convex-dev/auth/react";
import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useState, type SubmitEvent } from "react";
import { Button } from "../../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "../../components/ui/field";
import { Input } from "../../components/ui/input";

export const Route = createFileRoute("/auth/signup")({
  component: RouteComponent,
});

function RouteComponent() {
  const router = useRouter();

  const { signIn } = useAuthActions();

  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    data.append("flow", "signUp");

    signIn("password", data)
      .catch((error) => setError(error.message.split("\n")[0]))
      .then(() => router.navigate({ to: "/app" }));
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sign Up</CardTitle>
        <CardDescription>
          Enter your email and password to sign up
        </CardDescription>
      </CardHeader>

      <CardContent className="grid gap-2">
        <form onSubmit={handleSubmit}>
          <FieldSet>
            <FieldGroup>
              {error && <FieldError>{error}</FieldError>}

              <Field>
                <FieldLabel>Email</FieldLabel>
                <Input name="email" type="email" required />
              </Field>

              <Field>
                <FieldLabel>Password</FieldLabel>
                <Input name="password" type="password" required />
              </Field>

              <Button type="submit">Sign Up</Button>

              <FieldDescription>
                Already have an account? <Link to="/auth/signin">Sign In</Link>
              </FieldDescription>
            </FieldGroup>
          </FieldSet>
        </form>
      </CardContent>
    </Card>
  );
}
