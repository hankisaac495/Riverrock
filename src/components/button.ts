/**
 * Button styles from the design system: Barlow 500, square corners,
 * sizes sm (8/16, 13px), md (12/24, 15px, default), lg (16/32, 17px).
 * Hover: a gentle lift and brightness shift (no movement with reduced motion).
 */
export type ButtonVariant = "primary" | "secondary" | "inverse";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap transition-[transform,box-shadow,filter,background-color,color] duration-(--duration-base) ease-(--ease-current) motion-safe:hover:-translate-y-px disabled:opacity-60 disabled:pointer-events-none";

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-9 px-4 py-2 text-[0.8125rem]",
  md: "min-h-11 px-6 py-3 text-[0.9375rem]",
  lg: "min-h-13 px-8 py-4 text-[1.0625rem]",
};

const variants: Record<ButtonVariant, string> = {
  // Brand orange with white text (client choice, 3.71:1; see tokens.css).
  // Hover darkens slightly, which also raises contrast.
  primary: "bg-primary-brand-1 text-on-brand hover:brightness-95 hover:shadow-soft",
  // Ghost: transparent with a visible border, follows the surface's heading color.
  secondary: "border border-heading text-heading hover:bg-heading hover:text-bg",
  // For dark sections, where orange lacks contrast (2.82:1 on dark green).
  inverse: "bg-secondary-light-1 text-primary-dark-1 hover:bg-primary-light-2 hover:shadow-soft",
};

export function buttonClass(variant: ButtonVariant = "primary", size: ButtonSize = "md", extra = "") {
  return `${base} ${sizes[size]} ${variants[variant]} ${extra}`.trim();
}
