"use client";

import { motion } from "framer-motion";

const easeOutExpo = [0.16, 1, 0.3, 1];

/**
 * Consistent animated section heading used across the page.
 */
export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
}) {
  const alignment =
    align === "left"
      ? "text-left items-start"
      : "text-center items-center";
  const subAlignment = align === "left" ? "mx-0" : "mx-auto";

  return (
    <div className={`flex flex-col ${alignment} mb-8 lg:mb-10`}>
      {eyebrow ? (
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.55, ease: easeOutExpo }}
          className="eyebrow"
        >
          {eyebrow}
        </motion.span>
      ) : null}

      <motion.h2
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7, delay: 0.06, ease: easeOutExpo }}
        className="mt-5 text-3xl font-bold tracking-tight text-[#0b1020] text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
      >
        {title}{" "}
        {highlight ? (
          <span className="gradient-text gradient-text-animated">{highlight}</span>
        ) : null}
      </motion.h2>

      {description ? (
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, delay: 0.14, ease: easeOutExpo }}
          className={`mt-4 max-w-2xl ${subAlignment} text-[15px] leading-7 text-[#5b6478]`}
        >
          {description}
        </motion.p>
      ) : null}

      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.8, delay: 0.2, ease: easeOutExpo }}
        className="mt-6 h-1 w-16 origin-left rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
      />
    </div>
  );
}
