import type { CSSProperties, ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "section";
};

/**
 * Fade-up on scroll using CSS scroll-driven animations (see `.reveal` in globals.css).
 * Content is visible by default: browsers without `animation-timeline` support,
 * reduced-motion users and no-JS visitors simply see it without the effect.
 */
export function Reveal({ children, className = "", delay = 0, y = 24, as: Tag = "div" }: Props) {
  const style = { "--reveal-y": `${y}px`, "--reveal-delay": `${Math.round(delay * 100)}%` } as CSSProperties;
  return (
    <Tag className={`reveal ${className}`} style={style}>
      {children}
    </Tag>
  );
}
