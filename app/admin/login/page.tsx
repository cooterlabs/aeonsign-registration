import type { Metadata } from "next";
import { AdminLoginForm } from "@/components/admin/login-form";

export const metadata: Metadata = {
  title: "Admin login — Aeon Scheduler",
  description: "Sign in to view Aeon Scheduler Live Demo registrations.",
};

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[oklch(0.98_0_0)] px-4 py-16">
      <div className="w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
        <div className="border-b border-black/5 px-8 py-6 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="Aeon Scheduler" className="mx-auto h-10 w-auto" />
        </div>
        <div className="px-8 py-8">
          <h1 className="text-lg font-semibold text-neutral-900">Admin login</h1>
          <p className="mt-1 text-sm text-neutral-600">Sign in to view registrations.</p>
          <div className="mt-6">
            <AdminLoginForm />
          </div>
        </div>
      </div>
    </div>
  );
}
