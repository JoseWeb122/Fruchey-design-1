import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { GALLERY, GALLERY_CATS } from "../data";
import { Reveal } from "../lib/anim";
import { SectionHead, Modal } from "./ui";

/* Row 1: 5+3+4 = 12 · Row 2: 4+4+4 = 12 — an asymmetric plate rhythm */
const LAYOUT = [
  "col-span-2 lg:col-span-5 aspect-[4/3]",
  "col-span-1 lg:col-span-3 aspect-[4/5]",
  "col-span-1 lg:col-span-4 aspect-[16/15]",
  "col-span-2 lg:col-span-4 aspect-[4/3]",
  "col-span-1 lg:col-span-4 aspect-[4/3]",
  "col-span-1 lg:col-span-4 aspect-[4/3]",
];

export default function Work() {
  const [cat, setCat] = useState("All");
  const [index, setIndex] = useState<number | null>(null);

  const list = useMemo(
    () => (cat === "All" ? GALLERY : GALLERY.filter((g) => g.cat === cat)),
    [cat]
  );

  const step = (dir: number) =>
    setIndex((i) => (i === null ? null : (i + dir + list.length) % list.length));

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const current = index !== null ? list[index] : null;

  return (
    <section id="work" className="relative scroll-mt-24 bg-ivory py-24 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 xl:px-12">
        <SectionHead
          eyebrow="Plates — Selected Work"
          align="split"
          title={
            <>
              See the Difference{" "}
              <span className="italic text-olive">Professional Care</span> Makes.
            </>
          }
          lede="A visual record of mowing routes, bed installations, stone work and seasonal turnovers across the properties we look after."
        />

        <Reveal delay={0.05}>
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="mt-11 flex flex-wrap gap-2 border-t border-charcoal/12 pt-7"
          >
            {GALLERY_CATS.map((c) => {
              const on = cat === c;
              return (
                <button
                  key={c}
                  role="tab"
                  aria-selected={on}
                  onClick={() => {
                    setCat(c);
                    setIndex(null);
                  }}
                  className={`rounded-full border px-5 py-2.5 text-[0.79rem] font-semibold uppercase tracking-[0.09em] transition-all duration-400 ${
                    on
                      ? "border-forest bg-forest text-oat"
                      : "border-charcoal/18 text-charcoal/65 hover:border-forest/50 hover:text-forest"
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Asymmetric plate grid — spans sum to 12 per row */}
        <div className="mt-9 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12">
          {list.map((g, i) => (
            <Reveal
              key={`${cat}-${g.id}`}
              delay={Math.min(i, 6) * 0.05}
              className={LAYOUT[i % LAYOUT.length]}
            >
              <button
                onClick={() => setIndex(i)}
                aria-label={`Open image: ${g.title}`}
                className="group relative block h-full w-full overflow-hidden rounded-[10px] bg-sand"
              >
                <img
                  src={g.image}
                  alt={g.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[1.3s] ease-out group-hover:scale-[1.06]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <span className="absolute inset-x-0 bottom-0 translate-y-3 p-4 text-left opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="label-sm block text-brasslight">{g.cat}</span>
                  <span className="mt-1.5 block font-display text-[1rem] leading-tight text-ivory">
                    {g.title}
                  </span>
                </span>
                <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-oat/90 text-forest opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                  <Expand size={14} strokeWidth={1.8} />
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 max-w-[70ch] text-[0.78rem] leading-relaxed text-charcoal/60">
          Plates shown are illustrative of the categories of work performed. Photography may
          include representative imagery of comparable properties.
        </p>
      </div>

      {/* Lightbox */}
      <Modal
        open={current !== null}
        onClose={() => setIndex(null)}
        titleId="lb-title"
        size="lg"
        closeClass="absolute right-3 top-3 z-20 grid h-10 w-10 place-items-center rounded-full border border-ivory/45 bg-charcoal/55 text-ivory backdrop-blur-sm transition hover:bg-charcoal"
      >
        {current && (
          <div className="relative">
            <div className="relative overflow-hidden rounded-t-[2px] bg-charcoal">
              <img
                key={current.id}
                src={current.image}
                alt={current.title}
                className="max-h-[64vh] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/85 to-transparent p-5 pt-16">
                <span className="label text-brasslight">{current.cat}</span>
                <h3
                  id="lb-title"
                  className="mt-2 font-display text-[clamp(1.25rem,3vw,1.8rem)] leading-tight text-ivory"
                >
                  {current.title}
                </h3>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
              <button
                onClick={() => step(-1)}
                className="group inline-flex items-center gap-2 text-[0.76rem] font-semibold uppercase tracking-[0.1em] text-charcoal/70 transition-colors hover:text-forest"
              >
                <ChevronLeft size={16} strokeWidth={2} className="transition-transform group-hover:-translate-x-1" />
                Previous
              </button>
              <span className="label tnum text-olive">
                {String((index ?? 0) + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")}
              </span>
              <button
                onClick={() => step(1)}
                className="group inline-flex items-center gap-2 text-[0.76rem] font-semibold uppercase tracking-[0.1em] text-charcoal/70 transition-colors hover:text-forest"
              >
                Next
                <ChevronRight size={16} strokeWidth={2} className="transition-transform group-hover:translate-x-1" />
              </button>
            </div>

          </div>
        )}
      </Modal>
    </section>
  );
}
