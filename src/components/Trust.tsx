import { Reveal } from "../lib/anim";
import { SectionHead } from "./ui";

const PILLARS = [
  {
    n: "01",
    title: "Dependable Service",
    body: "Consistent property care and dependable scheduling.",
  },
  {
    n: "02",
    title: "Attention to Detail",
    body: "Every lawn, landscape bed, and outdoor space receives thoughtful attention.",
  },
  {
    n: "03",
    title: "Residential & Commercial",
    body: "Flexible outdoor maintenance for properties of different sizes and needs.",
  },
];

const FIGURES = [
  { value: "2013", label: "Established" },
  { value: "4 Seasons", label: "Year-Round Property Care" },
  { value: "Residential & Commercial", label: "Property Solutions" },
];

export default function Trust() {
  return (
    <section id="about" className="relative scroll-mt-24 bg-oat py-24 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 xl:px-12">
        <div className="grid gap-x-14 gap-y-14 lg:grid-cols-12">
          {/* Editorial column */}
          <div className="lg:col-span-5">
            <SectionHead
              eyebrow="The Fruchey's Difference"
              title={
                <>
                  More Than Lawn Care.{" "}
                  <span className="italic text-olive">A Commitment</span> to Your Property.
                </>
              }
            />

            <Reveal delay={0.05}>
              <p className="mt-7 max-w-[52ch] text-[1.02rem] leading-[1.85] text-charcoal/75">
                Since 2013, Fruchey&rsquo;s 4 Seasons has helped homeowners and businesses
                maintain beautiful, well-cared-for outdoor spaces. Our team believes in reliable
                service, clear communication, and quality work that makes a difference.
              </p>
            </Reveal>

            <ul className="mt-12 border-t border-charcoal/12">
              {PILLARS.map((p, i) => (
                <Reveal as="li" key={p.n} delay={i * 0.07}>
                  <div className="group grid grid-cols-[auto_1fr] gap-x-6 border-b border-charcoal/12 py-7 transition-colors duration-500 hover:bg-ivory">
                    <span className="label tnum pt-1.5 text-brass">{p.n}</span>
                    <div>
                      <h3 className="font-display text-[1.35rem] leading-tight tracking-[-0.02em] text-forest">
                        {p.title}
                      </h3>
                      <p className="mt-2 max-w-[44ch] text-[0.94rem] leading-[1.75] text-charcoal/65">
                        {p.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          {/* Asymmetric plate composition — bleeds right */}
          <div className="lg:col-span-7 lg:pt-4">
            <Reveal>
              <figure className="relative">
                <div className="overflow-hidden bg-sand">
                  <img
                    src="images/trust-main.jpg"
                    alt="A freshly installed landscape bed of dark mulch, trimmed boxwood and sandstone edging beside a walkway"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover object-center transition-transform duration-[1.4s] ease-out hover:scale-[1.03] sm:aspect-[5/4] lg:aspect-[4/5] lg:-mr-[3vw]"
                  />
                </div>
                <figcaption className="label-sm mt-3 text-olive">
                  Plate ii.a — Foundation bed, edge cut and mulched
                </figcaption>
              </figure>
            </Reveal>

            <div className="mt-5 flex items-start gap-4 sm:gap-5 lg:-ml-10">
              <Reveal delay={0.08} className="w-[56%] shrink-0">
                <figure>
                  <div className="overflow-hidden bg-sand">
                    <img
                      src="images/trust-a.jpg"
                      alt="A crisp mowing line where freshly cut turf meets a clean concrete walkway"
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-[1.4s] ease-out hover:scale-[1.04]"
                    />
                  </div>
                  <figcaption className="label-sm mt-3 text-olive">Plate ii.b — Edge detail</figcaption>
                </figure>
              </Reveal>

              <Reveal delay={0.16} className="w-[44%] shrink-0 lg:mt-16">
                <figure>
                  <div className="overflow-hidden bg-sand">
                    <img
                      src="images/trust-b.jpg"
                      alt="Mixed river rock landscape bed bordered by a clean spade-cut turf edge"
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-[1.4s] ease-out hover:scale-[1.04]"
                    />
                  </div>
                  <figcaption className="label-sm mt-3 text-olive">Plate ii.c — Stone bed</figcaption>
                </figure>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Numerical highlights */}
        <div className="mt-20 grid gap-px overflow-hidden border-t border-charcoal/15 sm:grid-cols-3 lg:mt-28">
          {FIGURES.map((f, i) => (
            <Reveal key={f.value} delay={i * 0.08}>
              <div className="border-b border-charcoal/12 py-8 sm:border-b-0 sm:py-10 sm:pr-8">
                <p
                  className={`tnum font-display leading-[0.95] tracking-[-0.03em] text-forest ${
                    f.value.length > 12
                      ? "text-[clamp(1.5rem,3vw,2.35rem)]"
                      : "text-[clamp(2.4rem,5vw,3.9rem)]"
                  }`}
                >
                  {f.value}
                </p>
                <p className="label mt-4 text-olive">{f.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
