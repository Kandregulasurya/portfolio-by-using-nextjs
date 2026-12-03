"use client";

import { motion } from "framer-motion";
import { Activity, ArrowUpRight, FolderGit2, GitBranch } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import SectionHeading from "./ui/SectionHeading";
import { Stagger, StaggerItem } from "./ui/Reveal";
import AnimatedCounter from "./ui/AnimatedCounter";

const stats = [
  {
    icon: FolderGit2,
    value: 25,
    suffix: "+",
    label: "Repositories",
    tint: "bg-indigo-50 text-indigo-600 ring-indigo-100",
  },
  {
    icon: GitBranch,
    value: 10,
    suffix: "+",
    label: "Projects",
    tint: "bg-purple-50 text-purple-600 ring-purple-100",
  },
  {
    icon: Activity,
    value: 100,
    suffix: "+",
    label: "Commits",
    tint: "bg-emerald-50 text-emerald-600 ring-emerald-100",
  },
  {
    icon: FaGithub,
    value: 300,
    suffix: "+",
    label: "Contributions",
    tint: "bg-slate-100 text-slate-800 ring-slate-200",
  },
];

export default function GithubStats() {
  return (
    <section
      id="github"
      className="section-pad relative overflow-hidden bg-[#f7f7fb]"
    >
      <div className="dot-pattern pointer-events-none absolute inset-0 opacity-30" />

      <div className="section-container relative">
        <SectionHeading
          eyebrow="GitHub profile"
          title="Consistency,"
          highlight="committed"
          description="A snapshot of my open-source activity and the work I keep shipping."
        />

        <Stagger
          className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5"
          stagger={0.08}
          amount={0.2}
        >
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <StaggerItem key={stat.label} y={24}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className="group relative h-full overflow-hidden rounded-2xl border border-[rgba(15,23,42,0.07)] bg-white p-5 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-shadow duration-500 hover:shadow-[0_24px_48px_-28px_rgba(15,23,42,0.4)] sm:p-6"
                >
                  <span
                    className={`mx-auto flex h-11 w-11 items-center justify-center rounded-xl ring-1 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105 ${stat.tint}`}
                  >
                    <Icon size={21} />
                  </span>

                  <h3 className="mt-4 text-3xl font-bold tracking-tight text-[#0b1020] sm:text-4xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </h3>

                  <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#8a91a3]">
                    {stat.label}
                  </p>
                </motion.div>
              </StaggerItem>
            );
          })}
        </Stagger>

        {/* Contribution graph */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="overflow-hidden rounded-3xl border border-[rgba(15,23,42,0.07)] bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-7"
        >
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-bold tracking-tight text-[#0b1020]">
                Contribution activity
              </h3>
              <p className="mt-1 text-[13px] text-[#8a91a3]">
                @kandregulasurya on GitHub
              </p>
            </div>

            <a
              href="https://github.com/kandregulasurya"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary h-9 self-start px-3.5 text-[12.5px] sm:self-auto"
            >
              <FaGithub size={15} />
              Follow
              <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[rgba(15,23,42,0.06)] bg-[#fbfbfe] p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://ghchart.rshah.org/6366f1/kandregulasurya"
              alt="GitHub contribution graph for kandregulasurya"
              loading="lazy"
              className="w-full rounded-lg"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
