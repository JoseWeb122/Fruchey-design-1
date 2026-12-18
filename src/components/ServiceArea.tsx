import { useState } from "react";
import { MapPin, Check } from "lucide-react";
import { TOWNS, CONTACT } from "../data";
import { Reveal } from "../lib/anim";
import { SectionHead, Modal } from "./ui";
import { Field, inputCls } from "./FormBits";

function CountyMap() {
  return (
    <svg
      viewBox="0 0 600 420"
      role="img"
      aria-label="Stylised map of northwest Ohio showing the seven communities served: Bluffton, Columbus Grove, Lima, Beaverdam, Cairo, Ada and Findlay"
      className="h-auto w-full"
    >
      <defs>
        <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M30 0H0V30" fill="none" stroke="#294735" strokeWidth="0.4" opacity="0.13" />
        </pattern>
        <radialGradient id="halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#294735" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#294735" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="600" height="420" fill="#DCD4C5" />
      <rect width="600" height="420" fill="url(#grid)" />

      {/* county / district outline */}
      <path
        d="M52 60 L548 44 L566 210 L520 386 L86 396 L44 236 Z"
        fill="#F4F0E7"
        stroke="#294735"
        strokeWidth="1.2"
        opacity="0.9"
      />

      {/* highways */}
      <path d="M96 20 L96 404" stroke="#687B5D" strokeWidth="2.4" opacity="0.55" />
      <path d="M20 189 L584 178" stroke="#687B5D" strokeWidth="2.4" opacity="0.55" />
      <path d="M20 300 L560 96" stroke="#82977B" strokeWidth="1.6" strokeDasharray="7 6" opacity="0.7" />
      <path d="M330 30 L372 400" stroke="#82977B" strokeWidth="1.6" strokeDasharray="7 6" opacity="0.7" />

      {/* service halo around the home base */}
      <circle cx="310" cy="221" r="150" fill="url(#halo)" />

      {TOWNS.map((t) => (
        <g key={t.name}>
          {t.hq && (
            <circle
              cx={t.x}
              cy={t.y}
              r="13"
              fill="none"
              stroke="#8A6533"
              strokeWidth="1.4"
              opacity="0.9"
            />
          )}
          <circle
            cx={t.x}
            cy={t.y}
            r={t.hq ? 6 : 4.4}
            fill={t.hq ? "#294735" : "#687B5D"}
            stroke="#F4F0E7"
            strokeWidth="1.6"
          />
          <text
            x={t.x}
            y={t.hq ? t.y - 24 : t.y + 24}
            textAnchor="middle"
            fontFamily="Manrope, sans-serif"
            fontSize={t.hq ? 13 : 11.5}
            fontWeight={t.hq ? 700 : 600}
            letterSpacing={t.hq ? 1.6 : 1.1}
            fill="#252C27"
          >
            {t.name.toUpperCase()}
          </text>
          {t.hq && (
            <text
              x={t.x}
              y={t.y - 42}
              textAnchor="middle"
              fontFamily="Manrope, sans-serif"
              fontSize="10"
              fontWeight="700"
              letterSpacing="2.4"
              fill="#8A6533"
            >
              HOME BASE
            </text>
          )}
        </g>
      ))}

      <text
        x="30"
        y="402"
        fontFamily="Manrope, sans-serif"
        fontSize="10"
        fontWeight="700"
        letterSpacing="2.6"
        fill="#252C27"
      >
        NORTHWEST OHIO — SERVICE REGION
      </text>
    </svg>
  );
}

export default function ServiceArea() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [zip, setZip] = useState("");
  const [address, setAddress] = useState("");
  const [errors, setErrors] = useState<{ zip?: string; address?: string }>({});

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err: typeof errors = {};
    if (!/^\d{5}$/.test(zip.trim())) err.zip = "Enter a valid 5-digit ZIP code.";
    if (address.trim().length < 6) err.address = "Enter the property street address.";
    setErrors(err);
    if (Object.keys(err).length) return;
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 1300);
  };

  const close = () => {
    setOpen(false);
    window.setTimeout(() => {
      setSent(false);
      setZip("");
      setAddress("");
      setErrors({});
    }, 400);
  };

  return (
    <section id="area" className="relative scroll-mt-24 bg-ivory py-24 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 xl:px-12">
        <div className="grid gap-x-14 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead
              eyebrow="Service Area"
              title={
                <>
                  Local Care.{" "}
                  <span className="italic text-olive">Right Around</span> the Corner.
                </>
              }
              lede="We are a northwest Ohio company. Being close means shorter routes, steadier schedules and a crew that knows the properties it looks after."
            />

            <Reveal delay={0.06}>
              <ul className="mt-10 border-t border-charcoal/12">
                {TOWNS.map((t) => (
                  <li
                    key={t.name}
                    className="group flex items-center justify-between gap-4 border-b border-charcoal/12 py-4 transition-colors duration-400 hover:bg-oat"
                  >
                    <span className="flex items-center gap-4">
                      <MapPin
                        size={15}
                        strokeWidth={1.7}
                        className={t.hq ? "text-brass" : "text-olive"}
                      />
                      <span className="font-display text-[1.2rem] tracking-[-0.01em] text-forest">
                        {t.name}
                      </span>
                    </span>
                    <span className="label-sm text-charcoal/65">
                      {t.hq ? "Ohio" : "Surrounding"}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <button
                onClick={() => setOpen(true)}
                className="mt-9 rounded-full bg-forest px-7 py-4 text-[0.79rem] font-semibold uppercase tracking-[0.1em] text-oat transition-colors duration-300 hover:bg-charcoal"
              >
                Check Service Availability
              </button>
            </Reveal>
          </div>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="overflow-hidden rounded-[14px] border border-charcoal/12 bg-sand shadow-[0_30px_70px_-50px_rgba(37,44,39,0.7)]">
              <div className="flex items-center justify-between gap-4 border-b border-charcoal/12 bg-oat px-5 py-4">
                <span className="label text-olive">Fig. 8 — Coverage</span>
                    <span className="label-sm tnum text-charcoal/65">7 communities</span>
              </div>
              <CountyMap />
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-charcoal/12 bg-oat px-5 py-4 text-[0.75rem] text-charcoal/60">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-forest" /> Home base
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-olive" /> Served community
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-px w-6 bg-olive" /> Primary routes
                </span>
              </div>
            </div>
            <p className="mt-4 text-[0.78rem] leading-relaxed text-charcoal/65">
              Map is a schematic illustration of the communities we serve, not a navigation or
              boundary reference.
            </p>
          </Reveal>
        </div>
      </div>

      <Modal open={open} onClose={close} titleId="area-modal-title">
        <div className="max-h-[86vh] overflow-y-auto px-6 py-9 sm:px-10">
          {sent ? (
            <div className="py-6 text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-forest text-oat">
                <Check size={26} strokeWidth={1.6} />
              </div>
              <h3
                id="area-modal-title"
                className="mx-auto mt-7 max-w-[24ch] font-display text-[clamp(1.5rem,4vw,2.15rem)] leading-[1.1] tracking-[-0.03em] text-forest"
              >
                Thanks — let&rsquo;s confirm your location.
              </h3>
              <p className="mx-auto mt-5 max-w-[48ch] text-[0.94rem] leading-[1.8] text-charcoal/70">
                We&rsquo;ve noted <strong className="text-forest">{zip}</strong> and{" "}
                <strong className="text-forest">{address}</strong>. Route availability is
                confirmed by a person, not a database — our team will let you know when we follow
                up about your estimate.
              </p>
              <p className="label mt-7 text-olive">
                {CONTACT.phone} · {CONTACT.email}
              </p>
              <button
                onClick={close}
                className="mt-8 rounded-full border border-forest/25 px-7 py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-forest transition-colors duration-300 hover:bg-forest hover:text-oat"
              >
                Close
              </button>
            </div>
          ) : (
            <>
              <span className="label text-brass">Availability</span>
              <h3
                id="area-modal-title"
                className="mt-4 font-display text-[clamp(1.6rem,4vw,2.3rem)] leading-[1.06] tracking-[-0.03em] text-forest"
              >
                Are you on our route?
              </h3>
              <p className="mt-3 max-w-[52ch] text-[0.93rem] leading-[1.75] text-charcoal/70">
                Enter your ZIP and address and we&rsquo;ll check it against our current service
                schedule.
              </p>
              <form onSubmit={submit} noValidate className="mt-8 grid gap-6">
                <Field label="ZIP Code" htmlFor="azip" error={errors.zip} required>
                  <input
                    id="azip"
                    inputMode="numeric"
                    maxLength={5}
                    className={inputCls}
                    value={zip}
                    onChange={(e) => setZip(e.target.value.replace(/\D/g, ""))}
                    placeholder="45817"
                    autoComplete="postal-code"
                  />
                </Field>
                <Field label="Property Address" htmlFor="aaddr" error={errors.address} required>
                  <input
                    id="aaddr"
                    className={inputCls}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street, city"
                    autoComplete="street-address"
                  />
                </Field>
                <button
                  type="submit"
                  disabled={sending}
                  className="mt-1 rounded-full bg-forest px-6 py-4 text-[0.79rem] font-semibold uppercase tracking-[0.1em] text-oat transition-colors duration-300 hover:bg-charcoal disabled:cursor-wait disabled:opacity-70"
                >
                  {sending ? "Checking…" : "Check Availability"}
                </button>
                <p className="text-[0.73rem] text-charcoal/65">
                  Front-end demonstration — this does not perform a live location lookup.
                </p>
              </form>
            </>
          )}
        </div>
      </Modal>
    </section>
  );
}
