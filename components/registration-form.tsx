"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  FieldError,
  Label,
  ListBox,
  ListBoxItem,
  Select,
  SelectIndicator,
  SelectPopover,
  SelectTrigger,
  SelectValue,
  Button,
} from "@heroui/react";
import { registrationSchema, type RegistrationInput } from "@/lib/validation/registration";
import { COUNTRIES, INDUSTRIES } from "@/lib/registration-options";
import { DEFAULT_TIMEZONE, TIME_ZONE_OPTIONS, detectTimeZone } from "@/lib/timezones";
import { formatEventTime, isRegistrationClosed } from "@/lib/event";
import { FieldTextInput } from "@/components/form-fields";
import { registerUser } from "@/app/actions/register";

const BRAND = "#127a66";

function FieldSelect({
  label,
  isRequired,
  error,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  description,
}: {
  label: string;
  isRequired?: boolean;
  error?: string;
  value: string;
  onChange: (value: string) => void;
  options: { key: string; label: string }[];
  placeholder?: string;
  description?: string;
}) {
  return (
    <Select
      isRequired={isRequired}
      isInvalid={!!error}
      selectedKey={value || null}
      onSelectionChange={(key) => onChange(key == null ? "" : String(key))}
      className="flex w-full flex-col gap-1.5"
    >
      <Label className="text-sm font-medium text-neutral-800">{label}</Label>
      <SelectTrigger
        className="flex w-full items-center justify-between rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-[color:var(--brand,#127a66)] focus:ring-2 focus:ring-[color:var(--brand,#127a66)]/25 data-[invalid]:border-red-500"
        style={{ ["--brand" as string]: BRAND }}
      >
        <SelectValue className="truncate text-left data-[placeholder]:text-neutral-400">
          {({ defaultChildren, isPlaceholder }) => (isPlaceholder ? placeholder : defaultChildren)}
        </SelectValue>
        <SelectIndicator className="ml-2 h-4 w-4 text-neutral-500">
          <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path
              fillRule="evenodd"
              d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.25 4.39a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z"
              clipRule="evenodd"
            />
          </svg>
        </SelectIndicator>
      </SelectTrigger>
      <SelectPopover className="z-50 min-w-[--trigger-width] overflow-hidden rounded-md border border-neutral-200 bg-white shadow-lg">
        <ListBox className="max-h-64 overflow-y-auto p-1 outline-none">
          {options.map((option) => (
            <ListBoxItem
              key={option.key}
              id={option.key}
              textValue={option.label}
              className="cursor-pointer rounded px-3 py-2 text-sm text-neutral-800 outline-none data-[focused]:bg-neutral-100 data-[hovered]:bg-neutral-100 data-[selected]:bg-[color:var(--brand,#127a66)]/10 data-[selected]:font-medium data-[selected]:text-[color:var(--brand,#127a66)]"
              style={{ ["--brand" as string]: BRAND }}
            >
              {option.label}
            </ListBoxItem>
          ))}
        </ListBox>
      </SelectPopover>
      {description && !error ? <p className="text-xs text-neutral-500">{description}</p> : null}
      {error ? <FieldError className="text-xs text-red-600">{error}</FieldError> : null}
    </Select>
  );
}

const CLIENT_LOG_PREFIX = "[CLIENT:REGISTRATION]";

export function RegistrationForm() {
  const router = useRouter();
  const defaultTimezone = useMemo(detectTimeZone, []);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [eventClosed] = useState(() => isRegistrationClosed());

  console.log(`${CLIENT_LOG_PREFIX} Form initialized`, {
    defaultTimezone,
    timestamp: new Date().toISOString(),
  });

  const {
    control,
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors },
  } = useForm<RegistrationInput>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      country: "",
      industry: "",
      phone: "",
      timezone: defaultTimezone || DEFAULT_TIMEZONE,
    },
    mode: "onBlur",
  });

  const selectedTimezone = watch("timezone") || DEFAULT_TIMEZONE;
  const localEventTime = useMemo(() => {
    try {
      return formatEventTime(selectedTimezone);
    } catch {
      return formatEventTime(DEFAULT_TIMEZONE);
    }
  }, [selectedTimezone]);

  async function onSubmit(data: RegistrationInput) {
    console.log(`${CLIENT_LOG_PREFIX} Form submit started`, {
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      timezone: data.timezone,
      timestamp: new Date().toISOString(),
    });

    setServerError(null);
    setIsSubmitting(true);

    try {
      console.log(`${CLIENT_LOG_PREFIX} Calling registerUser server action`, {
        email: data.email,
        timestamp: new Date().toISOString(),
      });

      const result = await registerUser(data);

      console.log(`${CLIENT_LOG_PREFIX} Server action response received`, {
        ok: result.ok,
        hasError: !!result.error,
        hasFieldErrors: !!result.fieldErrors,
        timestamp: new Date().toISOString(),
      });

      if (!result.ok) {
        console.warn(`${CLIENT_LOG_PREFIX} Registration failed on server`, {
          error: result.error,
          fieldErrors: result.fieldErrors,
          timestamp: new Date().toISOString(),
        });

        setIsSubmitting(false);
        if (result.fieldErrors) {
          console.log(`${CLIENT_LOG_PREFIX} Setting field errors`, {
            fields: Object.keys(result.fieldErrors),
            timestamp: new Date().toISOString(),
          });
          for (const [field, message] of Object.entries(result.fieldErrors)) {
            setError(field as keyof RegistrationInput, { message });
          }
        }
        if (result.error) {
          console.log(`${CLIENT_LOG_PREFIX} Setting server error`, {
            error: result.error,
            timestamp: new Date().toISOString(),
          });
          setServerError(result.error);
        }
        return;
      }

      console.log(`${CLIENT_LOG_PREFIX} Registration successful, redirecting`, {
        email: data.email,
        timestamp: new Date().toISOString(),
      });
      router.push(`/thank-you?email=${encodeURIComponent(data.email)}`);
    } catch (error) {
      console.error(`${CLIENT_LOG_PREFIX} Unexpected error during submission`, {
        error: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : "",
        timestamp: new Date().toISOString(),
      });
      setIsSubmitting(false);
      setServerError("An unexpected error occurred. Please try again.");
    }
  }

  if (eventClosed) {
    return (
      <div className="mt-5 rounded-md border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm text-neutral-700">
        Registration is closed — this event has already taken place.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-5 flex flex-col gap-4" noValidate>
      {serverError && (
        <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {serverError}
        </div>
      )}

      <FieldTextInput
        label="First name"
        isRequired
        error={errors.firstName?.message}
        autoComplete="given-name"
        {...register("firstName")}
      />
      <FieldTextInput
        label="Last name"
        isRequired
        error={errors.lastName?.message}
        autoComplete="family-name"
        {...register("lastName")}
      />
      <FieldTextInput
        label="Email address"
        type="email"
        isRequired
        error={errors.email?.message}
        autoComplete="email"
        {...register("email")}
      />

      <Controller
        control={control}
        name="country"
        render={({ field }) => (
          <FieldSelect
            label="Country / Region"
            isRequired
            error={errors.country?.message}
            value={field.value}
            onChange={field.onChange}
            options={COUNTRIES.map((country) => ({ key: country, label: country }))}
          />
        )}
      />

      <Controller
        control={control}
        name="industry"
        render={({ field }) => (
          <FieldSelect
            label="Industry"
            isRequired
            error={errors.industry?.message}
            value={field.value}
            onChange={field.onChange}
            options={INDUSTRIES.map((industry) => ({ key: industry, label: industry }))}
          />
        )}
      />

      <FieldTextInput
        label="Phone"
        type="tel"
        error={errors.phone?.message}
        autoComplete="tel"
        {...register("phone")}
      />

      <Controller
        control={control}
        name="timezone"
        render={({ field }) => (
          <FieldSelect
            label="Timezone"
            isRequired
            error={errors.timezone?.message}
            value={field.value}
            onChange={field.onChange}
            options={TIME_ZONE_OPTIONS}
            description={`Webinar shows as: ${localEventTime}`}
          />
        )}
      />

      {errors.root?.message ? (
        <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {errors.root.message}
        </div>
      ) : null}

      <p className="text-sm text-neutral-600">
        Register now to see how Aeon Scheduler can help your business simplify scheduling,
        coordinate teams more efficiently, reduce manual planning, and keep meetings, bookings,
        and resources organized from one platform.
      </p>

      <p className="mt-2 text-xs text-neutral-500">
        By clicking Register, you agree to receive webinar-related communications and updates
        from Aeon Scheduler.
      </p>

      <Button
        type="submit"
        isPending={isSubmitting}
        className="mt-2 w-full rounded-full py-3 font-semibold text-white transition hover:opacity-95"
        style={{ backgroundColor: BRAND }}
        size="lg"
      >
        {isSubmitting ? "Reserving…" : "Reserve Your Spot"}
      </Button>
    </form>
  );
}
