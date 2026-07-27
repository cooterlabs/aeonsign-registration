import type { Metadata } from "next";
import Link from "next/link";
import { ConfettiBurst } from "@/components/confetti-burst";
import { EVENT, formatEventTime } from "@/lib/event";

export const metadata: Metadata = {
  title: `You're registered — ${EVENT.topic}`,
  description: "Your registration is confirmed. Check your inbox for the meeting details.",
};

const BRAND = "#127a66";

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string; email?: string }>;
}) {
  const { sent, email } = await searchParams;
  const emailSent = sent !== "0";
  const localTimeLabel = formatEventTime(EVENT.displayTimeZone);

  console.log("[SERVER:THANK-YOU] Page loaded", {
    email,
    emailSent,
    timestamp: new Date().toISOString(),
  });

  return (
    <div className="flex min-h-screen items-center justify-center bg-[oklch(0.98_0_0)] px-4 py-10">
      <ConfettiBurst />
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-black/5">
        <div
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-full"
          style={{ backgroundColor: "rgba(18, 122, 102, 0.12)" }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-8 w-8"
            style={{ color: BRAND }}
            aria-hidden="true"
          >
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <h1 className="mt-5 text-2xl font-bold text-neutral-900">You&apos;re registered!</h1>
        <p className="mt-2 text-neutral-600">
          Thanks for signing up for the {EVENT.topic}.
        </p>

        <div className="mt-6 rounded-xl bg-neutral-50 p-4 text-left text-sm text-neutral-700 ring-1 ring-black/5">
          <div>
            <span className="font-semibold text-neutral-900">When:</span> {localTimeLabel}
          </div>
          {email ? (
            <div className="mt-1 break-all">
              <span className="font-semibold text-neutral-900">Confirmation sent to:</span>{" "}
              {email}
            </div>
          ) : null}
        </div>

        {emailSent ? (
          <p className="mt-6 text-sm text-neutral-600">
            A confirmation email with the Zoom link and meeting details is on its way to your
            inbox. If you don&apos;t see it in a few minutes, check your spam folder.
          </p>
        ) : (
          <>
            <p className="mt-6 text-sm text-neutral-600">
              We couldn&apos;t send the confirmation email, but you&apos;re registered. Save the
              meeting details below.
            </p>
            <div className="mt-4 rounded-xl bg-neutral-50 p-4 text-left text-sm ring-1 ring-black/5">
              <p className="text-xs uppercase tracking-wide text-neutral-500">Meeting ID</p>
              <p className="mb-3 font-semibold text-neutral-900">{EVENT.meetingId}</p>
              <p className="text-xs uppercase tracking-wide text-neutral-500">Passcode</p>
              <p className="font-semibold text-neutral-900">{EVENT.passcode}</p>
            </div>
            <a
              href={EVENT.zoomJoinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 block w-full rounded-full px-6 py-2 text-center font-semibold text-white transition hover:opacity-95"
              style={{ backgroundColor: BRAND }}
            >
              Join Zoom Meeting
            </a>
          </>
        )}

        <Link
          href="/"
          className="mt-6 inline-block rounded-full px-6 py-2 font-semibold text-white transition hover:opacity-95"
          style={{ backgroundColor: BRAND }}
        >
          Register another attendee
        </Link>
      </div>
    </div>
  );
}
