"use client";

import { motion } from "framer-motion";
import { Award, BadgeCheck, Code, ShieldCheck } from "lucide-react";

import SectionHeading from "./ui/SectionHeading";
import { Stagger, StaggerItem } from "./ui/Reveal";

const certifications = [
  {
    title: "Cybersecurity Virtual Internship",
    issuer: "Cyber X",
    icon: ShieldCheck,
    tint: "bg-rose-50 text-rose-600 ring-rose-100",
    bar: "from-rose-500 to-red-400",
  },
  {
    title: "Web Development Virtual Internship",
    issuer: "Tech of Town",
    icon: Code,
    tint: "bg-blue-50 text-blue-600 ring-blue-100",
    bar: "from-blue-500 to-cyan-400",
  },
  {
    title: "Python Basics",
    issuer: "HackerRank",
    icon: Award,
    tint: "bg-emerald-50 text-emerald-600 ring-emerald-100",
    bar: "from-emerald-500 to-teal-400",
  },
  {
    title: "React.js Basics",
    issuer: "HackerRank",
    icon: BadgeCheck,
    tint: "bg-purple-50 text-purple-600 ring-purple-100",
    bar: "from-purple-500 to-fuchsia-400",
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="section-pad relative overflow-hidden bg-white"
    >
      <div className="pointer-events-none absolute -left-28 bottom-10 h-64 w-64 rounded-full bg-indigo-100/40 blur-3xl" />

      <div className="section-container relative">
        <SectionHeading
          eyebrow="Certifications"
          title="Achievements &"
          highlight="credentials"
          description="Continuous learning is part of the job — these are milestones from that journey."
        />

        <Stagger
          className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
          stagger={0.09}
          amount={0.15}
        >
          {certifications.map((cert) => {
            const Icon = cert.icon;
            return (
              <StaggerItem key={cert.title} y={28}>
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className="group relative h-full overflow-hidden rounded-3xl border border-[rgba(15,23,42,0.07)] bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-shadow duration-500 hover:shadow-[0_28px_56px_-30px_rgba(15,23,42,0.4)]"
                >
                  <span
                    className={`absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r ${cert.bar} transition-transform duration-500 group-hover:scale-x-100`}
                  />

                  <div className="flex items-start justify-between">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105 ${cert.tint}`}
                    >
                      <Icon size={22} />
                    </span>

                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[9.5px] font-bold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-100">
                      <BadgeCheck size={11} />
                      Verified
                    </span>
                  </div>

                  <h3 className="mt-5 text-[15.5px] font-bold leading-snug tracking-tight text-[#0b1020]">
                    {cert.title}
                  </h3>

                  <p className="mt-2 text-[13px] text-[#8a91a3]">
                    Issued by{" "}
                    <span className="font-semibold text-[#4b5566]">
                      {cert.issuer}
                    </span>
                  </p>

                  <div className="mt-5 h-px w-full bg-[rgba(15,23,42,0.06)]" />

                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#b3b9c7]">
                    Certificate of completion
                  </p>
                </motion.article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
