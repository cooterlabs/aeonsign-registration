import type { Metadata } from "next";
import { RegistrationForm } from "@/components/registration-form";
import { EventCountdown } from "@/components/event-countdown";
import { EVENT, eventDateBadge, formatEventTime } from "@/lib/event";

export const metadata: Metadata = {
  title: `Register — ${EVENT.topic}`,
  description: `Register for ${EVENT.topic}, live on ${formatEventTime(EVENT.displayTimeZone)}.`,
};

const BRAND = "#127a66";

export default function HomePage() {
  const { month, day, weekday, time } = eventDateBadge(EVENT.displayTimeZone);

  return (
    <div className="min-h-screen bg-[oklch(0.98_0_0)]">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
          <header className="border-b border-black/5 px-8 py-6">
            <a href="https://aeonscheduler.com" target="_blank" rel="noopener noreferrer">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.svg" alt="Aeon Scheduler" className="h-10 w-auto" />
            </a>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr]">
            <section className="px-8 py-8 lg:pr-12">
              <h1 className="text-2xl font-bold leading-tight text-neutral-900 md:text-3xl">
                Aeon Scheduler Live Demo — Simplify Scheduling. Coordinate Teams. Save Time.
              </h1>
              <p className="mt-6 text-neutral-700">Hi there,</p>
              <p className="mt-3 leading-relaxed text-neutral-700">
                Join the Aeon Scheduler team for a live product demonstration and discover how to
                simplify scheduling, bookings, and team coordination with one intelligent
                scheduling platform.
              </p>
              <p className="mt-3 leading-relaxed text-neutral-700">
                From managing meetings and appointments to coordinating team availability and
                resource allocation, see how Aeon Scheduler helps businesses reduce scheduling
                conflicts, automate bookings, and keep teams aligned from a single workspace. The
                platform is designed to make scheduling faster, more organized, and easier for
                growing teams.
              </p>

              <div className="mt-6">
                <p className="font-semibold text-neutral-900">What you&apos;ll learn in this live demo</p>
                <ul className="mt-2 list-disc space-y-1 pl-6 text-neutral-700">
                  <li>Create and manage meetings, appointments, and bookings in minutes</li>
                  <li>View team availability in one centralized scheduling dashboard</li>
                  <li>Eliminate scheduling conflicts with automated calendar coordination</li>
                  <li>Manage resources, meeting rooms, and team assignments efficiently</li>
                  <li>Receive real-time notifications, reminders, and schedule updates</li>
                  <li>Improve collaboration with shared calendars and booking workflows</li>
                  <li>Ask questions during a live Q&amp;A with the Aeon Scheduler team</li>
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 overflow-hidden rounded-lg text-center ring-1 ring-black/5">
                    <div
                      className="py-1 text-xs font-semibold text-white"
                      style={{ backgroundColor: BRAND }}
                    >
                      {month}
                    </div>
                    <div className="bg-white py-2 text-2xl font-bold text-neutral-900">{day}</div>
                  </div>
                  <div>
                    <div className="font-semibold text-neutral-900">{weekday}</div>
                    <div className="text-sm text-neutral-600">{time}</div>
                  </div>
                </div>
              </div>

              <EventCountdown targetIso={EVENT.startUtc} />
            </section>

            <section className="border-t border-black/5 bg-[oklch(0.985_0.002_247)] px-8 py-8 lg:border-t-0 lg:border-l">
              <h2 className="text-lg font-semibold text-neutral-900">Webinar Registration</h2>
              <p className="mt-1 text-sm text-neutral-600">
                Please fill in your details to reserve your spot.
              </p>
              <RegistrationForm />
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
