import type { ReactNode } from "react";

export const inputCls =
  "w-full rounded-none border-0 border-b border-charcoal/25 bg-transparent px-0 py-3 text-[0.95rem] text-charcoal placeholder:text-charcoal/35 outline-none transition-colors duration-300 focus:border-forest focus:ring-0";

export const selectCls = `${inputCls} select-caret`;

export function Field({
  label,
  htmlFor,
  error,
  required,
  hint,
  children,
  className = "",
}: {
  label: string;
  htmlFor: string;
  error?: string;
  required?: boolean;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={htmlFor} className="label-sm text-olive">
          {label}
          {required && <span className="text-brass"> *</span>}
        </label>
        {hint && <span className="text-[0.7rem] text-charcoal/60">{hint}</span>}
      </div>
      <div className="mt-1">{children}</div>
      {error && (
        <p role="alert" className="mt-1.5 text-[0.76rem] font-medium text-[#9c4b2f]">
          {error}
        </p>
      )}
    </div>
  );
}

export function Chip({
  active,
  children,
  onClick,
  type = "button",
}: {
  active: boolean;
  children: ReactNode;
  onClick: () => void;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-4 py-2.5 text-[0.83rem] font-medium transition-all duration-300 ${
        active
          ? "border-forest bg-forest text-oat"
          : "border-charcoal/20 bg-transparent text-charcoal/75 hover:border-forest/50 hover:text-forest"
      }`}
    >
      {children}
    </button>
  );
}
