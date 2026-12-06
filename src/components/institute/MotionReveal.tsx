"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "fade-up" | "scale" | "fade";
  once?: boolean;
}

/**
 * Zero-blank-screen scroll motion wrapper.
 * Content is ALWAYS visible (never trapped at opacity-0 in iframes or tall sections),
 * and plays a smooth compositor-only upward glide when scrolled into view.
 */
export function MotionReveal({
  children,
  className,
  delay = 0,
  variant = "fade-up",
  once = true,
}: MotionRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHasEntered(true);
            if (once) {
              observer.unobserve(entry.target);
            }
          } else if (!once) {
            setHasEntered(false);
          }
        }
      },
      {
        threshold: 0,
        rootMargin: "80px 0px 80px 0px",
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once]);

  const animationClass =
    hasEntered && variant === "scale"
      ? "animate-gentle-scale"
      : hasEntered
      ? "animate-gentle-rise"
      : "";

  return (
    <div
      ref={ref}
      style={{
        animationDelay: hasEntered && delay > 0 ? `${delay}ms` : undefined,
      }}
      className={cn(animationClass, className)}
    >
      {children}
    </div>
  );
}
