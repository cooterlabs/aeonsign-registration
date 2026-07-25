"use client";

import { useActionState } from "react";
import { Alert, Button, FieldError, Input, Label, TextField } from "@heroui/react";
import { login, type LoginState } from "@/app/admin/actions";

export function AdminLoginForm() {
  const [state, formAction, isPending] = useActionState<LoginState, FormData>(login, undefined);

  return (
    <form action={formAction} className="flex flex-col gap-5">
      {state?.error && (
        <Alert status="danger">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Description>{state.error}</Alert.Description>
          </Alert.Content>
        </Alert>
      )}

      <TextField name="email" type="email" isRequired autoFocus>
        <Label>Email</Label>
        <Input placeholder="admin@aeon.com" autoComplete="email" />
        <FieldError />
      </TextField>

      <TextField name="password" type="password" isRequired>
        <Label>Password</Label>
        <Input autoComplete="current-password" />
        <FieldError />
      </TextField>

      <Button type="submit" variant="primary" fullWidth isPending={isPending}>
        Sign in
      </Button>
    </form>
  );
}
