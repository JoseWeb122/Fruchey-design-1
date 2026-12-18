import { useState } from "react";
import { Phone, Mail, ArrowUpRight, MapPin } from "lucide-react";
import { CONTACT } from "../data";
import { scrollToId } from "../lib/anim";
import { Wordmark, Modal } from "./ui";

const NAV = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "plans", label: "Maintenance Plans" },
  { id: "work", label: "Our Work" },
  { id: "about", label: "About Us" },
  { id: "contact", label: "Contact" },
];

const SERVICE_LINKS = [
  "Lawn Mowing",
  "Landscaping",
  "Mulching",
  "Lawn Treatments",
  "Seasonal Cleanup",
  "Snow Removal",
];

export default function Footer() {
  const [legal, setLegal] = useState<"privacy" | "terms" | null>(null);

  const go = (id: string) => scrollToId(id);

  return (
    <footer className="relative overflow-hidden bg-forest text-sage">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #F4F0E7 1px, transparent 1px), linear-gradient(to bottom, #F4F0E7 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 xl:px-12">
        {/* Statement */}
        <div className="grid gap-10 border-b border-ivory/15 py-16 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-6">
            <Wordmark tone="light" />
            <p className="mt-7 max-w-[20ch] font-display text-[clamp(1.7rem,3.4vw,2.7rem)] leading-[1.12] tracking-[-0.03em] text-ivory">
              Professional Property Care.{" "}
              <span className="italic text-brasslight">Through Every Season.</span>
            </p>
          </div>

          <div className="lg:col-span-6 lg:justify-self-end lg:pt-4">
            <p className="max-w-[42ch] text-[0.96rem] leading-[1.8] text-sage">
              Looking for a plan, a one-time project, or a second opinion on what your property
              needs? Reach the office directly — we answer our own phone.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                onClick={() => go("contact")}
                className="group inline-flex items-center gap-2.5 rounded-full bg-ivory px-6 py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-forest transition-colors duration-300 hover:bg-sand"
              >
                Get a Free Estimate
                <ArrowUpRight
                  size={14}
                  strokeWidth={2}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>
              <a
                href={CONTACT.phoneHref}
                className="inline-flex items-center gap-2.5 rounded-full border border-ivory/35 px-6 py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-ivory transition-colors duration-300 hover:bg-ivory/10"
              >
                <Phone size={14} strokeWidth={1.9} /> {CONTACT.phone}
              </a>
            </div>
          </div>
        </div>

        {/* Link columns */}
        <div className="grid gap-10 border-b border-ivory/15 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <nav aria-label="Footer">
            <p className="label text-brasslight">Navigate</p>
            <ul className="mt-5 space-y-3">
              {NAV.map((n) => (
                <li key={n.id}>
                  <button
                    onClick={() => go(n.id)}
                    className="text-[0.93rem] text-sage transition-colors duration-300 hover:text-ivory"
                  >
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="label text-brasslight">Services</p>
            <ul className="mt-5 space-y-3">
              {SERVICE_LINKS.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => go("services")}
                    className="text-left text-[0.93rem] text-sage transition-colors duration-300 hover:text-ivory"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label text-brasslight">Contact</p>
            <ul className="mt-5 space-y-3.5 text-[0.93rem]">
              <li>
                <a
                  href={CONTACT.phoneHref}
                  className="flex items-center gap-2.5 text-sage transition-colors hover:text-ivory"
                >
                  <Phone size={14} strokeWidth={1.8} className="text-ivory/60" />
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-start gap-2.5 break-all text-sage transition-colors hover:text-ivory"
                >
                  <Mail size={14} strokeWidth={1.8} className="mt-1 shrink-0 text-ivory/60" />
                  {CONTACT.email}
                </a>
              </li>
            </ul>
            <dl className="mt-5 space-y-2 border-t border-ivory/15 pt-4 text-[0.85rem]">
              {CONTACT.hours.map((h) => (
                <div key={h.day} className="flex items-baseline justify-between gap-3">
                  <dt className="text-sage/80">{h.day}</dt>
                  <dd className="tnum text-ivory">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <p className="label text-brasslight">Service Area</p>
            <p className="mt-5 flex items-start gap-2.5 text-[0.93rem] leading-[1.7] text-sage">
              <MapPin size={15} strokeWidth={1.7} className="mt-1 shrink-0 text-ivory/60" />
              Bluffton, Lima, Findlay &amp; Surrounding Communities.
            </p>
            <button
              onClick={() => go("area")}
              className="mt-5 inline-flex items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-ivory underline-offset-4 hover:underline"
            >
              Check availability <ArrowUpRight size={13} strokeWidth={2} />
            </button>
            <div className="mt-6 flex gap-2.5" aria-hidden="true">
              {["Instagram", "Facebook"].map((s) => (
                <span
                  key={s}
                  title={`${s} profile coming soon`}
                  className="grid h-9 w-9 place-items-center rounded-full border border-ivory/25 text-[0.6rem] font-bold uppercase tracking-widest text-ivory/50"
                >
                  {s[0]}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Legal */}
        <div className="flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.8rem] text-sage/75">
            &copy; {new Date().getFullYear()} Fruchey&rsquo;s 4 Seasons. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              onClick={() => setLegal("privacy")}
              className="text-[0.8rem] text-sage/75 underline-offset-4 transition-colors hover:text-ivory hover:underline"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => setLegal("terms")}
              className="text-[0.8rem] text-sage/75 underline-offset-4 transition-colors hover:text-ivory hover:underline"
            >
              Terms of Service
            </button>
            <span className="label-sm text-sage/50">Est. 2013</span>
          </div>
        </div>
      </div>

      <Modal
        open={legal !== null}
        onClose={() => setLegal(null)}
        titleId="legal-title"
        size="md"
      >
        <div className="max-h-[80vh] overflow-y-auto px-6 py-9 sm:px-10">
          <span className="label text-brass">Legal</span>
          <h3
            id="legal-title"
            className="mt-4 font-display text-[clamp(1.5rem,4vw,2.1rem)] leading-tight tracking-[-0.03em] text-forest"
          >
            {legal === "privacy" ? "Privacy Policy" : "Terms of Service"}
          </h3>

          {legal === "privacy" ? (
            <div className="mt-5 space-y-4 text-[0.92rem] leading-[1.8] text-charcoal/75">
              <p>
                Fruchey&rsquo;s 4 Seasons collects only the information you voluntarily provide
                through our estimate and inquiry forms — name, contact details, property address
                and a description of the services you are interested in.
              </p>
              <p>
                We use that information solely to respond to your request and to prepare an
                estimate. We do not sell or rent personal information to third parties.
              </p>
              <p>
                This website is a front-end demonstration: form submissions shown here are
                simulated in the browser and are not transmitted to any server.
              </p>
              <p>
                Questions about your information? Email{" "}
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-forest underline underline-offset-4"
                >
                  {CONTACT.email}
                </a>
                .
              </p>
            </div>
          ) : (
            <div className="mt-5 space-y-4 text-[0.92rem] leading-[1.8] text-charcoal/75">
              <p>
                Service scope, frequency and pricing are confirmed in writing before work begins.
                Maintenance plans described on this site are proposed package concepts and may be
                customized to the property.
              </p>
              <p>
                Recurring maintenance is billed separately from optional seasonal and additional
                services. Snow and ice management is subject to service availability and weather
                conditions.
              </p>
              <p>
                Cancellation and scheduling terms are provided with your written estimate. This
                page is a front-end prototype and does not process payments or contracts.
              </p>
            </div>
          )}

          <button
            onClick={() => setLegal(null)}
            className="mt-8 rounded-full border border-forest/25 px-7 py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-forest transition-colors hover:bg-forest hover:text-oat"
          >
            Close
          </button>
        </div>
      </Modal>
    </footer>
  );
}
