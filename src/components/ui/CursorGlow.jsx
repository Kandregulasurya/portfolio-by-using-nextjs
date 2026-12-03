"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Soft indigo glow that follows the pointer. Hidden on touch devices
 * and disabled for users who prefer reduced motion.
 */
export default function CursorGlow() {
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 120, damping: 22, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 120, damping: 22, mass: 0.4 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-0 hidden h-[420px] w-[420px] rounded-full lg:block"
      style={{
        x: sx,
        y: sy,
        marginLeft: -210,
        marginTop: -210,
        background:
          "radial-gradient(circle, rgba(99,102,241,0.10) 0%, rgba(168,85,247,0.05) 45%, transparent 70%)",
      }}
    />
  );
}
