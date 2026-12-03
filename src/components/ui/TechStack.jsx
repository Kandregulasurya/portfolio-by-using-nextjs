"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  SiDocker,
  SiExpress,
  SiGit,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostman,
  SiPrisma,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { ArrowUpRight, ShieldCheck, Sparkles } from "lucide-react";

import { Stagger, StaggerItem } from "./Reveal";

const stack = [
  { name: "React", category: "Frontend", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", category: "Framework", icon: SiNextdotjs, color: "#0b1020" },
  { name: "TypeScript", category: "Language", icon: SiTypescript, color: "#3178C6" },
  { name: "JavaScript", category: "Language", icon: SiJavascript, color: "#D6B400" },
  { name: "Node.js", category: "Backend", icon: SiNodedotjs, color: "#339933" },
  { name: "Express", category: "Backend", icon: SiExpress, color: "#0b1020" },
  { name: "MongoDB", category: "Database", icon: SiMongodb, color: "#47A248" },
  { name: "MySQL", category: "Database", icon: SiMysql, color: "#4479A1" },
  { name: "Redis", category: "Caching", icon: SiRedis, color: "#DC382D" },
  { name: "Prisma", category: "ORM", icon: SiPrisma, color: "#2D3748" },
  { name: "Tailwind", category: "Styling", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Git", category: "Version control", icon: SiGit, color: "#F05032" },
  { name: "Docker", category: "DevOps", icon: SiDocker, color: "#2496ED" },
  { name: "Postman", category: "API testing", icon: SiPostman, color: "#FF6C37" },
  { name: "AppSec", category: "Security", icon: ShieldCheck, color: "#6366f1" },
];

const focusAreas = [
  "Cloud Security",
  "System Design",
  "AWS",
  "DevSecOps",
];

export default function TechStack() {
  const [focusIndex, setFocusIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      setFocusIndex((prev) => (prev + 1) % focusAreas.length);
    }, 2600);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <section
      id="stack"
      aria-labelledby="tech-stack-title"
      className="relative bg-white py-12 lg:py-16"
    >
      <div className="section-container">
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-[rgba(15,23,42,0.08)] bg-gradient-to-br from-white via-[#fbfbff] to-indigo-50/70 px-5 py-8 shadow-[0_40px_90px_-60px_rgba(15,23,42,0.45)] sm:px-8 sm:py-10">
          {/* Animated gradient accent */}
          <span className="animate-gradient absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-[length:200%_auto]" />

          {/* Ambient animated blobs */}
          <div className="animate-blob pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-indigo-300/30 blur-3xl" />
          <div
            className="animate-blob pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-purple-300/25 blur-3xl"
            style={{ animationDelay: "-7s" }}
          />
          <div
            className="animate-blob pointer-events-none absolute -bottom-16 right-1/3 h-40 w-40 rounded-full bg-pink-300/20 blur-3xl"
            style={{ animationDelay: "-12s" }}
          />

          <div className="dot-pattern pointer-events-none absolute inset-0 opacity-[0.18]" />

          {/* Header */}
          <div className="relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="eyebrow">
                <Sparkles size={11} />
                Tech stack
              </span>

              <h2
                id="tech-stack-title"
                className="mt-4 text-2xl font-bold tracking-tight text-[#0b1020] text-balance sm:text-3xl lg:text-[2rem]"
              >
                Technologies I{" "}
                <span className="gradient-text gradient-text-animated">
                  build with
                </span>
              </h2>

              <p className="mt-2 max-w-md text-[13.5px] leading-6 text-[#5b6478]">
                A modern, production-tested toolkit spanning the frontend,
                backend, data layer and application security.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center md:pb-1">
              {/* Live focus ticker */}
              <div className="w-full rounded-2xl border border-white/80 bg-white/80 p-4 shadow-[0_10px_30px_-22px_rgba(15,23,42,0.4)] backdrop-blur sm:w-56">
                <p className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#8a91a3]">
                  Currently exploring
                </p>

                <div className="relative mt-1.5 h-6 overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                      key={focusIndex}
                      initial={{ y: 16, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -16, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="text-[14px] font-semibold text-[#0b1020]"
                    >
                      {focusAreas[focusIndex]}
                    </motion.p>
                  </AnimatePresence>
                </div>

                <div className="mt-2 flex gap-1.5">
                  {focusAreas.map((area, index) => (
                    <span
                      key={area}
                      className={`h-1 rounded-full transition-all duration-500 ${
                        index === focusIndex
                          ? "w-5 bg-indigo-500"
                          : "w-1.5 bg-indigo-200"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="hidden border-l border-[rgba(15,23,42,0.08)] pl-4 sm:block">
                <p className="text-2xl font-bold tracking-tight text-[#0b1020]">
                  15+
                </p>
                <p className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#8a91a3]">
                  Core tools
                </p>
              </div>
            </div>
          </div>

          {/* Grid */}
          <Stagger
            className="relative mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5"
            stagger={0.04}
            amount={0.1}
          >
            {stack.map((tech) => {
              const Icon = tech.icon;
              return (
                <StaggerItem key={tech.name} y={18}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 320, damping: 20 }}
                    style={{ "--brand": tech.color }}
                    className="tech-tile group flex h-full items-center gap-2.5 rounded-xl border border-[rgba(15,23,42,0.08)] bg-white p-2.5"
                  >
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                      style={{
                        color: tech.color,
                        backgroundColor: `${tech.color}12`,
                        borderColor: `${tech.color}30`,
                      }}
                    >
                      <Icon size={18} />
                    </span>

                    <div className="min-w-0">
                      <p className="truncate text-[12.5px] font-semibold text-[#1f2740]">
                        {tech.name}
                      </p>
                      <p className="truncate text-[9px] font-medium uppercase tracking-[0.12em] text-[#8a91a3]">
                        {tech.category}
                      </p>
                    </div>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </Stagger>

          <div className="relative mt-7 flex flex-col gap-3 border-t border-[rgba(15,23,42,0.07)] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#9aa1b3]">
              Frontend · Backend · Data · Cloud · Security
            </p>

            <Link
              href="#projects"
              className="group inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-indigo-600 transition-colors hover:text-indigo-800"
            >
              See the stack in action
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
