import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap } from "../lib/anim";
import { X } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Identity mark — four leaves rotated into a single botanical seal.   */
/* ------------------------------------------------------------------ */
export function LogoMark({ className = "", stroke = "currentColor" }: { className?: string; stroke?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="21.2" fill="none" stroke={stroke} strokeWidth="1" opacity="0.55" />
      <g fill="none" stroke={stroke} strokeWidth="1.4" strokeLinejoin="round">
        {[0, 90, 180, 270].map((a) => (
          <path
            key={a}
            d="M24 25.5C20.4 19.6 20.1 12.4 24 5.5C27.9 12.4 27.6 19.6 24 25.5Z"
            transform={`rotate(${a} 24 24)`}
          />
        ))}
        <path d="M24 25.5V33" strokeLinecap="round" />
        <circle cx="24" cy="24" r="2.6" fill={stroke} stroke="none" />
      </g>
    </svg>
  );
}

export function Wordmark({
  tone = "dark",
  compact = false,
}: {
  tone?: "dark" | "light";
  compact?: boolean;
}) {
  const color = tone === "dark" ? "text-forest" : "text-ivory";
  const sub = tone === "dark" ? "text-olive" : "text-sage";
  return (
    <span className={`flex items-center gap-3 ${color}`}>
      <LogoMark className={compact ? "h-8 w-8" : "h-10 w-10"} stroke="currentColor" />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display tracking-[-0.02em] ${compact ? "text-[1.15rem]" : "text-[1.4rem]"} leading-[1]`}
        >
          Fruchey&rsquo;s
        </span>
        <span className={`label-sm mt-1.5 ${sub}`}>4&nbsp;Seasons</span>
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Editorial section head — eyebrow, hanging headline, outer caption    */
/* ------------------------------------------------------------------ */
export function SectionHead({
  eyebrow,
  title,
  lede,
  tone = "dark",
  align = "left",
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "split";
  className?: string;
}) {
  const isLight = tone === "light";
  return (
    <div className={`${className}`}>
      <div
        className={`flex items-center gap-4 ${align === "split" ? "" : ""} ${
          isLight ? "text-sage" : "text-olive"
        }`}
      >
        <span className="label">{eyebrow}</span>
        <span className={`h-px flex-1 max-w-[6rem] ${isLight ? "bg-sage/40" : "bg-sand"}`} />
      </div>

      <div
        className={`mt-7 grid gap-x-12 gap-y-6 ${
          align === "split" ? "lg:grid-cols-[1.35fr_1fr]" : "lg:grid-cols-1"
        }`}
      >
        <h2
          className={`text-[clamp(2.1rem,5vw,4.1rem)] leading-[0.98] tracking-[-0.025em] ${
            isLight ? "text-ivory" : "text-forest"
          }`}
        >
          {title}
        </h2>
        {lede && (
          <p
            className={`max-w-[46ch] text-[1.02rem] leading-[1.75] ${
              isLight ? "text-sage" : "text-charcoal/75"
            } ${align === "split" ? "lg:self-end lg:pb-2" : ""}`}
          >
            {lede}
          </p>
        )}
      </div>
    </div>
  );
}

export function PlateNo({ n, tone = "dark" }: { n: string; tone?: "dark" | "light" }) {
  return (
    <span className={`label ${tone === "light" ? "text-brasslight" : "text-brass"}`}>
      Plate&nbsp;{n}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Modal — paper sheet lifting over the page                           */
/* ------------------------------------------------------------------ */
export function Modal({
  open,
  onClose,
  children,
  titleId,
  tone = "light",
  size = "md",
  hideClose,
  closeClass = "",
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  titleId?: string;
  tone?: "light" | "dark";
  size?: "md" | "lg";
  hideClose?: boolean;
  closeClass?: string;
}) {
  const backdrop = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  // hold the last non-empty body so the sheet doesn't blank while it fades out
  const lastBody = useRef<ReactNode>(null);
  if (open && children) lastBody.current = children;

  // mount → animate in, unmount → animate out
  useEffect(() => {
    if (open) setMounted(true);
  }, [open]);

  useEffect(() => {
    if (!mounted) return;
    const b = backdrop.current;
    const p = panel.current;
    if (!b || !p) return;

    const finish = () => setMounted(false);

    if (open) {
      gsap.killTweensOf([b, p]);
      gsap.fromTo(b, { opacity: 0 }, { opacity: 1, duration: 0.32, ease: "power2.out" });
      gsap.fromTo(
        p,
        { opacity: 0, scale: 0.975, y: 16 },
        { opacity: 1, scale: 1, y: 0, duration: 0.46, ease: "power3.out", delay: 0.04 }
      );
    } else {
      gsap.killTweensOf([b, p]);
      gsap.to(b, { opacity: 0, duration: 0.26, ease: "power2.in" });
      gsap.to(p, {
        opacity: 0,
        scale: 0.985,
        duration: 0.26,
        ease: "power2.in",
        onComplete: finish,
      });
    }
  }, [mounted, open]);

  // scroll lock + escape — runs once per open/close, never on typing
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!mounted) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
    };
    window.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => {
      const p = panel.current;
      if (p && !p.contains(document.activeElement)) p.focus();
    }, 60);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center overflow-y-auto p-4 sm:p-6 md:items-center">
      <div
        ref={backdrop}
        className="fixed inset-0 bg-charcoal/55 backdrop-blur-[3px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={`relative my-auto w-full ${
          size === "lg" ? "max-w-4xl" : "max-w-2xl"
        } rounded-[2px] shadow-[0_40px_90px_-30px_rgba(37,44,39,0.55)] outline-none ${
          tone === "dark" ? "bg-forest text-ivory" : "bg-ivory text-charcoal"
        }`}
      >
        {!hideClose && (
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className={
              closeClass ||
              `absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border transition ${
                tone === "dark"
                  ? "border-sage/40 text-sage hover:bg-sage/15 hover:text-ivory"
                  : "border-charcoal/15 text-charcoal/70 hover:bg-oat hover:text-forest"
              }`
            }
          >
            <X size={16} strokeWidth={1.6} />
          </button>
        )}
        {children}
      </div>
    </div>
  );
}
