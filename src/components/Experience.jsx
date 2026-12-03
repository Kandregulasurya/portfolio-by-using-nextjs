"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2, MapPin } from "lucide-react";

import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const experiences = [
  {
    role: "Full Stack Developer",
    company: "Kodewar Technologies",
    duration: "Sep 2026 — Present",
    location: "India",
    current: true,
    description:
      "Building and maintaining production-grade full-stack applications, owning features from database design through to polished, accessible interfaces.",
    achievements: [
      "Designing secure REST APIs and reusable React components for scalable product features.",
      "Implementing authentication, role-based access and input-hardening across the stack.",
      "Collaborating with design and QA to ship reliable, performance-tuned releases.",
    ],
    tech: ["React", "Next.js", "Node.js", "Express", "MongoDB", "JWT"],
  },
  {
    role: "Full Stack Web Developer Intern",
    company: "Tech of Town",
    duration: "Mar 2026 — Present",
    location: "Freelance / Remote",
    current: true,
    description:
      "Built scalable MERN applications, integrated third-party APIs and implemented secure authentication systems for client projects.",
    achievements: [
      "Delivered responsive dashboards with reusable component libraries.",
      "Integrated REST APIs and JWT-based authentication flows.",
    ],
    tech: ["MERN", "REST APIs", "Tailwind CSS"],
  },
  {
    role: "Application Security & Web Development Intern",
    company: "Cyber X",
    duration: "Dec 2025 — May 2026",
    location: "Remote",
    current: false,
    description:
      "Developed secure web applications and performed vulnerability assessments using industry-standard security tooling.",
    achievements: [
      "Assessed applications against the OWASP Top 10 and documented remediation guidance.",
      "Used OWASP ZAP, Burp Suite and Wireshark to validate security controls.",
    ],
    tech: ["OWASP ZAP", "Burp Suite", "Wireshark"],
  },
];

export default function Experience() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      className="section-pad relative overflow-hidden bg-white"
    >
      <div className="pointer-events-none absolute -left-40 top-1/3 h-80 w-80 rounded-full bg-indigo-100/40 blur-3xl" />

      <div className="section-container relative">
        <SectionHeading
          eyebrow="Experience"
          title="A professional journey"
          highlight="built on shipping"
          description="Roles where I've combined full-stack development with a security-first mindset."
        />

        <div ref={timelineRef} className="relative mx-auto max-w-4xl">
          {/* Rail */}
          <div className="absolute left-5 top-0 hidden h-full w-[2px] overflow-hidden rounded-full bg-[rgba(15,23,42,0.07)] md:block">
            <motion.div
              className="h-full w-full origin-top rounded-full bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-400"
              style={{ scaleY }}
            />
          </div>

          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <Reveal key={`${exp.company}-${exp.role}`} delay={index * 0.08} y={30}>
                <div className="relative md:pl-20">
                  {/* Dot */}
                  <div className="absolute left-0 top-6 hidden md:block">
                    <motion.div
                      initial={{ scale: 0.6, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      className={`timeline-dot ${
                        exp.current ? "!border-indigo-500" : "!border-indigo-300"
                      }`}
                    >
                      <Briefcase
                        size={17}
                        className={exp.current ? "text-indigo-600" : "text-indigo-400"}
                      />
                    </motion.div>
                  </div>

                  <motion.article
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 280, damping: 26 }}
                    className={`group relative overflow-hidden rounded-3xl border bg-white p-6 transition-shadow duration-500 hover:shadow-[0_30px_60px_-32px_rgba(15,23,42,0.4)] sm:p-8 ${
                      exp.current
                        ? "border-indigo-200/80 shadow-[0_18px_44px_-32px_rgba(99,102,241,0.7)]"
                        : "border-[rgba(15,23,42,0.07)]"
                    }`}
                  >
                    {exp.current ? (
                      <span className="absolute right-0 top-0 h-24 w-24 rounded-bl-[5rem] bg-gradient-to-br from-indigo-50 to-purple-50" />
                    ) : null}

                    <div className="relative flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-xl font-bold tracking-tight text-[#0b1020]">
                            {exp.role}
                          </h3>
                          {exp.current ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-100">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                              Present
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-1 text-[15px] font-semibold text-indigo-600">
                          {exp.company}
                        </p>
                      </div>

                      <div className="flex flex-col gap-1.5 text-[13px] text-[#8a91a3] sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar size={14} />
                          {exp.duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin size={14} />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <p className="relative mt-4 text-[14.5px] leading-7 text-[#5b6478]">
                      {exp.description}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {exp.achievements.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[13.5px] leading-6 text-[#5b6478]"
                        >
                          <CheckCircle2
                            size={15}
                            className="mt-1 shrink-0 text-indigo-400"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {exp.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-[#f4f4fa] px-3 py-1 text-[11.5px] font-medium text-[#4b5566] ring-1 ring-[rgba(15,23,42,0.05)] transition-colors group-hover:bg-indigo-50 group-hover:text-indigo-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
