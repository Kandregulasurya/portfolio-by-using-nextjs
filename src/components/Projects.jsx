"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import aiResume from "../assets/ai-resume-analyzer.png";
import bloodBank from "../assets/blood-bank.png";
import etms from "../assets/employee ms ui.png";
import foodimg from "../assets/food delivary website img.png";
import SectionHeading from "./ui/SectionHeading";
import { Stagger, StaggerItem } from "./ui/Reveal";
import SpotlightCard from "./ui/SpotlightCard";

const projects = [
  {
    title: "AI Resume Analyzer",
    tagline: "AI · ATS · 2026",
    description:
      "AI-powered resume analysis platform that scores a resume against any job description and surfaces actionable ATS improvements in seconds.",
    technologies: ["React", "Tailwind CSS", "AI / LLM", "Vercel"],
    image: aiResume,
    live: "https://ai-resume-analyzer-beta-ruby.vercel.app",
    repo: "https://github.com/Kandregulasurya/Ai-Resume-Analyzer",
    accent: "from-emerald-500/90 via-teal-500/70 to-transparent",
  },
  {
    title: "Blood Bank Management System",
    tagline: "Full-stack · 2026",
    description:
      "Blood donation platform connecting donors, hospitals and blood banks with donor registration, requests and live inventory management.",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    image: bloodBank,
    live: "https://frontend-xi-ruddy-73.vercel.app/",
    repo: "https://github.com/Kandregulasurya/blood-bank-management-system",
    accent: "from-rose-600/90 via-red-500/70 to-transparent",
  },
  {
    title: "Employee Task Management System",
    tagline: "MERN · RBAC",
    description:
      "Role-based task management platform with secure authentication, dashboards and full CRUD workflows for teams.",
    technologies: ["React", "Node.js", "MongoDB", "JWT", "RBAC"],
    image: etms,
    live: "https://frontend-hgw1.onrender.com/",
    repo: "https://github.com/Kandregulasurya/employee-task-manager-mern",
    accent: "from-indigo-600/90 via-purple-500/70 to-transparent",
  },
  {
    title: "Food Delivery Web Application",
    tagline: "MERN · 2026",
    description:
      "Full-stack food delivery platform with secure authentication, restaurant browsing, cart and end-to-end order management.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    image: foodimg,
    repo: "https://github.com/Kandregulasurya/Food-Devlivery-website",
    accent: "from-orange-500/90 via-rose-500/70 to-transparent",
  },
];

const moreProjects = [
  {
    title: "AI Interview Practice",
    description:
      "Speak answers to mock interview questions, get AI feedback and performance scores.",
    technologies: ["React", "Web Speech API", "AI"],
    repo: "https://github.com/Kandregulasurya/Ai-interview-practice-website",
  },
  {
    title: "Kanban Board",
    description:
      "Responsive task board with priorities, drag-and-drop status updates and local persistence.",
    technologies: ["React", "LocalStorage"],
    repo: "https://github.com/Kandregulasurya/kanban-board",
  },
  {
    title: "Code Editor",
    description:
      "Browser-based editor with live HTML, CSS and JavaScript preview and theme toggle.",
    technologies: ["React", "JavaScript"],
    live: "https://kandregulasurya.github.io/code-editor/",
    repo: "https://github.com/Kandregulasurya/code-editor",
  },
  {
    title: "QR Generator",
    description:
      "Generate custom, downloadable QR codes for any text, URL or data input.",
    technologies: ["HTML", "CSS", "JavaScript"],
    live: "https://kandregulasurya.github.io/qr-generator/",
    repo: "https://github.com/Kandregulasurya/qr-generator",
  },
  {
    title: "Text to Voice Converter",
    description:
      "Convert written text into natural speech using the Web Speech API.",
    technologies: ["JavaScript", "Web Speech API"],
    live: "https://kandregulasurya.github.io/text_to_voice-conveter/",
    repo: "https://github.com/Kandregulasurya/text_to_voice-conveter",
  },
  {
    title: "To-Do List",
    description:
      "Clean task manager with add, complete and delete actions saved in local storage.",
    technologies: ["HTML", "CSS", "JavaScript"],
    live: "https://kandregulasurya.github.io/To-Do-list/",
    repo: "https://github.com/Kandregulasurya/To-Do-list",
  },
  {
    title: "Rock Paper Scissors",
    description:
      "Mobile-friendly game against a bot with instant results and smooth interactions.",
    technologies: ["HTML", "CSS", "JavaScript"],
    live: "https://kandregulasurya.github.io/rock-paper-scissor-Game/",
    repo: "https://github.com/Kandregulasurya/rock-paper-scissor-Game",
  },
  {
    title: "Temperature Converter",
    description:
      "Quick converter between Celsius, Fahrenheit and Kelvin with instant output.",
    technologies: ["HTML", "CSS", "JavaScript"],
    live: "https://kandregulasurya.github.io/Temperature-converter-/",
    repo: "https://github.com/Kandregulasurya/Temperature-converter-",
  },
  {
    title: "Simple Portfolio",
    description:
      "Responsive personal portfolio built with HTML, CSS and Bootstrap.",
    technologies: ["HTML", "CSS", "Bootstrap"],
    live: "https://kandregulasurya.github.io/simple-portfolio/",
    repo: "https://github.com/Kandregulasurya/simple-portfolio",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="section-pad relative overflow-hidden bg-[#f7f7fb]"
    >
      <div className="pointer-events-none absolute -right-32 top-24 h-80 w-80 rounded-full bg-purple-100/60 blur-3xl" />

      <div className="section-container relative">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work I'm"
          highlight="proud of"
          description="Real applications built end to end — from database models and APIs to the interface people actually use. Open a live demo or dive into the source."
        />

        <Stagger className="grid gap-7 md:grid-cols-2" stagger={0.12} amount={0.1}>
          {projects.map((project, index) => (
            <StaggerItem key={project.title} y={34}>
              <motion.div
                whileHover={{ y: -7 }}
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
                className="h-full"
              >
                <SpotlightCard className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[rgba(15,23,42,0.07)] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-shadow duration-500 hover:shadow-[0_34px_70px_-34px_rgba(15,23,42,0.45)]">
                  {/* Image */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={project.image}
                      alt={`${project.title} preview`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1020]/50 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />

                    <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-md">
                      {project.tagline}
                    </span>

                    <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:opacity-100">
                      <ArrowUpRight size={17} />
                    </span>

                    <div
                      className={`pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t ${project.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                    />
                  </div>

                  {/* Body */}
                  <div className="relative z-10 flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-xl font-bold tracking-tight text-[#0b1020] sm:text-[1.35rem]">
                        {project.title}
                      </h3>
                      <span className="mt-1 text-[11px] font-semibold text-[#b3b9c7]">
                        0{index + 1}
                      </span>
                    </div>

                    <p className="mt-3 flex-1 text-[14px] leading-7 text-[#5b6478]">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-indigo-50/80 px-2.5 py-1 text-[11.5px] font-medium text-indigo-700 ring-1 ring-indigo-100/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-[rgba(15,23,42,0.06)] pt-5">
                      <div className="flex items-center gap-2">
                        {project.live ? (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary h-9 px-3.5 text-[12.5px]"
                          >
                            <ExternalLink size={14} />
                            Live demo
                          </a>
                        ) : null}

                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title} source on GitHub`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(15,23,42,0.1)] text-[#0b1020] transition-colors hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                        >
                          <FaGithub size={16} />
                        </a>
                      </div>

                      <a
                        href={project.live || project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Explore ${project.title}`}
                        className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-indigo-600 transition-colors hover:text-indigo-800"
                      >
                        Explore
                        <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>

        {/* More projects */}
        <div className="mt-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="mb-8 flex flex-wrap items-end justify-between gap-3"
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-indigo-600">
                More builds
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#0b1020]">
                Smaller ideas, shipped end to end
              </h3>
            </div>
            <p className="max-w-sm text-[13.5px] leading-6 text-[#5b6478]">
              Experiments and practice apps — each one live and open source.
            </p>
          </motion.div>

          <Stagger
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            stagger={0.07}
            amount={0.08}
          >
            {moreProjects.map((project, index) => (
              <StaggerItem key={project.title} y={22}>
                <div className="group flex h-full flex-col rounded-2xl border border-[rgba(15,23,42,0.07)] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-[0_24px_45px_-30px_rgba(15,23,42,0.35)]">
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 text-[11px] font-bold text-white">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {project.live ? (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title} live`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#5b6478] transition-colors hover:bg-indigo-50 hover:text-indigo-700"
                        >
                          <ExternalLink size={15} />
                        </a>
                      ) : null}
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} on GitHub`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#5b6478] transition-colors hover:bg-indigo-50 hover:text-indigo-700"
                      >
                        <FaGithub size={15} />
                      </a>
                    </div>
                  </div>

                  <h4 className="mt-4 text-[15px] font-bold tracking-tight text-[#0b1020]">
                    {project.title}
                  </h4>
                  <p className="mt-2 flex-1 text-[13px] leading-6 text-[#5b6478]">
                    {project.description}
                  </p>
                  <p className="mt-4 text-[11px] font-medium text-[#8a93a6]">
                    {project.technologies.join(" · ")}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-12 flex justify-center"
        >
          <a
            href="https://github.com/kandregulasurya"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary group"
          >
            <FaGithub size={17} />
            Explore all repositories
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
