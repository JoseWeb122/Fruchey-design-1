import { Reveal } from "../lib/anim";
import { SectionHead } from "./ui";

const FEATURES = [
  {
    n: "01",
    title: "Established Experience",
    body: "Proudly serving customers since 2013.",
  },
  {
    n: "02",
    title: "Personal Attention",
    body: "A team committed to understanding each property's needs.",
  },
  {
    n: "03",
    title: "Residential & Commercial",
    body: "Solutions for homeowners and businesses.",
  },
  {
    n: "04",
    title: "Service & Commitment",
    body: "Built around communication, reliability, and quality.",
  },
];

export default function Why() {
  return (
    <section className="relative overflow-hidden bg-oat py-24 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 xl:px-12">
        <div className="grid gap-x-14 gap-y-12 lg:grid-cols-12 lg:items-center">
          {/* Cinematic plate — bleeds left */}
          <Reveal className="lg:col-span-6">
            <figure className="relative">
              <div className="overflow-hidden bg-sand lg:-ml-[3vw]">
                <img
                  src="images/hero.jpg"
                  alt="A wide view of a professionally maintained property with mature trees, striped turf and foundation plantings"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover object-[35%_60%] lg:aspect-[5/6]"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-forest/35 via-transparent to-transparent"
              />
              <figcaption className="label-sm mt-3 text-olive">
                Plate ix — A property under year-round care
              </figcaption>
            </figure>
          </Reveal>

          {/* Editorial column */}
          <div className="lg:col-span-6">
            <SectionHead
              eyebrow="Why Fruchey's 4 Seasons"
              title={
                <>
                  Reliable People. Beautiful Results.{" "}
                  <span className="italic text-olive">Lasting Relationships.</span>
                </>
              }
            />

            <div className="mt-11 grid gap-x-10 sm:grid-cols-2">
              {FEATURES.map((f, i) => (
                <Reveal key={f.n} delay={i * 0.07}>
                  <div className="border-t border-charcoal/15 py-6">
                    <span className="label tnum text-brass">{f.n}</span>
                    <h3 className="mt-3 font-display text-[1.3rem] leading-tight tracking-[-0.02em] text-forest">
                      {f.title}
                    </h3>
                    <p className="mt-2 text-[0.92rem] leading-[1.7] text-charcoal/65">{f.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
