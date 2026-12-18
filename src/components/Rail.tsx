import { useEffect, useState } from "react";
import { SECTIONS } from "../data";
import { scrollToId } from "../lib/anim";

/**
 * The bound spine of the folio: a fixed deep-forest margin rail carrying
 * roman-numeral section ticks. Only on large screens; content is offset to match.
 */
export default function Rail() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.1, 0.5, 1] }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <aside
      aria-label="Section navigation"
      className="fixed left-0 top-0 z-40 hidden h-screen w-[72px] flex-col items-center justify-between border-r border-black/20 bg-forest py-6 lg:flex"
    >
      <span className="vertical-label label-sm rotate-180 text-sage/80 select-none">
        Fruchey&rsquo;s&nbsp;4&nbsp;Seasons
      </span>

      <nav className="flex flex-col items-center gap-1">
        {SECTIONS.map((s) => {
          const on = active === s.id;
          return (
            <button
              key={s.id}
              onClick={() => scrollToId(s.id)}
              title={s.label}
              aria-label={`Go to ${s.label}`}
              aria-current={on ? "true" : undefined}
              className="group flex h-8 w-10 items-center justify-center"
            >
              <span
                className={`tnum font-display text-[0.78rem] leading-none transition-colors duration-300 ${
                  on ? "text-brasslight" : "text-sage/45 group-hover:text-ivory"
                }`}
              >
                {s.numeral}
              </span>
              <span
                className={`ml-1 h-px transition-all duration-300 ${
                  on ? "w-3 bg-brasslight" : "w-1.5 bg-sage/30 group-hover:w-3 group-hover:bg-sage"
                }`}
              />
            </button>
          );
        })}
      </nav>

      <span className="vertical-label label-sm rotate-180 text-sage/60 tnum select-none">
        Est.&nbsp;2013
      </span>
    </aside>
  );
}
