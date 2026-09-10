import type { Metadata } from "next";
import { verifySession } from "@/lib/dal";
import { listRegistrations } from "@/lib/db";
import { logout } from "@/app/admin/actions";
import { SubmissionsTable } from "@/components/admin/submissions-table";
import { EVENT } from "@/lib/event";

export const metadata: Metadata = {
  title: "Registrations — Aeon Scheduler Admin",
  description: `View everyone registered for the ${EVENT.topic}.`,
};

export default async function AdminPage() {
  await verifySession();
  const registrations = await listRegistrations();

  return (
    <div className="min-h-screen bg-[oklch(0.98_0_0)]">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
          <header className="flex items-center justify-between border-b border-black/5 px-8 py-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="Aeon Scheduler" className="h-10 w-auto" />
            <form action={logout}>
              <button
                type="submit"
                className="rounded-full border border-neutral-300 px-4 py-2 text-sm font-semibold text-neutral-700 transition hover:bg-neutral-50"
              >
                Sign out
              </button>
            </form>
          </header>

          <div className="px-8 py-8">
            <h1 className="text-xl font-bold text-neutral-900">Registrations</h1>
            <p className="mt-1 text-sm text-neutral-600">
              {registrations.length} {registrations.length === 1 ? "person" : "people"} registered
              for the {EVENT.topic}
            </p>

            <div className="mt-6">
              {registrations.length === 0 ? (
                <p className="rounded-lg border border-dashed border-neutral-300 px-4 py-10 text-center text-sm text-neutral-500">
                  No registrations yet.
                </p>
              ) : (
                <SubmissionsTable registrations={registrations} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
