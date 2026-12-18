import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Phone,
  Mail,
  Clock,
  Upload,
  X,
} from "lucide-react";
import { ESTIMATE_SERVICES, MAINTENANCE_PREFS, CONTACT } from "../data";
import { Reveal, gsap, reducedMotion } from "../lib/anim";
import { SectionHead } from "./ui";
import { Field, inputCls, selectCls, Chip } from "./FormBits";

type Errors = Record<string, string>;

const STEP_TITLES = ["Property Details", "Services Needed", "Maintenance Preferences", "Additional Information"];

const initial = {
  name: "",
  email: "",
  phone: "",
  address: "",
  zip: "",
  propertyType: "",
  services: [] as string[],
  prefs: [] as string[],
  size: "",
  startDate: "",
  comments: "",
};

export default function Estimate({ prefill = [] }: { prefill?: string[] }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ ...initial });
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [files, setFiles] = useState<string[]>([]);
  const firstRun = useRef(true);

  // external "inquire about this service" prefill
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    if (!prefill.length) return;
    const mapped = prefill.map((p) => {
      const hit = ESTIMATE_SERVICES.find((s) => s.toLowerCase() === p.toLowerCase());
      if (hit) return hit;
      if (/mulch|river rock|bed edg|shrub|bush/i.test(p)) return "Mulching";
      if (/snow|ice/i.test(p)) return "Snow removal";
      if (/gutter/i.test(p)) return "Gutter cleaning";
      if (/aerat/i.test(p)) return "Aeration and overseeding";
      if (/fertili/i.test(p)) return "Fertilization and weed prevention";
      if (/cleanup|spring|fall/i.test(p)) return "Spring and fall cleanup";
      if (/mow/i.test(p)) return "Lawn mowing";
      return "Other";
    });
    setForm((f) => ({ ...f, services: Array.from(new Set([...f.services, ...mapped])) }));
    setStep(1);
  }, [prefill]);

  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const toggle = (key: "services" | "prefs", v: string) =>
    setForm((f) => ({
      ...f,
      [key]: f[key].includes(v) ? f[key].filter((x) => x !== v) : [...f[key], v],
    }));

  const validate = (s: number): Errors => {
    const e: Errors = {};
    if (s === 0) {
      if (form.name.trim().length < 2) e.name = "Please enter your name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
        e.email = "Enter a valid email address.";
      if (form.phone.replace(/\D/g, "").length < 10) e.phone = "Enter a 10-digit phone number.";
      if (form.address.trim().length < 6) e.address = "Enter the property address.";
      if (!/^\d{5}$/.test(form.zip)) e.zip = "Enter a 5-digit ZIP code.";
      if (!form.propertyType) e.propertyType = "Select residential or commercial.";
    }
    if (s === 1 && form.services.length === 0)
      e.services = "Select at least one service you're interested in.";
    if (s === 2 && form.prefs.length === 0)
      e.prefs = "Choose a maintenance preference to continue.";
    return e;
  };

  const next = () => {
    const e = validate(step);
    setErrors(e);
    if (Object.keys(e).length) return;
    setStep((s) => Math.min(s + 1, 3));
    document.getElementById("estimate-form")?.scrollIntoView({ block: "start", behavior: reducedMotion() ? "auto" : "smooth" });
  };

  const back = () => {
    setErrors({});
    setStep((s) => Math.max(s - 1, 0));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setDone(true);
    }, 1600);
  };

  const restart = () => {
    setDone(false);
    setStep(0);
    setForm({ ...initial });
    setFiles([]);
    setErrors({});
  };

  const pct = ((step + 1) / 4) * 100;

  return (
    <section id="contact" className="relative scroll-mt-24 bg-oat py-24 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 xl:px-12">
        <SectionHead
          eyebrow="Free Estimate"
          align="split"
          title={
            <>
              Let&rsquo;s Make Your Property{" "}
              <span className="italic text-olive">Something to Be Proud Of.</span>
            </>
          }
          lede="Tell us a little about your property and the services you're looking for. Our team will be happy to discuss the right approach for your outdoor space."
        />

        <div className="mt-14 grid gap-x-14 gap-y-14 lg:grid-cols-12">
          {/* Contact rail */}
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="label text-olive">Direct Line</p>
              <a
                href={CONTACT.phoneHref}
                className="mt-4 block font-display text-[clamp(2rem,3.6vw,2.9rem)] leading-none tracking-[-0.03em] text-forest transition-colors hover:text-olive"
              >
                {CONTACT.phone}
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="mt-4 inline-block break-all text-[0.98rem] text-charcoal/75 underline-offset-4 hover:text-forest hover:underline"
              >
                {CONTACT.email}
              </a>

              <div className="mt-9 border-t border-charcoal/15 pt-6">
                <p className="label flex items-center gap-2.5 text-olive">
                  <Clock size={13} strokeWidth={1.8} /> Business Hours
                </p>
                <dl className="mt-4 space-y-2.5">
                  {CONTACT.hours.map((h) => (
                    <div
                      key={h.day}
                      className="flex items-baseline justify-between gap-4 border-b border-charcoal/10 pb-2.5 text-[0.9rem]"
                    >
                      <dt className="text-charcoal/70">{h.day}</dt>
                      <dd className="tnum font-medium text-forest">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-8 grid gap-3">
                <a
                  href={CONTACT.phoneHref}
                  className="group flex items-center gap-3 rounded-[10px] border border-charcoal/15 bg-ivory px-5 py-4 text-[0.88rem] text-charcoal/75 transition-colors hover:border-forest hover:text-forest"
                >
                  <Phone size={15} strokeWidth={1.7} className="text-olive" />
                  Call the office
                  <ArrowRight
                    size={14}
                    className="ml-auto transition-transform group-hover:translate-x-1"
                  />
                </a>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="group flex items-center gap-3 rounded-[10px] border border-charcoal/15 bg-ivory px-5 py-4 text-[0.88rem] text-charcoal/75 transition-colors hover:border-forest hover:text-forest"
                >
                  <Mail size={15} strokeWidth={1.7} className="text-olive" />
                  Email us
                  <ArrowRight
                    size={14}
                    className="ml-auto transition-transform group-hover:translate-x-1"
                  />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.08} className="lg:col-span-8">
            <div
              id="estimate-form"
              className="scroll-mt-28 rounded-[16px] border border-charcoal/12 bg-ivory p-6 shadow-[0_36px_80px_-60px_rgba(37,44,39,0.8)] sm:p-9 lg:p-11"
            >
              {done ? (
                <Success onRestart={restart} />
              ) : (
                <>
                  {/* progress */}
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="label tnum text-brass">
                        Step {String(step + 1).padStart(2, "0")} / 04
                      </p>
                      <h3 className="mt-3 font-display text-[clamp(1.5rem,3vw,2.15rem)] leading-tight tracking-[-0.03em] text-forest">
                        {STEP_TITLES[step]}
                      </h3>
                    </div>
                    <span className="hidden text-[0.78rem] italic text-olive sm:block">
                      {step === 0 && "Who & where"}
                      {step === 1 && "What you need"}
                      {step === 2 && "How often"}
                      {step === 3 && "The details"}
                    </span>
                  </div>

                  <div className="mt-5 h-[3px] w-full overflow-hidden rounded-full bg-sand">
                    <div
                      className="h-full rounded-full bg-forest transition-[width] duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <form onSubmit={submit} noValidate className="mt-9">
                    {step === 0 && (
                      <div className="grid gap-6 sm:grid-cols-2">
                        <Field label="Name" htmlFor="en" error={errors.name} required>
                          <input
                            id="en"
                            className={inputCls}
                            value={form.name}
                            onChange={(e) => set("name", e.target.value)}
                            placeholder="Jane Doe"
                            autoComplete="name"
                          />
                        </Field>
                        <Field label="Email" htmlFor="ee" error={errors.email} required>
                          <input
                            id="ee"
                            type="email"
                            className={inputCls}
                            value={form.email}
                            onChange={(e) => set("email", e.target.value)}
                            placeholder="jane@email.com"
                            autoComplete="email"
                          />
                        </Field>
                        <Field label="Phone" htmlFor="ep" error={errors.phone} required>
                          <input
                            id="ep"
                            type="tel"
                            className={inputCls}
                            value={form.phone}
                            onChange={(e) => set("phone", e.target.value)}
                            placeholder="419.555.0123"
                            autoComplete="tel"
                          />
                        </Field>
                        <Field label="ZIP Code" htmlFor="ez" error={errors.zip} required>
                          <input
                            id="ez"
                            inputMode="numeric"
                            maxLength={5}
                            className={inputCls}
                            value={form.zip}
                            onChange={(e) => set("zip", e.target.value.replace(/\D/g, ""))}
                            placeholder="45817"
                            autoComplete="postal-code"
                          />
                        </Field>
                        <Field
                          label="Property Address"
                          htmlFor="ea"
                          error={errors.address}
                          required
                          className="sm:col-span-2"
                        >
                          <input
                            id="ea"
                            className={inputCls}
                            value={form.address}
                            onChange={(e) => set("address", e.target.value)}
                            placeholder="Street, city, state"
                            autoComplete="street-address"
                          />
                        </Field>
                        <Field
                          label="Property Type"
                          htmlFor="etype"
                          error={errors.propertyType}
                          required
                          className="sm:col-span-2"
                        >
                          <select
                            id="etype"
                            className={selectCls}
                            value={form.propertyType}
                            onChange={(e) => set("propertyType", e.target.value)}
                          >
                            <option value="">Select…</option>
                            <option>Residential</option>
                            <option>Commercial</option>
                          </select>
                        </Field>
                      </div>
                    )}

                    {step === 1 && (
                      <div>
                        <p className="text-[0.92rem] leading-[1.7] text-charcoal/65">
                          Select everything that applies — you can choose more than one.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-2.5">
                          {ESTIMATE_SERVICES.map((s) => (
                            <Chip
                              key={s}
                              active={form.services.includes(s)}
                              onClick={() => toggle("services", s)}
                            >
                              {s}
                            </Chip>
                          ))}
                        </div>
                        {errors.services && (
                          <p role="alert" className="mt-4 text-[0.8rem] font-medium text-[#9c4b2f]">
                            {errors.services}
                          </p>
                        )}
                        <p className="mt-7 rounded-[10px] border border-charcoal/12 bg-oat px-5 py-4 text-[0.82rem] leading-relaxed text-charcoal/60">
                          Interested in a plan? Choose{" "}
                          <em className="not-italic font-semibold text-forest">
                            Subscription maintenance plan
                          </em>{" "}
                          and we&rsquo;ll walk you through Essential, Complete and Premium.
                        </p>
                      </div>
                    )}

                    {step === 2 && (
                      <div className="grid gap-3 sm:grid-cols-2">
                        {MAINTENANCE_PREFS.map((p) => {
                          const on = form.prefs.includes(p);
                          return (
                            <button
                              key={p}
                              type="button"
                              onClick={() => toggle("prefs", p)}
                              aria-pressed={on}
                              className={`flex items-start gap-3 rounded-[12px] border p-5 text-left transition-all duration-300 ${
                                on
                                  ? "border-forest bg-forest/5 shadow-[0_18px_40px_-34px_rgba(41,71,53,0.9)]"
                                  : "border-charcoal/15 hover:border-forest/40 hover:bg-oat"
                              }`}
                            >
                              <span
                                className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border transition ${
                                  on ? "border-forest bg-forest text-oat" : "border-charcoal/30"
                                }`}
                              >
                                {on && <Check size={12} strokeWidth={3} />}
                              </span>
                              <span>
                                <span className="block text-[0.97rem] font-medium text-forest">
                                  {p}
                                </span>
                                <span className="mt-1 block text-[0.8rem] leading-relaxed text-charcoal/70">
                                  {p === "One-time service" && "A single visit to catch up or finish a project."}
                                  {p === "Recurring maintenance" && "Scheduled visits through the growing season."}
                                  {p === "Seasonal service" && "Spring and fall turnover work."}
                                  {p === "Custom maintenance plan" && "A plan built around your property."}
                                </span>
                              </span>
                            </button>
                          );
                        })}
                        {errors.prefs && (
                          <p role="alert" className="sm:col-span-2 text-[0.8rem] font-medium text-[#9c4b2f]">
                            {errors.prefs}
                          </p>
                        )}
                      </div>
                    )}

                    {step === 3 && (
                      <div className="grid gap-6 sm:grid-cols-2">
                        <Field label="Property Size" htmlFor="esize" hint="optional">
                          <input
                            id="esize"
                            className={inputCls}
                            value={form.size}
                            onChange={(e) => set("size", e.target.value)}
                            placeholder="e.g. 0.4 acre, 12,000 sq ft"
                          />
                        </Field>
                        <Field label="Preferred Start Date" htmlFor="edate" hint="optional">
                          <input
                            id="edate"
                            type="date"
                            className={inputCls}
                            value={form.startDate}
                            onChange={(e) => set("startDate", e.target.value)}
                          />
                        </Field>
                        <Field
                          label="Additional Comments"
                          htmlFor="ecomments"
                          hint="optional"
                          className="sm:col-span-2"
                        >
                          <textarea
                            id="ecomments"
                            rows={4}
                            className={`${inputCls} resize-none`}
                            value={form.comments}
                            onChange={(e) => set("comments", e.target.value)}
                            placeholder="Tell us about trouble spots, access, pets, timing…"
                          />
                        </Field>

                        {/* Photo upload — visual prototype only */}
                        <div className="sm:col-span-2">
                          <p className="label-sm text-olive">Photos of your property</p>
                          <label className="mt-3 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-[12px] border border-dashed border-charcoal/30 bg-oat px-6 py-8 text-center transition-colors hover:border-forest hover:bg-sage/15">
                            <Upload size={20} strokeWidth={1.6} className="text-olive" />
                            <span className="text-[0.88rem] font-medium text-forest">
                              Drop photos here or browse
                            </span>
                            <span className="text-[0.76rem] text-charcoal/65">
                              JPG or PNG · prototype only, files are not uploaded
                            </span>
                            <input
                              type="file"
                              multiple
                              accept="image/*"
                              className="sr-only"
                              onChange={(e) =>
                                setFiles(
                                  Array.from(e.target.files ?? []).map((f) => f.name).slice(0, 6)
                                )
                              }
                            />
                          </label>
                          {files.length > 0 && (
                            <ul className="mt-3 flex flex-wrap gap-2">
                              {files.map((f) => (
                                <li
                                  key={f}
                                  className="flex items-center gap-2 rounded-full border border-charcoal/15 bg-ivory px-3 py-1.5 text-[0.76rem] text-charcoal/70"
                                >
                                  {f}
                                  <button
                                    type="button"
                                    aria-label={`Remove ${f}`}
                                    onClick={() => setFiles(files.filter((x) => x !== f))}
                                    className="text-charcoal/60 hover:text-forest"
                                  >
                                    <X size={12} strokeWidth={2} />
                                  </button>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    )}

                    {/* nav */}
                    <div className="mt-9 flex flex-col-reverse gap-3 border-t border-charcoal/12 pt-7 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="button"
                        onClick={back}
                        disabled={step === 0}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-charcoal/20 px-6 py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-charcoal/70 transition-colors duration-300 hover:border-forest hover:text-forest disabled:pointer-events-none disabled:opacity-35"
                      >
                        <ArrowLeft size={14} strokeWidth={2} /> Back
                      </button>

                      {step < 3 ? (
                        <button
                          type="button"
                          onClick={next}
                          className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-forest px-7 py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-oat transition-colors duration-300 hover:bg-charcoal"
                        >
                          Continue
                          <ArrowRight
                            size={14}
                            strokeWidth={2}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                          />
                        </button>
                      ) : (
                        <button
                          type="submit"
                          disabled={sending}
                          className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-forest px-7 py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-oat transition-colors duration-300 hover:bg-charcoal disabled:cursor-wait disabled:opacity-70"
                        >
                          {sending ? (
                            <>
                              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-oat/40 border-t-oat" />
                              Sending…
                            </>
                          ) : (
                            <>
                              Request My Free Estimate
                              <ArrowRight
                                size={14}
                                strokeWidth={2}
                                className="transition-transform duration-300 group-hover:translate-x-1"
                              />
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Success({ onRestart }: { onRestart: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion()) return;
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-s]"),
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power3.out", delay: 0.1 }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="py-6 text-center">
      <div data-s className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-forest text-oat">
        <CheckCircle2 size={26} strokeWidth={1.5} />
      </div>
      <span data-s className="label mt-7 block text-brass">
        Estimate Request Received
      </span>
      <h3
        data-s
        className="mx-auto mt-4 max-w-[24ch] font-display text-[clamp(1.7rem,4vw,2.6rem)] leading-[1.06] tracking-[-0.03em] text-forest"
      >
        Thank you — your property is on our list.
      </h3>
      <p data-s className="mx-auto mt-5 max-w-[54ch] text-[0.97rem] leading-[1.8] text-charcoal/70">
        A member of the Fruchey&rsquo;s 4 Seasons team will review what you&rsquo;ve shared and
        follow up to discuss the right approach for your outdoor space. Expect a response during
        business hours, Monday&ndash;Friday, 8&nbsp;AM&ndash;6&nbsp;PM.
      </p>

      <dl
        data-s
        className="mx-auto mt-9 grid max-w-lg gap-px overflow-hidden rounded-[12px] border border-charcoal/12 bg-charcoal/10 text-left"
      >
        {[
          ["Response window", "1–2 business days"],
          ["Next step", "A short walkthrough or call"],
          ["Estimate", "No cost, no obligation"],
        ].map(([k, v]) => (
          <div
            key={k}
            className="flex items-baseline justify-between gap-4 bg-ivory px-5 py-3.5"
          >
            <dt className="label-sm text-olive">{k}</dt>
            <dd className="text-[0.9rem] font-medium text-forest">{v}</dd>
          </div>
        ))}
      </dl>

      <div data-s className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <a
          href={CONTACT.phoneHref}
          className="rounded-full bg-forest px-7 py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-oat transition-colors hover:bg-charcoal"
        >
          Call {CONTACT.phone}
        </a>
        <button
          onClick={onRestart}
          className="rounded-full border border-forest/25 px-7 py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-forest transition-colors hover:bg-forest hover:text-oat"
        >
          Submit Another Property
        </button>
      </div>
    </div>
  );
}
