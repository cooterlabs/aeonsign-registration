"use client";

import type { InputHTMLAttributes, Ref } from "react";
import { FieldError, Input, Label, TextField } from "@heroui/react";

const BRAND = "#127a66";

export function FieldTextInput({
  label,
  type = "text",
  isRequired,
  error,
  ...input
}: {
  label: string;
  type?: string;
  isRequired?: boolean;
  error?: string;
} & InputHTMLAttributes<HTMLInputElement> & {
    ref?: Ref<HTMLInputElement>;
  }) {
  return (
    <TextField isRequired={isRequired} isInvalid={!!error} className="flex w-full flex-col gap-1.5">
      <Label className="text-sm font-medium text-neutral-800">{label}</Label>
      <Input
        type={type}
        className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 outline-none transition focus:border-[color:var(--brand,#127a66)] focus:ring-2 focus:ring-[color:var(--brand,#127a66)]/25 data-[invalid]:border-red-500"
        style={{ ["--brand" as string]: BRAND }}
        {...input}
      />
      {error ? <FieldError className="text-xs text-red-600">{error}</FieldError> : null}
    </TextField>
  );
}
