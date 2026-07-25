import type { Metadata } from "next";
import { Button } from "@heroui/react";
import { verifySession } from "@/lib/dal";
import { listRegistrations } from "@/lib/db";
import { logout } from "@/app/admin/actions";
import { SubmissionsTable } from "@/components/admin/submissions-table";

export const metadata: Metadata = {
  title: "Registrations — Aeon Sign Admin",
  description: "View everyone registered for the Aeon Sign Live Demo.",
};

export default async function AdminPage() {
  await verifySession();
  const registrations = await listRegistrations();

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-6 px-4 py-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Registrations</h1>
          <p className="text-sm text-muted">
            {registrations.length} {registrations.length === 1 ? "person" : "people"} registered
          </p>
        </div>
        <form action={logout}>
          <Button type="submit" variant="outline">
            Sign out
          </Button>
        </form>
      </div>

      {registrations.length === 0 ? (
        <p className="text-sm text-muted">No registrations yet.</p>
      ) : (
        <SubmissionsTable registrations={registrations} />
      )}
    </main>
  );
}
