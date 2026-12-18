import { useLayoutEffect, useRef, useState } from "react";
import { Check, ChevronDown, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PLANS, BILLING, type Plan } from "../data";
import { Reveal, gsap, reducedMotion } from "../lib/anim";
import { SectionHead, Modal } from "./ui";
import { Field, inputCls, selectCls, Chip } from "./FormBits";

type Errors = Record<string, string>;

const emptyInquiry = {
  name: "",
  email: "",
  phone: "",
  address: "",
  propertyType: "",
  frequency: "",
  notes: "",
};

export default function Plans() {
  const [billing, setBilling] = useState<string>("seasonal");
  const [expanded, setExpanded] = useState<string | null>("complete");
  const [selected, setSelected] = useState<Plan | null>(null);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ ...emptyInquiry });
  const [errors, setErrors] = useState<Errors>({});
  const billingNote = BILLING.find((b) => b.id === billing)?.note ?? "";

  const openPlan = (p: Plan) => {
    setSelected(p);
    setSent(false);
    setSending(false);
    setForm({ ...emptyInquiry });
    setErrors({});
  };

  const close = () => setSelected(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    const err: Errors = {};
    if (form.name.trim().length < 2) err.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
      err.email = "Enter a valid email address.";
    if (form.phone.replace(/\D/g, "").length < 10)
      err.phone = "Enter a 10-digit phone number.";
    if (form.address.trim().length < 6) err.address = "Enter the property address.";
    if (!form.propertyType) err.propertyType = "Select a property type.";
    if (!form.frequency) err.frequency = "Select a desired frequency.";
    setErrors(err);
    if (Object.keys(err).length) return;

    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 1400);
  };

  return (
    <section id="plans" className="relative scroll-mt-24 overflow-hidden bg-ivory py-24 sm:py-28 lg:py-36">
      {/* quiet sage wash behind the plates */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[46%] bg-gradient-to-b from-sage/25 to-transparent"
      />

      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 xl:px-12">
        <SectionHead
          eyebrow="Simplify Your Property Care"
          align="split"
          title={
            <>
              Beautiful Outdoors.{" "}
              <span className="italic text-olive">Without the Constant Planning.</span>
            </>
          }
          lede="Keep your property looking its best with a maintenance plan designed around your needs. Choose the level of care that works for your property and enjoy a more consistent, hassle-free approach to outdoor maintenance."
        />

        {/* Billing-frequency selector */}
        <Reveal delay={0.06}>
          <div className="mt-12 flex flex-col gap-5 border-y border-charcoal/12 py-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <span className="label mr-2 text-olive">Billing Frequency</span>
              <div
                role="radiogroup"
                aria-label="Billing frequency"
                className="inline-flex flex-wrap gap-1 rounded-full border border-charcoal/15 bg-oat p-1"
              >
                {BILLING.map((b) => {
                  const on = billing === b.id;
                  return (
                    <button
                      key={b.id}
                      role="radio"
                      aria-checked={on}
                      onClick={() => setBilling(b.id)}
                      className={`relative rounded-full px-5 py-2.5 text-[0.78rem] font-semibold uppercase tracking-[0.09em] transition-all duration-400 ${
                        on ? "text-oat" : "text-charcoal/60 hover:text-forest"
                      }`}
                    >
                      {on && (
                        <span className="absolute inset-0 rounded-full bg-forest" aria-hidden="true" />
                      )}
                      <span className="relative">{b.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            <p className="max-w-[42ch] text-[0.82rem] leading-relaxed text-charcoal/70">
              <span className="text-brass">●</span> {billingNote} — demonstration option only;
              billing arrangements are confirmed with your customized estimate.
            </p>
          </div>
        </Reveal>

        {/* The three plates */}
        <div className="mt-14 grid gap-6 lg:mt-16 lg:grid-cols-3 lg:items-start lg:gap-7">
          {PLANS.map((p, i) => {
            const hero = p.id === "complete";
            const open = expanded === p.id;
            return (
              <Reveal
                key={p.id}
                delay={i * 0.09}
                className={hero ? "lg:-mt-10" : ""}
              >
                <article
                  className={`flex h-full flex-col rounded-[14px] p-7 sm:p-8 transition-shadow duration-500 ${
                    hero
                      ? "bg-forest text-ivory shadow-[0_40px_80px_-45px_rgba(41,71,53,0.85)] ring-1 ring-brasslight/45"
                      : "border border-charcoal/12 bg-oat text-charcoal shadow-[0_24px_60px_-48px_rgba(37,44,39,0.7)] hover:shadow-[0_34px_70px_-45px_rgba(37,44,39,0.6)]"
                  }`}
                >
                  <header className="flex items-start justify-between gap-3">
                    <span className={`label ${hero ? "text-brasslight" : "text-brass"}`}>
                      Plate&nbsp;{p.plate}
                    </span>
                    {hero && (
                      <span className="label-sm rounded-full border border-sage/40 px-3 py-1.5 text-sage">
                        Most Requested
                      </span>
                    )}
                  </header>

                  <h3
                    className={`mt-6 font-display text-[clamp(1.6rem,2.4vw,2.15rem)] leading-[1.05] tracking-[-0.025em] ${
                      hero ? "text-ivory" : "text-forest"
                    }`}
                  >
                    {p.name}
                  </h3>
                  <p
                    className={`mt-3 text-[0.9rem] leading-[1.7] ${
                      hero ? "text-sage" : "text-charcoal/60"
                    } italic`}
                  >
                    {p.audience}
                  </p>

                  <div
                    className={`mt-6 rounded-[10px] border px-4 py-4 ${
                      hero ? "border-sage/30 bg-ivory/5" : "border-charcoal/15 bg-ivory"
                    }`}
                  >
                    <p className={`label-sm ${hero ? "text-sage" : "text-olive"}`}>
                      Investment
                    </p>
                    <p
                      className={`mt-2 font-display text-[1.28rem] leading-tight tracking-[-0.01em] ${
                        hero ? "text-ivory" : "text-forest"
                      }`}
                    >
                      Request Custom Pricing
                    </p>
                    <p className={`mt-1.5 text-[0.76rem] ${hero ? "text-sage/90" : "text-charcoal/65"}`}>
                      Billed {BILLING.find((b) => b.id === billing)?.label.toLowerCase()} ·
                      customized per property
                    </p>
                  </div>

                  {/* Included — recurring maintenance */}
                  <p className={`label mt-7 ${hero ? "text-sage" : "text-olive"}`}>
                    Recurring Maintenance
                  </p>
                  <ul className={`mt-3 border-t ${hero ? "border-ivory/15" : "border-charcoal/12"}`}>
                    {p.included.map((f) => (
                      <li
                        key={f}
                        className={`flex items-start gap-3 border-b py-3 text-[0.89rem] leading-[1.55] ${
                          hero ? "border-ivory/15 text-ivory/90" : "border-charcoal/12 text-charcoal/80"
                        }`}
                      >
                        <Check
                          size={14}
                          strokeWidth={2.2}
                          className={`mt-1 shrink-0 ${hero ? "text-brasslight" : "text-olive"}`}
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Expandable — optional / seasonal add-ons */}
                  <button
                    onClick={() => setExpanded(open ? null : p.id)}
                    aria-expanded={open}
                    className={`mt-5 flex w-full items-center justify-between gap-3 rounded-[10px] border px-4 py-3 text-left text-[0.78rem] font-semibold uppercase tracking-[0.09em] transition-colors duration-300 ${
                      hero
                        ? "border-ivory/25 text-ivory hover:bg-ivory/10"
                        : "border-charcoal/15 text-forest hover:bg-sage/20"
                    }`}
                  >
                    What&rsquo;s Included?
                    <ChevronDown
                      size={15}
                      strokeWidth={2}
                      className={`transition-transform duration-400 ${open ? "rotate-180" : ""}`}
                    />
                  </button>

                  <div
                    className={`grid transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                      open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pt-5">
                        <p className={`label ${hero ? "text-sage" : "text-olive"}`}>
                          Optional &amp; Seasonal Add-Ons
                        </p>
                        <ul className="mt-3 space-y-2">
                          {p.optional.map((o) => (
                            <li
                              key={o}
                              className={`flex items-start gap-3 text-[0.87rem] leading-[1.55] ${
                                hero ? "text-sage" : "text-charcoal/65"
                              }`}
                            >
                              <span
                                className={`mt-2 h-1 w-1 shrink-0 rounded-full ${
                                  hero ? "bg-brasslight" : "bg-olive"
                                }`}
                              />
                              {o}
                            </li>
                          ))}
                        </ul>
                        <p
                          className={`mt-4 text-[0.75rem] leading-relaxed ${
                            hero ? "text-sage/90" : "text-charcoal/65"
                          }`}
                        >
                          Not automatically included — quoted separately and added only if you
                          want them.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto pt-8">
                    <button
                      onClick={() => openPlan(p)}
                      className={`group flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-4 text-[0.79rem] font-semibold uppercase tracking-[0.1em] transition-all duration-300 ${
                        hero
                          ? "bg-ivory text-forest hover:bg-sand"
                          : "bg-forest text-oat hover:bg-charcoal"
                      }`}
                    >
                      Choose This Plan
                      <ArrowUpRight
                        size={15}
                        strokeWidth={2}
                        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </button>
                    <button
                      onClick={() => setExpanded(open ? null : p.id)}
                      className={`mt-3 w-full py-2 text-[0.76rem] font-semibold uppercase tracking-[0.1em] underline-offset-4 transition ${
                        hero ? "text-sage hover:text-ivory" : "text-olive hover:text-forest"
                      } underline`}
                    >
                      {p.cta}
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-12 max-w-[70ch] text-center text-[0.82rem] leading-relaxed text-charcoal/70">
            Plans above are proposed package concepts, not fixed contracts. Every property is
            different — scope, frequency and pricing are confirmed after we see your site.
            Recurring maintenance is billed separately from optional seasonal and additional
            services.
          </p>
        </Reveal>
      </div>

      {/* ---------------- Plan inquiry modal ---------------- */}
      <Modal open={!!selected} onClose={close} titleId="plan-modal-title" size="md">
        {selected && (
          <div className="max-h-[86vh] overflow-y-auto px-6 py-8 sm:px-10 sm:py-10">
            {sent ? (
              <PlanConfirmation plan={selected} onClose={close} />
            ) : (
              <>
                <span className="label text-brass">Plate {selected.plate}</span>
                <h3
                  id="plan-modal-title"
                  className="mt-4 font-display text-[clamp(1.7rem,4vw,2.4rem)] leading-[1.05] tracking-[-0.03em] text-forest"
                >
                  {selected.name}
                </h3>
                <p className="mt-3 max-w-[52ch] text-[0.93rem] leading-[1.75] text-charcoal/70">
                  Tell us about your property and we&rsquo;ll follow up with a customized
                  maintenance estimate for this plan.
                </p>

                <form onSubmit={submit} noValidate className="mt-8 grid gap-6 sm:grid-cols-2">
                  <Field label="Name" htmlFor="pn" error={errors.name} required>
                    <input
                      id="pn"
                      className={inputCls}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Jane Doe"
                      autoComplete="name"
                    />
                  </Field>
                  <Field label="Email" htmlFor="pe" error={errors.email} required>
                    <input
                      id="pe"
                      type="email"
                      className={inputCls}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="jane@email.com"
                      autoComplete="email"
                    />
                  </Field>
                  <Field label="Phone" htmlFor="pp" error={errors.phone} required>
                    <input
                      id="pp"
                      type="tel"
                      className={inputCls}
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="419.555.0123"
                      autoComplete="tel"
                    />
                  </Field>
                  <Field label="Property Address" htmlFor="pa" error={errors.address} required>
                    <input
                      id="pa"
                      className={inputCls}
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      placeholder="Street, city, ZIP"
                      autoComplete="street-address"
                    />
                  </Field>
                  <Field label="Property Type" htmlFor="pt" error={errors.propertyType} required>
                    <select
                      id="pt"
                      className={selectCls}
                      value={form.propertyType}
                      onChange={(e) => setForm({ ...form, propertyType: e.target.value })}
                    >
                      <option value="">Select…</option>
                      <option>Residential</option>
                      <option>Commercial</option>
                    </select>
                  </Field>
                  <Field label="Desired Service Frequency" htmlFor="pf" error={errors.frequency} required>
                    <select
                      id="pf"
                      className={selectCls}
                      value={form.frequency}
                      onChange={(e) => setForm({ ...form, frequency: e.target.value })}
                    >
                      <option value="">Select…</option>
                      <option>Weekly</option>
                      <option>Bi-weekly</option>
                      <option>Monthly</option>
                      <option>Seasonal (spring &amp; fall)</option>
                      <option>Custom schedule</option>
                    </select>
                  </Field>
                  <Field
                    label="Additional Requirements"
                    htmlFor="pnotes"
                    className="sm:col-span-2"
                    hint="optional"
                  >
                    <textarea
                      id="pnotes"
                      rows={3}
                      className={`${inputCls} resize-none`}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="Gate codes, pets, trouble spots, preferred days…"
                    />
                  </Field>

                  <div className="sm:col-span-2">
                    <div className="mb-6 flex flex-wrap gap-2">
                      {["Monthly", "Seasonal", "Custom"].map((f) => (
                        <Chip
                          key={f}
                          active={form.notes.includes(`[billing:${f}]`)}
                          onClick={() =>
                            setForm({
                              ...form,
                              notes: form.notes.includes(`[billing:${f}]`)
                                ? form.notes.replace(`[billing:${f}]`, "").trim()
                                : `${form.notes} [billing:${f}]`.trim(),
                            })
                          }
                        >
                          {f} billing
                        </Chip>
                      ))}
                    </div>
                    <button
                      type="submit"
                      disabled={sending}
                      className="group flex w-full items-center justify-center gap-2.5 rounded-full bg-forest px-6 py-4 text-[0.79rem] font-semibold uppercase tracking-[0.1em] text-oat transition-all duration-300 hover:bg-charcoal disabled:cursor-wait disabled:opacity-70"
                    >
                      {sending ? (
                        <>
                          <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-oat/40 border-t-oat" />
                          Sending…
                        </>
                      ) : (
                        <>
                          Submit Inquiry
                          <ArrowUpRight
                            size={15}
                            strokeWidth={2}
                            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                          />
                        </>
                      )}
                    </button>
                    <p className="mt-3 text-center text-[0.72rem] text-charcoal/65">
                      Front-end prototype — no information is transmitted.
                    </p>
                  </div>
                </form>
              </>
            )}
          </div>
        )}
      </Modal>
    </section>
  );
}

function PlanConfirmation({ plan, onClose }: { plan: Plan; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (reducedMotion()) return;
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-cin]"),
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power3.out", delay: 0.12 }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="py-4 text-center">
      <div data-cin className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-forest text-oat">
        <CheckCircle2 size={26} strokeWidth={1.5} />
      </div>
      <span data-cin className="label mt-7 block text-brass">
        Inquiry Received
      </span>
      <h3
        data-cin
        id="plan-modal-title"
        className="mx-auto mt-4 max-w-[22ch] font-display text-[clamp(1.6rem,4vw,2.3rem)] leading-[1.08] tracking-[-0.03em] text-forest"
      >
        Thank you — we&rsquo;ll be in touch about your {plan.short} Care plan.
      </h3>
      <p data-cin className="mx-auto mt-5 max-w-[50ch] text-[0.94rem] leading-[1.8] text-charcoal/70">
        A member of the Fruchey&rsquo;s 4 Seasons team will follow up to discuss your property and
        prepare a customized maintenance estimate. Expect a response during business hours,
        Monday&ndash;Friday, 8&nbsp;AM&ndash;6&nbsp;PM.
      </p>
      <dl
        data-cin
        className="mx-auto mt-8 grid max-w-md gap-px overflow-hidden rounded-[10px] border border-charcoal/12 bg-charcoal/10 text-left"
      >
        <div className="flex items-baseline justify-between gap-4 bg-ivory px-5 py-3.5">
          <dt className="label-sm text-olive">Plan</dt>
          <dd className="text-[0.9rem] font-medium text-forest">{plan.name}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 bg-ivory px-5 py-3.5">
          <dt className="label-sm text-olive">Pricing</dt>
          <dd className="text-[0.9rem] font-medium text-forest">Custom quote</dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 bg-ivory px-5 py-3.5">
          <dt className="label-sm text-olive">Response</dt>
          <dd className="text-[0.9rem] font-medium text-forest">1&ndash;2 business days</dd>
        </div>
      </dl>
      <button
        onClick={onClose}
        className="mt-8 rounded-full border border-forest/25 px-7 py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-forest transition-colors duration-300 hover:bg-forest hover:text-oat"
      >
        Back to Plans
      </button>
    </div>
  );
}
