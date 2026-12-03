"use client";

import { motion } from "framer-motion";
import {
  Database,
  Monitor,
  Server,
  Shield,
  Sparkles,
  Star,
  Wrench,
} from "lucide-react";

import SectionHeading from "./ui/SectionHeading";
import { Stagger, StaggerItem } from "./ui/Reveal";

const skills = [
  {
    title: "Frontend",
    icon: Monitor,
    gradient: "from-blue-500 to-cyan-400",
    tint: "bg-blue-50 text-blue-600 ring-blue-100",
    items: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend",
    icon: Server,
    gradient: "from-teal-500 to-emerald-400",
    tint: "bg-teal-50 text-teal-600 ring-teal-100",
    items: ["Node.js", "Express.js", "REST APIs", "Authentication", "JWT"],
  },
  {
    title: "Database",
    icon: Database,
    gradient: "from-orange-500 to-amber-400",
    tint: "bg-orange-50 text-orange-600 ring-orange-100",
    items: ["MongoDB", "MySQL", "Mongoose", "Schema design"],
  },
  {
    title: "Security",
    icon: Shield,
    gradient: "from-rose-500 to-red-400",
    tint: "bg-rose-50 text-rose-600 ring-rose-100",
    items: ["OWASP Top 10", "Burp Suite", "OWASP ZAP", "Nmap", "Wireshark", "IAM"],
  },
  {
    title: "Tools",
    icon: Wrench,
    gradient: "from-purple-500 to-fuchsia-400",
    tint: "bg-purple-50 text-purple-600 ring-purple-100",
    items: ["Git & GitHub", "VS Code", "Postman", "Vercel", "Docker"],
  },
  {
    title: "Foundations",
    icon: Star,
    gradient: "from-sky-500 to-indigo-400",
    tint: "bg-sky-50 text-sky-600 ring-sky-100",
    items: ["Python", "DSA", "SDLC", "GRC concepts", "Communication"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative overflow-hidden bg-[#f7f7fb]">
      <div className="dot-pattern pointer-events-none absolute inset-0 opacity-[0.35]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#f7f7fb] via-transparent to-[#f7f7fb]" />

      <div className="section-container relative">
        <SectionHeading
          eyebrow="Skills & expertise"
          title="The toolkit behind"
          highlight="the work"
          description="A full-stack skill set with a security-first mindset — from crafting interfaces to hardening APIs."
        />

        <Stagger
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          stagger={0.08}
          amount={0.12}
        >
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <StaggerItem key={skill.title} y={30}>
                <motion.article
                  whileHover={{ y: -7 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className="group relative h-full overflow-hidden rounded-3xl border border-[rgba(15,23,42,0.07)] bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(15,23,42,0.35)]"
                >
                  {/* Accent bar */}
                  <span
                    className={`absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r ${skill.gradient} transition-transform duration-500 ease-out group-hover:scale-x-100`}
                  />

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-xl ring-1 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105 ${skill.tint}`}
                      >
                        <Icon size={20} />
                      </span>
                      <h3 className="text-lg font-bold tracking-tight text-[#0b1020]">
                        {skill.title}
                      </h3>
                    </div>
                    <span className="text-[11px] font-semibold text-[#b3b9c7]">
                      0{skills.indexOf(skill) + 1}
                    </span>
                  </div>

                  <div className="mt-5 h-px w-full bg-gradient-to-r from-[rgba(15,23,42,0.08)] to-transparent" />

                  <ul className="mt-4 space-y-2.5">
                    {skill.items.map((skillItem) => (
                      <li
                        key={skillItem}
                        className="flex items-center gap-2.5 text-[13.5px] text-[#5b6478] transition-colors duration-300 group-hover:text-[#2b3348]"
                      >
                        <span className="relative flex h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-300">
                          <span
                            className={`absolute inset-0 rounded-full bg-gradient-to-r ${skill.gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                          />
                        </span>
                        {skillItem}
                      </li>
                    ))}
                  </ul>
                </motion.article>
              </StaggerItem>
            );
          })}
        </Stagger>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[rgba(15,23,42,0.07)] bg-white/70 px-6 py-4 backdrop-blur sm:flex-row"
        >
          <p className="inline-flex items-center gap-2 text-sm text-[#5b6478]">
            <Sparkles size={16} className="text-indigo-500" />
            Currently deepening my knowledge in
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {["Cloud Security", "System Design", "AWS", "DevSecOps"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[rgba(15,23,42,0.08)] bg-white px-3 py-1 text-xs font-medium text-[#3d465c]"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
