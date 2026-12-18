import { useMemo, useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { SERVICES, CATEGORIES, type Service } from "../data";
import { Reveal } from "../lib/anim";
import { SectionHead, Modal, PlateNo } from "./ui";

export default function Services({ onInquire }: { onInquire: (service: string) => void }) {
  const [cat, setCat] = useState<string>("All");
  const [active, setActive] = useState<Service | null>(null);

  const list = useMemo(
    () => (cat === "All" ? SERVICES : SERVICES.filter((s) => s.category === cat)),
    [cat]
  );

  return (
    <section id="services" className="relative scroll-mt-24 bg-oat py-24 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 xl:px-12">
        <SectionHead
          eyebrow="Service Index — Ten Disciplines"
          align="split"
          title={
            <>
              Complete Care for{" "}
              <span className="italic text-olive">Every Corner</span> of Your Property.
            </>
          }
          lede="Every service below can stand alone or be folded into a maintenance plan. Filter by discipline to find what your property needs this season."
        />

        {/* Category filters */}
        <Reveal delay={0.05}>
          <div
            role="tablist"
            aria-label="Filter services by category"
            className="mt-11 flex flex-wrap gap-2 border-t border-charcoal/12 pt-7"
          >
            {CATEGORIES.map((c) => {
              const on = cat === c;
              const count =
                c === "All" ? SERVICES.length : SERVICES.filter((s) => s.category === c).length;
              return (
                <button
                  key={c}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setCat(c)}
                  className={`group inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-[0.79rem] font-semibold uppercase tracking-[0.09em] transition-all duration-400 ${
                    on
                      ? "border-forest bg-forest text-oat"
                      : "border-charcoal/18 text-charcoal/65 hover:border-forest/50 hover:text-forest"
                  }`}
                >
                  {c}
                  <span className={`tnum text-[0.68rem] ${on ? "text-sage" : "text-charcoal/65"}`}>
                    {String(count).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Cards */}
        <div key={cat} className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {list.map((s, i) => {
            const featured = i === 0;
            return (
              <Reveal
                key={s.id}
                delay={Math.min(i, 5) * 0.06}
                className={featured ? "sm:col-span-2 lg:col-span-2" : ""}
              >
                <article
                  className={`group flex h-full flex-col overflow-hidden rounded-[14px] border border-charcoal/12 bg-ivory transition-all duration-500 hover:-translate-y-1 hover:border-forest/30 hover:shadow-[0_36px_70px_-46px_rgba(37,44,39,0.7)] ${
                    featured ? "lg:flex-row" : ""
                  }`}
                >
                  <div
                    className={`relative overflow-hidden bg-sand ${
                      featured ? "lg:w-[54%]" : ""
                    }`}
                  >
                    <img
                      src={s.image}
                      alt={s.title}
                      loading="lazy"
                      decoding="async"
                      className={`w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.07] ${
                        featured
                          ? "aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[320px]"
                          : "aspect-[4/3]"
                      }`}
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                    <span className="label-sm absolute left-4 top-4 rounded-full bg-oat/92 px-3 py-1.5 text-forest backdrop-blur-sm">
                      {s.category}
                    </span>
                  </div>

                  <div
                    className={`flex flex-1 flex-col p-6 sm:p-7 ${
                      featured ? "lg:justify-center lg:p-9" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="label text-brass tnum">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="h-px flex-1 bg-charcoal/12" />
                    </div>

                    <h3
                      className={`mt-4 font-display leading-[1.1] tracking-[-0.025em] text-forest ${
                        featured
                          ? "text-[clamp(1.55rem,2.6vw,2.2rem)]"
                          : "text-[clamp(1.3rem,2vw,1.55rem)]"
                      }`}
                    >
                      {s.title}
                    </h3>

                    <p
                      className={`mt-3 text-[0.92rem] leading-[1.72] text-charcoal/65 ${
                        featured ? "max-w-[46ch] lg:text-[0.97rem]" : ""
                      }`}
                    >
                      {s.blurb}
                    </p>

                    <button
                      onClick={() => setActive(s)}
                      className="mt-6 inline-flex items-center gap-2 self-start text-[0.76rem] font-semibold uppercase tracking-[0.11em] text-forest"
                    >
                      Learn More
                      <span className="relative grid h-7 w-7 place-items-center rounded-full border border-forest/30 transition-colors duration-400 group-hover:bg-forest group-hover:text-oat">
                        <Plus size={13} strokeWidth={2} className="transition-transform duration-500 group-hover:rotate-90" />
                      </span>
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {list.length === 0 && (
          <p className="mt-16 text-center text-charcoal/60">
            No services in this category yet — try another filter.
          </p>
        )}
      </div>

      {/* Service detail modal */}
      <Modal
        open={!!active}
        onClose={() => setActive(null)}
        titleId="svc-modal-title"
        size="lg"
        closeClass="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full border border-charcoal/15 bg-oat/90 text-forest backdrop-blur-sm transition hover:bg-oat"
      >
        {active && (
          <div className="max-h-[86vh] overflow-y-auto">
            <div className="relative h-48 w-full overflow-hidden bg-sand sm:h-60">
              <img
                src={active.image}
                alt={active.title}
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/25 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-5 left-6 right-6">
                <PlateNo
                  n={String(SERVICES.findIndex((x) => x.id === active.id) + 1).padStart(2, "0")}
                  tone="light"
                />
                <span className="label ml-3 text-sage">{active.category}</span>
                <h3
                  id="svc-modal-title"
                  className="mt-2 font-display text-[clamp(1.6rem,4vw,2.4rem)] leading-[1.05] tracking-[-0.03em] text-ivory"
                >
                  {active.title}
                </h3>
              </div>
            </div>

            <div className="px-6 py-8 sm:px-10 sm:py-9">
              <p className="max-w-[62ch] text-[1rem] leading-[1.8] text-charcoal/75">
                {active.detail}
              </p>

              <p className="label mt-8 text-olive">What This Includes</p>
              <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {active.points.map((p) => (
                  <li
                    key={p}
                    className="flex items-start gap-3 border-b border-charcoal/10 pb-3 text-[0.9rem] leading-[1.6] text-charcoal/75"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-olive" />
                    {p}
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={() => {
                    const t = active.title;
                    setActive(null);
                    window.setTimeout(() => onInquire(t), 320);
                  }}
                  className="group inline-flex flex-1 items-center justify-center gap-2.5 rounded-full bg-forest px-6 py-4 text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-oat transition-colors duration-300 hover:bg-charcoal"
                >
                  Inquire About This Service
                  <ArrowUpRight
                    size={15}
                    strokeWidth={2}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </button>
                <button
                  onClick={() => setActive(null)}
                  className="rounded-full border border-charcoal/20 px-6 py-4 text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-charcoal/70 transition-colors duration-300 hover:border-forest hover:text-forest"
                >
                  Back to Services
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>

      <style>{`@keyframes svcIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}
