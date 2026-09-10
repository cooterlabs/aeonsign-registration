"use client";

import { useEffect } from "react";
import { useActionState } from "react";
import { Button } from "@heroui/react";
import { login, type LoginState } from "@/app/admin/actions";
import { FieldTextInput } from "@/components/form-fields";

const BRAND = "#127a66";
const CLIENT_LOG_PREFIX = "[CLIENT:ADMIN-LOGIN]";

export function AdminLoginForm() {
  const [state, formAction, isPending] = useActionState<LoginState, FormData>(login, undefined);

  useEffect(() => {
    console.log(`${CLIENT_LOG_PREFIX} Form state changed`, {
      isPending,
      hasError: !!state?.error,
      timestamp: new Date().toISOString(),
    });
    if (state?.error) {
      console.warn(`${CLIENT_LOG_PREFIX} Login error`, {
        error: state.error,
        timestamp: new Date().toISOString(),
      });
    }
  }, [state, isPending]);

  const handleFormAction = (formData: FormData) => {
    console.log(`${CLIENT_LOG_PREFIX} Form submitted`, {
      email: formData.get("email"),
      timestamp: new Date().toISOString(),
    });
    formAction(formData);
  };

  return (
    <form action={handleFormAction} className="flex flex-col gap-4" noValidate>
      {state?.error && (
        <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {state.error}
        </div>
      )}

      <FieldTextInput
        label="Email"
        name="email"
        type="email"
        isRequired
        autoFocus
        autoComplete="email"
        placeholder="admin@aeonscheduler.com"
      />

      <FieldTextInput
        label="Password"
        name="password"
        type="password"
        isRequired
        autoComplete="current-password"
      />

      <Button
        type="submit"
        isPending={isPending}
        className="mt-2 w-full rounded-full py-3 font-semibold text-white transition hover:opacity-95"
        style={{ backgroundColor: BRAND }}
        size="lg"
      >
        {isPending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
