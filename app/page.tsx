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
            <a href="https://aeonsign.com" target="_blank" rel="noopener noreferrer">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.png" alt="Aeon Sign" className="h-10 w-auto" />
            </a>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr]">
            <section className="px-8 py-8 lg:pr-12">
              <h1 className="text-2xl font-bold leading-tight text-neutral-900 md:text-3xl">
                Aeon Sign Live Demo — Sign Documents in Seconds
              </h1>
              <p className="mt-6 text-neutral-700">Hi there,</p>
              <p className="mt-3 leading-relaxed text-neutral-700">
                Join the Aeon Sign team for a live walkthrough of the modern way to send, sign,
                and manage business documents — streamline approvals, automate signing
                workflows, and securely store agreements in one platform.
              </p>
              <p className="mt-3 leading-relaxed text-neutral-700">
                See how teams across 25+ industries process 1M+ documents every month and reduce
                turnaround time by up to 70%.
              </p>

              <div className="mt-6">
                <p className="font-semibold text-neutral-900">What this session covers</p>
                <ul className="mt-2 list-disc space-y-1 pl-6 text-neutral-700">
                  <li>Upload, add signers, and send in seconds</li>
                  <li>Automated workflows and multi-party signing</li>
                  <li>Real-time tracking, notifications, and audit logs</li>
                  <li>Enterprise-grade security (eSign Act &amp; UETA compliant)</li>
                  <li>Integrations with HR, CRM, and cloud storage</li>
                  <li>Live Q&amp;A with the Aeon Sign team</li>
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
              <RegistrationForm />
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
