import { useLayoutEffect, useRef } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { gsap, MaskLines, reducedMotion, scrollToId } from "../lib/anim";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = reducedMotion();

    const ctx = gsap.context(() => {
      const img = el.querySelector("[data-hero-img]");
      const scrim = el.querySelector("[data-hero-scrim]");
      const fades = el.querySelectorAll("[data-fade]");
      const rule = el.querySelector("[data-hero-rule]");

      if (reduce) {
        gsap.set([img, scrim, fades, rule], { opacity: 1, clearProps: "clipPath" });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // cinematic mask wipe upward over the plate
      tl.fromTo(
        img,
        { clipPath: "inset(100% 0% 0% 0%)", scale: 1.14 },
        { clipPath: "inset(0% 0% 0% 0%)", scale: 1.04, duration: 1.6, ease: "power3.inOut" },
        0
      )
        .fromTo(scrim, { opacity: 0 }, { opacity: 1, duration: 1.2 }, 0.35)
        .fromTo(fades, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.1 }, 0.85)
        .fromTo(rule, { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "power2.inOut" }, 1.1);

      // slow drift while the hero is in view (parallax, no scroll-jacking)
      gsap.to(img, {
        yPercent: 9,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={root}
      aria-label="Fruchey's 4 Seasons — property care through every season"
      className="relative min-h-[100svh] w-full overflow-hidden bg-forest"
    >
      {/* Plate */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          data-hero-img
          src="images/hero.jpg"
          alt="A meticulously maintained residential property with striped turf, mature trees and professional foundation landscaping"
          className="h-[112%] w-full object-cover object-[58%_center] will-change-transform"
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <div
        data-hero-scrim
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(100deg, rgba(23,38,29,0.86) 0%, rgba(31,48,38,0.62) 42%, rgba(41,71,53,0.30) 72%, rgba(37,44,39,0.42) 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-forest/70 to-transparent"
        aria-hidden="true"
      />

        {/* Content — hangs left of the measure */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1500px] flex-col justify-end px-5 pb-12 pt-28 sm:px-8 sm:pb-20 xl:px-12">
        <div className="max-w-[62rem] lg:-ml-1">
          <div data-fade className="flex items-center gap-4 text-sage">
            <span className="h-px w-10 bg-brasslight" />
            <span className="label text-sand">Property Care, Through Every Season</span>
          </div>

          <MaskLines
            delay={0.42}
            className="mt-6 font-display text-[clamp(2.25rem,7.2vw,6.6rem)] leading-[0.95] tracking-[-0.035em] text-ivory"
            lines={[
              <span key="1" className="block">
                Your Outdoor Space.
              </span>,
              <span key="2" className="block">
                Our <em className="italic text-sand">Year-Round</em> Commitment.
              </span>,
            ]}
          />

          <p
            data-fade
            className="mt-6 max-w-[54ch] text-[0.97rem] leading-[1.75] text-ivory/85 sm:mt-8 sm:text-[1.06rem]"
          >
            Beautiful lawns. Thoughtful landscaping. Dependable property care. Fruchey&rsquo;s 4
            Seasons brings professional outdoor maintenance and attention to detail to every
            property we serve.
          </p>

          <div data-hero-rule className="mt-7 h-px w-full max-w-[46rem] origin-left bg-ivory/25 sm:mt-10" />

          <div data-fade className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
            <button
              onClick={() => scrollToId("plans")}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-ivory px-7 py-4 text-[0.8rem] font-semibold uppercase tracking-[0.1em] text-forest transition-all duration-300 hover:bg-sand sm:justify-start"
            >
              Explore Maintenance Plans
              <ArrowUpRight
                size={15}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </button>
            <button
              onClick={() => scrollToId("contact")}
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-ivory/45 px-7 py-4 text-[0.8rem] font-semibold uppercase tracking-[0.1em] text-ivory transition-all duration-300 hover:border-ivory hover:bg-ivory/10 sm:justify-start"
            >
              Request a Free Estimate
            </button>
          </div>

          <div
            data-fade
            className="mt-7 flex flex-col gap-4 border-t border-ivory/15 pt-5 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:border-0 sm:pt-0"
          >
            <p className="label text-sand">
              Locally Trusted <span className="tnum">Since 2013</span>
            </p>
            <p className="flex items-start gap-2.5 text-[0.84rem] leading-relaxed text-ivory/70">
              <MapPin size={15} strokeWidth={1.6} className="mt-0.5 shrink-0 text-brasslight" />
              Serving Bluffton, Lima, Findlay &amp; Surrounding Communities.
            </p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollToId("about")}
        aria-label="Scroll to next section"
        className="absolute bottom-6 right-5 z-10 hidden items-center gap-3 text-ivory/70 transition hover:text-ivory sm:right-8 md:flex xl:right-12"
      >
        <span className="label-sm vertical-label rotate-180 text-sand/80">Scroll</span>
        <span className="relative block h-14 w-px overflow-hidden bg-ivory/25">
          <span className="absolute inset-x-0 top-0 h-5 animate-[scrolltick_2.2s_ease-in-out_infinite] bg-brasslight" />
        </span>
      </button>

      <style>{`@keyframes scrolltick{0%{transform:translateY(-140%)}60%{transform:translateY(280%)}100%{transform:translateY(280%)}}`}</style>
    </section>
  );
}
