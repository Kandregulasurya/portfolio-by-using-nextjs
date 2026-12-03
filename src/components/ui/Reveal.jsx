"use client";

import { motion, useReducedMotion } from "framer-motion";

const easeOutExpo = [0.16, 1, 0.3, 1];

/**
 * Scroll-triggered reveal. Fades + slides content into view once.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  duration = 0.7,
  y = 28,
  x = 0,
  scale = 1,
  once = true,
  amount = 0.25,
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={
        reduce
          ? { opacity: 0 }
          : { opacity: 0, y, x, scale }
      }
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: easeOutExpo }}
    >
      {children}
    </motion.div>
  );
}

/** Parent that staggers <StaggerItem /> children. */
export function Stagger({
  children,
  className = "",
  delay = 0,
  stagger = 0.09,
  once = true,
  amount = 0.2,
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger, delayChildren: delay },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
  y = 26,
  duration = 0.65,
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={{
        hidden: reduce ? { opacity: 0 } : { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration, ease: easeOutExpo },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
