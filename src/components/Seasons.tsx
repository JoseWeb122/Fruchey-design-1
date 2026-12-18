import { useState } from "react";
import { SEASONS } from "../data";
import { Reveal, scrollToId } from "../lib/anim";
import { SectionHead } from "./ui";

/**
 * The four-season folio band — four photographic panels that expand on
 * hover/focus, compressing and desaturating their neighbours.
 */
export default function Seasons() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="seasons"
      className="relative scroll-mt-24 overflow-hidden bg-forest py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 xl:px-12">
        <SectionHead
          eyebrow="The Folio — Four Seasons"
          align="split"
          tone="light"
          title={
            <>
              One Property. Every Season.{" "}
              <span className="italic text-brasslight">Thoughtful Care.</span>
            </>
          }
          lede="Our name is a scheduling principle. Each season changes what a property needs — here is how the work moves through the year."
        />

        <Reveal delay={0.08}>
          <div
            className="mt-12 flex flex-col gap-3 lg:h-[660px] lg:flex-row lg:gap-4"
            onMouseLeave={() => setActive(0)}
          >
            {SEASONS.map((s, i) => {
              const on = active === i;
              return (
                <div
                  key={s.id}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`group relative overflow-hidden rounded-[14px] transition-all duration-[800ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
                    on ? "h-[400px] lg:h-auto lg:flex-[2.4]" : "h-[104px] lg:h-auto lg:flex-1"
                  }`}
                >
                  <img
                    src={s.image}
                    alt={`${s.name} property care`}
                    loading="lazy"
                    decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1100ms] ease-out ${
                      on ? "scale-100 saturate-100" : "scale-105 saturate-[0.35] brightness-[0.72]"
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 transition-opacity duration-700 ${
                      on
                        ? "bg-gradient-to-t from-charcoal/92 via-charcoal/40 to-charcoal/10 opacity-100"
                        : "bg-charcoal/55 opacity-100"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    aria-expanded={on}
                    aria-label={`${s.name} — ${s.tagline}. Show this season's services.`}
                    className="absolute inset-0 z-10 h-full w-full cursor-pointer"
                  />

                  <div className="pointer-events-none absolute inset-0 z-20 flex h-full w-full flex-col justify-end p-5 text-left sm:p-6 lg:p-7">
                    <span className="label tnum text-brasslight">
                      {String(i + 1).padStart(2, "0")} — {s.name}
                    </span>

                    <span
                      className={`mt-2 block font-display leading-[1.02] tracking-[-0.03em] text-ivory transition-all duration-700 ${
                        on
                          ? "text-[clamp(1.8rem,3.2vw,2.9rem)] opacity-100"
                          : "text-[clamp(1.3rem,2vw,1.7rem)] opacity-90"
                      }`}
                    >
                      {s.name}
                    </span>

                    <div
                      className={`overflow-hidden transition-all duration-700 ${
                        on ? "mt-2 max-h-[22rem] opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="text-[0.86rem] italic text-sand">{s.tagline}</div>
                      <ul className="mt-4 border-t border-ivory/25">
                        {s.services.map((srv) => (
                          <li
                            key={srv}
                            className="flex items-center gap-3 border-b border-ivory/15 py-2.5 text-[0.87rem] text-ivory/85"
                          >
                            <span className="h-1 w-1 shrink-0 rounded-full bg-brasslight" />
                            {srv}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {!on && (
                      <span className="mt-3 hidden text-[0.8rem] italic text-sand/85 lg:block">
                        {s.tagline}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-9 flex flex-col gap-4 border-t border-ivory/15 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[56ch] text-[0.92rem] leading-[1.75] text-sage">
              Hover or tap a season to see the work that belongs to it. Availability of any
              individual service depends on conditions and scheduling.
            </p>
            <button
              onClick={() => scrollToId("plans")}
              className="shrink-0 rounded-full border border-ivory/40 px-6 py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-ivory transition-colors duration-300 hover:bg-ivory hover:text-forest"
            >
              Build a Year-Round Plan
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
