"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  User,
} from "lucide-react";

import SectionHeading from "./ui/SectionHeading";
import Reveal, { Stagger, StaggerItem } from "./ui/Reveal";
import AnimatedCounter from "./ui/AnimatedCounter";

const info = [
  { icon: User, label: "Name", value: "Kandregula Surya" },
  { icon: GraduationCap, label: "Education", value: "B.Tech (CSE — AI & ML)" },
  { icon: MapPin, label: "Location", value: "Andhra Pradesh, India" },
  { icon: Mail, label: "Email", value: "surya.devbox@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 62819 29437" },
  { icon: Briefcase, label: "Availability", value: "Open to opportunities", green: true },
];

const highlights = [
  "Secure by design",
  "Performance obsessed",
  "Product-minded",
];

const stats = [
  { value: 10, suffix: "+", label: "Projects shipped" },
  { value: 300, suffix: "+", label: "Contributions" },
  { value: 4, suffix: "", label: "Certifications" },
];

export default function About() {
  return (
    <section id="about" className="section-pad relative overflow-hidden bg-white">
      <div className="pointer-events-none absolute -left-32 top-1/4 h-72 w-72 rounded-full bg-indigo-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-purple-100/50 blur-3xl" />

      <div className="section-container relative">
        <SectionHeading
          eyebrow="About me"
          title="Get to know"
          highlight="the developer"
          description="A computer science engineer who cares as much about the security of an application as the experience of using it."
        />

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left — story */}
          <Reveal className="h-full" y={34}>
            <div className="gradient-border h-full p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <span className="icon-tile">
                  <User size={20} />
                </span>
                <h3 className="text-2xl font-bold tracking-tight text-[#0b1020]">
                  Who am I?
                </h3>
              </div>

              <p className="mt-6 text-[15px] leading-8 text-[#5b6478]">
                I&apos;m a B.Tech graduate in Computer Science (AI &amp; ML) with
                a genuine passion for building secure, scalable and modern web
                applications. What started as curiosity about how the web works
                turned into a career shipping full-stack products end to end.
              </p>

              <p className="mt-4 text-[15px] leading-8 text-[#5b6478]">
                I have hands-on experience across the MERN ecosystem — React,
                Next.js, Node.js, Express and MongoDB — along with application
                security practices like the OWASP Top 10, threat modelling and
                penetration testing. I enjoy working where product engineering
                meets security engineering.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {highlights.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-indigo-50/70 px-3 py-1.5 text-xs font-semibold text-indigo-700"
                  >
                    <Sparkles size={12} />
                    {tag}
                  </span>
                ))}
              </div>

              {/* Stats */}
              <div className="mt-8 grid grid-cols-3 divide-x divide-[rgba(15,23,42,0.07)] rounded-2xl border border-[rgba(15,23,42,0.07)] bg-[#fbfbfe] py-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="px-3 text-center">
                    <p className="text-2xl font-bold tracking-tight text-[#0b1020] sm:text-[1.7rem]">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-[#8a91a3]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <motion.a
                href="#contact"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="btn btn-primary mt-7 inline-flex"
              >
                Let&apos;s build something
                <ArrowUpRight size={17} />
              </motion.a>
            </div>
          </Reveal>

          {/* Right — details */}
          <Reveal delay={0.12} y={34} className="h-full">
            <div className="card h-full p-7 sm:p-9">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold tracking-tight text-[#0b1020]">
                  Personal information
                </h3>
                <span className="hidden rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-100 sm:inline-flex">
                  Verified
                </span>
              </div>

              <Stagger
                className="mt-7 grid gap-4 sm:grid-cols-2"
                stagger={0.07}
                amount={0.15}
              >
                {info.map((entry) => {
                  const Icon = entry.icon;
                  return (
                    <StaggerItem key={entry.label}>
                      <motion.div
                        whileHover={{ y: -3 }}
                        transition={{ type: "spring", stiffness: 320, damping: 24 }}
                        className="group h-full rounded-2xl border border-[rgba(15,23,42,0.07)] bg-[#fbfbfe] p-4 transition-colors hover:border-indigo-200 hover:bg-white hover:shadow-[0_16px_34px_-24px_rgba(15,23,42,0.4)]"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-indigo-600 ring-1 ring-[rgba(15,23,42,0.06)] transition group-hover:bg-indigo-50">
                            <Icon size={15} />
                          </span>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8a91a3]">
                            {entry.label}
                          </p>
                        </div>

                        <p
                          className={`mt-2.5 text-[13px] font-medium break-words ${
                            entry.green ? "text-emerald-600" : "text-[#2b3348]"
                          }`}
                        >
                          {entry.green ? (
                            <span className="inline-flex items-center gap-1.5">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                              {entry.value}
                            </span>
                          ) : (
                            entry.value
                          )}
                        </p>
                      </motion.div>
                    </StaggerItem>
                  );
                })}
              </Stagger>

              <div className="mt-6 rounded-2xl border border-dashed border-indigo-200/70 bg-indigo-50/40 p-4">
                <p className="text-[13px] leading-6 text-[#5b6478]">
                  <span className="font-semibold text-[#0b1020]">
                    Open to:
                  </span>{" "}
                  full-stack engineering, application security and product
                  roles — remote or on-site.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
