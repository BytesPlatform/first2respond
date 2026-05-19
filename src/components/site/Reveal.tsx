import { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  /** Animate only once when entering viewport (default true) */
  once?: boolean;
  /** Trigger threshold 0–1 */
  threshold?: number;
  /** Root margin for IntersectionObserver */
  rootMargin?: string;
  /** Extra classes on the wrapper */
  className?: string;
  /** Render-as tag (default div) */
  as?: keyof React.JSX.IntrinsicElements;
}

/**
 * Wrap any block of UI to fade/slide its `.reveal-item` children into view
 * when the wrapper enters the viewport. Children rendered without `.reveal-item`
 * are unaffected. Uses IntersectionObserver — SSR-safe.
 */
export function Reveal({
  children,
  once = true,
  threshold = 0.15,
  rootMargin = "0px 0px -80px 0px",
  className = "",
  as = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [state, setState] = useState<"out" | "in">("out");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("in");
          if (once) io.disconnect();
        } else if (!once) {
          setState("out");
        }
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, threshold, rootMargin]);

  const Tag = as as React.ElementType;
  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      data-reveal={state}
      className={className}
    >
      {children}
    </Tag>
  );
}
