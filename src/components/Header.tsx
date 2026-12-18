import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { scrollToId, gsap, reducedMotion } from "../lib/anim";
import { Wordmark } from "./ui";
import { CONTACT } from "../data";

const NAV = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "plans", label: "Maintenance Plans" },
  { id: "work", label: "Our Work" },
  { id: "about", label: "About Us" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 64);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const v = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (v) setActive(v.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.2, 0.6] }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  // mobile sheet animation
  useEffect(() => {
    const p = panelRef.current;
    if (!p) return;
    const items = p.querySelectorAll("[data-mlink]");
    if (open) {
      document.body.style.overflow = "hidden";
      if (!reducedMotion()) {
        gsap.fromTo(p, { yPercent: -100 }, { yPercent: 0, duration: 0.5, ease: "power3.inOut" });
        gsap.fromTo(
          items,
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: "power3.out", delay: 0.24 }
        );
      }
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    window.setTimeout(() => scrollToId(id), open ? 380 : 0);
  };

  const solid = scrolled || open;

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 lg:left-[72px] ${
          solid
            ? "border-b border-charcoal/10 bg-oat/95 backdrop-blur-md shadow-[0_10px_40px_-30px_rgba(37,44,39,0.6)]"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-[1500px] items-center justify-between gap-6 px-5 sm:px-8 xl:px-12">
          <button
            onClick={() => go("home")}
            aria-label="Fruchey's 4 Seasons — back to top"
            className="shrink-0"
          >
            <Wordmark tone={solid ? "dark" : "light"} compact />
          </button>

          <nav aria-label="Primary" className="hidden items-center gap-7 xl:flex">
            {NAV.map((n) => {
              const on = active === n.id;
              return (
                <button
                  key={n.id}
                  onClick={() => go(n.id)}
                  aria-current={on ? "page" : undefined}
                  className={`relative py-2 text-[0.82rem] font-medium tracking-[0.02em] transition-colors duration-300 ${
                    solid
                      ? on
                        ? "text-forest"
                        : "text-charcoal/70 hover:text-forest"
                      : on
                        ? "text-ivory"
                        : "text-ivory/70 hover:text-ivory"
                  }`}
                >
                  {n.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px transition-all duration-400 ${
                      solid ? (on ? "w-full bg-brass" : "w-0") : on ? "w-full bg-brasslight" : "w-0"
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <button
              onClick={() => go("plans")}
              className={`rounded-full border px-5 py-2.5 text-[0.78rem] font-semibold tracking-[0.06em] uppercase transition-all duration-300 ${
                solid
                  ? "border-forest/25 text-forest hover:border-forest hover:bg-forest hover:text-oat"
                  : "border-ivory/45 text-ivory hover:border-ivory hover:bg-ivory/10"
              }`}
            >
              Explore Plans
            </button>
            <button
              onClick={() => go("contact")}
              className={`group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[0.78rem] font-semibold tracking-[0.06em] uppercase transition-all duration-300 ${
                solid
                  ? "bg-forest text-oat hover:bg-charcoal"
                  : "bg-ivory text-forest hover:bg-sand"
              }`}
            >
              Get a Free Estimate
              <ArrowUpRight
                size={14}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>
          </div>

          {/* mobile / tablet trigger */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className={`grid h-11 w-11 place-items-center rounded-full border transition xl:hidden ${
              solid ? "border-charcoal/20 text-forest" : "border-ivory/40 text-ivory"
            }`}
          >
            {open ? <X size={18} strokeWidth={1.6} /> : <Menu size={18} strokeWidth={1.6} />}
          </button>
        </div>
      </header>

      {/* Mobile sheet */}
      {open && (
        <div
          ref={panelRef}
          className="fixed inset-0 z-40 flex flex-col bg-oat xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className="flex-1 overflow-y-auto px-6 pb-10 pt-[96px]">
            <p className="label text-olive">Navigation</p>
            <ul className="mt-6 divide-y divide-charcoal/10 border-y border-charcoal/10">
              {NAV.map((n, i) => (
                <li key={n.id} data-mlink>
                  <button
                    onClick={() => go(n.id)}
                    className="flex w-full items-baseline justify-between py-4 text-left"
                  >
                    <span
                      className={`font-display text-[1.75rem] leading-tight tracking-[-0.02em] ${
                        active === n.id ? "text-forest italic" : "text-charcoal"
                      }`}
                    >
                      {n.label}
                    </span>
                    <span className="label-sm tnum text-brass">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <div data-mlink className="mt-8 flex flex-col gap-3">
              <button
                onClick={() => go("contact")}
                className="rounded-full bg-forest px-6 py-4 text-[0.8rem] font-semibold uppercase tracking-[0.1em] text-oat"
              >
                Get a Free Estimate
              </button>
              <button
                onClick={() => go("plans")}
                className="rounded-full border border-forest/30 px-6 py-4 text-[0.8rem] font-semibold uppercase tracking-[0.1em] text-forest"
              >
                Explore Plans
              </button>
            </div>

            <div data-mlink className="mt-10 grid gap-1 text-sm text-charcoal/70">
              <a href={CONTACT.phoneHref} className="hover:text-forest">
                {CONTACT.phone}
              </a>
              <a href={`mailto:${CONTACT.email}`} className="hover:text-forest">
                {CONTACT.email}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
