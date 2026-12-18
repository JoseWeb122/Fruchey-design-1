import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TESTIMONIALS } from "../data";
import { Reveal, reducedMotion } from "../lib/anim";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = (n: number) => setI((n + TESTIMONIALS.length) % TESTIMONIALS.length);

  useEffect(() => {
    if (paused || reducedMotion()) return;
    const t = window.setInterval(() => setI((v) => (v + 1) % TESTIMONIALS.length), 7500);
    return () => window.clearInterval(t);
  }, [paused]);

  const t = TESTIMONIALS[i];

  return (
    <section
      id="testimonials"
      className="relative scroll-mt-24 overflow-hidden bg-sage/30 py-24 sm:py-28 lg:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 xl:px-12">
        <div className="flex items-center gap-4 text-olive">
          <span className="label text-forest">In Their Words</span>
          <span className="h-px max-w-[7rem] flex-1 bg-forest/20" />
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[auto_1fr] lg:gap-16">
          {/* Oversized quotation mark */}
          <Reveal className="hidden lg:block">
            <span
              aria-hidden="true"
              className="block select-none font-display text-[14rem] leading-[0.7] text-forest/25"
            >
              &ldquo;
            </span>
          </Reveal>

          <Reveal delay={0.06}>
            <figure aria-live="polite" className="relative min-h-[19rem] sm:min-h-[16rem]">
              <blockquote
                key={i}
                className="animate-[quoteIn_.7s_cubic-bezier(0.22,1,0.36,1)] font-display text-[clamp(1.4rem,3.1vw,2.5rem)] leading-[1.32] tracking-[-0.02em] text-forest"
              >
                <span className="lg:hidden" aria-hidden="true">
                  &ldquo;
                </span>
                {t.quote}
                <span aria-hidden="true">&rdquo;</span>
              </blockquote>

              <figcaption className="mt-8 flex items-center gap-4">
                <span className="h-px w-10 bg-brass" />
                <span className="label text-charcoal">{t.name}</span>
                <span className="text-[0.78rem] italic text-olive">Verified customer</span>
              </figcaption>
            </figure>

            {/* Controls */}
            <div className="mt-9 flex items-center justify-between gap-6 border-t border-forest/15 pt-6">
              <div className="flex items-center gap-3" role="tablist" aria-label="Testimonials">
                {TESTIMONIALS.map((x, n) => (
                  <button
                    key={x.name}
                    role="tab"
                    aria-selected={n === i}
                    aria-label={`Show testimonial from ${x.name}`}
                    onClick={() => go(n)}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      n === i ? "w-10 bg-forest" : "w-4 bg-forest/25 hover:bg-forest/50"
                    }`}
                  />
                ))}
                <span className="label tnum ml-3 text-olive">
                  {String(i + 1).padStart(2, "0")} / {String(TESTIMONIALS.length).padStart(2, "0")}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => go(i - 1)}
                  aria-label="Previous testimonial"
                  className="grid h-11 w-11 place-items-center rounded-full border border-forest/25 text-forest transition-colors duration-300 hover:bg-forest hover:text-oat"
                >
                  <ArrowLeft size={16} strokeWidth={1.8} />
                </button>
                <button
                  onClick={() => go(i + 1)}
                  aria-label="Next testimonial"
                  className="grid h-11 w-11 place-items-center rounded-full border border-forest/25 text-forest transition-colors duration-300 hover:bg-forest hover:text-oat"
                >
                  <ArrowRight size={16} strokeWidth={1.8} />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <style>{`@keyframes quoteIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}
