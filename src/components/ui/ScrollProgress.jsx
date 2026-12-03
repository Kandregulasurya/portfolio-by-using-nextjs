"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Thin gradient progress bar pinned to the top of the page. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 top-0 z-[80] h-[3px] w-full origin-left"
      style={{
        scaleX,
        background: "linear-gradient(90deg, #6366f1, #a855f7 55%, #ec4899)",
        boxShadow: "0 0 14px rgba(139, 92, 246, 0.55)",
      }}
    />
  );
}
