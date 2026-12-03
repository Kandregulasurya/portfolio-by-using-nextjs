"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Mail, MapPin, ShieldCheck } from "lucide-react";
import { FaGithub, FaLinkedin, FaNodeJs, FaReact } from "react-icons/fa";
import { SiMongodb } from "react-icons/si";

import heroPortrait from "../assets/surya_heroSection_Image.jpeg";

const easeOutExpo = [0.16, 1, 0.3, 1];

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOutExpo } },
};

const badges = [
  {
    label: "React.js",
    icon: FaReact,
    color: "#61DAFB",
    className: "left-0 top-10 sm:-left-6",
    delay: 0,
  },
  {
    label: "Node.js",
    icon: FaNodeJs,
    color: "#339933",
    className: "right-0 top-28 sm:-right-6",
    delay: 0.5,
  },
  {
    label: "MongoDB",
    icon: SiMongodb,
    color: "#47A248",
    className: "bottom-36 left-0 sm:-left-7",
    delay: 1,
  },
  {
    label: "AppSec",
    icon: ShieldCheck,
    color: "#6366f1",
    className: "bottom-16 right-0 sm:-right-5",
    delay: 1.5,
  },
];

export default function Hero() {
  const reduce = useReducedMotion();

  // Very subtle pointer parallax for the portrait composition.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 18 });
  const sy = useSpring(my, { stiffness: 90, damping: 18 });
  const portraitX = useTransform(sx, [-0.5, 0.5], [-9, 9]);
  const portraitY = useTransform(sy, [-0.5, 0.5], [-7, 7]);

  const handlePointer = (event) => {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mx.set((event.clientX - rect.left) / rect.width - 0.5);
    my.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetPointer = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      id="home"
      className="relative flex items-center overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-20 lg:pt-32"
    >
      {/* Ambient background — unchanged */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="mesh-gradient absolute inset-0" />
        <div className="grid-pattern absolute inset-0" />
        <div className="animate-blob absolute -left-24 top-24 h-72 w-72 rounded-full bg-indigo-300/25 blur-3xl" />
        <div
          className="animate-blob absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-purple-300/25 blur-3xl"
          style={{ animationDelay: "-6s" }}
        />
        <div
          className="animate-blob absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-pink-300/20 blur-3xl"
          style={{ animationDelay: "-11s" }}
        />
      </div>

      <div className="section-container relative z-10 w-full">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 xl:gap-16">
          {/* ---------------- Left: intro ---------------- */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left"
          >
            <motion.div
              variants={item}
              className="flex justify-center lg:justify-start"
            >
              <span className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-50/80 px-3 py-1.5 text-center text-[11px] font-semibold text-emerald-700 backdrop-blur sm:gap-2.5 sm:px-4 sm:text-xs">
                <span className="pulse-dot h-2 w-2 rounded-full bg-emerald-500" />
                Available for full-time &amp; freelance work
              </span>
            </motion.div>

            <motion.p
              variants={item}
              className="mt-5 text-sm font-medium uppercase tracking-[0.2em] text-[#8a91a3]"
            >
              Hello, I&apos;m
            </motion.p>

            <motion.h1
              variants={item}
              className="mt-2 text-[2.6rem] font-bold leading-[1.04] tracking-[-0.03em] text-[#0b1020] sm:text-5xl lg:text-[4rem] xl:text-[4.35rem]"
            >
              Surya
              <br />
              <span className="gradient-text gradient-text-animated">
                Kandregula
              </span>
              <span className="text-indigo-500">.</span>
            </motion.h1>

            <motion.div
              variants={item}
              className="mt-4 flex flex-col items-center gap-1.5 lg:items-start"
            >
              <p className="text-lg font-semibold sm:text-xl lg:text-2xl">
                <span className="gradient-text">Full Stack Developer</span>
              </p>
              <p className="text-[12.5px] font-medium uppercase tracking-[0.16em] text-[#8a91a3]">
                MERN Stack · Application Security
              </p>
            </motion.div>

            <motion.p
              variants={item}
              className="mx-auto mt-5 max-w-xl text-[15px] leading-7 text-[#5b6478] lg:mx-0"
            >
              I build secure, scalable and high-performance web applications
              with the MERN stack — pairing clean product experiences with
              application-security best practices that protect what matters.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-7 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start"
            >
              <motion.a
                href="#projects"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="btn btn-primary group"
              >
                View Projects
                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="btn btn-secondary group"
              >
                <Mail size={17} className="text-indigo-500" />
                Contact Me
              </motion.a>
            </motion.div>

            {/* Socials */}
            <motion.div
              variants={item}
              className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm text-[#5b6478] lg:justify-start"
            >
              <Social href="https://github.com/kandregulasurya" label="GitHub">
                <FaGithub size={17} />
              </Social>
              <Social
                href="https://linkedin.com/in/surya-kandregula"
                label="LinkedIn"
              >
                <FaLinkedin size={17} />
              </Social>
              <Social href="mailto:surya.devbox@gmail.com" label="Email">
                <Mail size={17} />
              </Social>
              <span className="inline-flex items-center gap-2 text-[#8a91a3]">
                <MapPin size={16} />
                Andhra Pradesh, India
              </span>
            </motion.div>
          </motion.div>

          {/* ---------------- Right: portrait ---------------- */}
          <motion.div
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.18, ease: easeOutExpo }}
            onPointerMove={handlePointer}
            onPointerLeave={resetPointer}
            className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[400px] xl:max-w-[420px]"
          >
            {/* Soft glow behind the portrait */}
            <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[3rem] bg-indigo-400/15 blur-3xl" />
            <div className="pointer-events-none absolute -right-8 top-1/4 -z-10 h-40 w-40 rounded-full bg-purple-400/20 blur-3xl" />

            <motion.div
              style={{ x: portraitX, y: portraitY }}
              className="relative"
            >
              <motion.div
                animate={reduce ? {} : { y: [0, -7, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative"
              >
                {/* Offset decorative frame */}
                <div className="pointer-events-none absolute inset-0 translate-x-4 translate-y-4 rounded-[2.15rem] border border-indigo-200/70 bg-indigo-50/30" />

                {/* Portrait frame */}
                <div className="relative rounded-[2.15rem] bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-[2px] shadow-[0_36px_80px_-38px_rgba(49,46,129,0.75)]">
                  <div className="relative overflow-hidden rounded-[calc(2.15rem-2px)] bg-[#111322]">
                    <Image
                      src={heroPortrait}
                      alt="Surya Kandregula — Full Stack Developer"
                      priority
                      sizes="(max-width: 640px) 300px, (max-width: 1024px) 340px, 420px"
                      className="h-auto w-full object-cover"
                    />

                    {/* Bottom caption for readability over the dark studio backdrop */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b1020]/85 via-[#0b1020]/25 to-transparent px-5 pb-4 pt-14">
                      <p className="text-[15px] font-bold tracking-tight text-white">
                        Surya Kandregula
                      </p>
                      <p className="mt-0.5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-white/60">
                        Full Stack Developer
                      </p>
                    </div>

                    <div className="pointer-events-none absolute inset-0 rounded-[calc(2.15rem-2px)] ring-1 ring-inset ring-white/10" />
                  </div>
                </div>

                {/* Floating tech badges */}
                {badges.map((badge) => {
                  const Icon = badge.icon;
                  return (
                    <motion.div
                      key={badge.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        delay: 0.65 + badge.delay * 0.22,
                        duration: 0.6,
                      }}
                      className={`absolute hidden sm:block ${badge.className}`}
                    >
                      <motion.div
                        animate={reduce ? {} : { y: [0, -8, 0] }}
                        transition={{
                          duration: 4 + badge.delay,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: badge.delay,
                        }}
                        whileHover={{ scale: 1.07 }}
                        className="flex items-center gap-2 rounded-xl border border-white/70 bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-[#2b3348] shadow-[0_14px_34px_-16px_rgba(15,23,42,0.45)] backdrop-blur-xl"
                      >
                        <Icon size={15} style={{ color: badge.color }} />
                        {badge.label}
                      </motion.div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Social({ href, label, children }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -2 }}
      className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-indigo-600"
    >
      {children}
      {label}
    </motion.a>
  );
}
