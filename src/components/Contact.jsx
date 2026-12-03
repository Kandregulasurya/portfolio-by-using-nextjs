"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: "surya.devbox@gmail.com",
    href: "mailto:surya.devbox@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 62819 29437",
    href: "tel:+916281929437",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Andhra Pradesh, India",
    href: null,
  },
];

export default function Contact() {
  const form = useRef();
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const sendEmail = async (event) => {
    event.preventDefault();
    if (status === "sending") return;

    setStatus("sending");
    try {
      await emailjs.sendForm(
        "service_zhkdayc",
        "template_y26z9ms",
        form.current,
        "QX6Bka8DyMcXjaOPb"
      );
      form.current.reset();
      setStatus("success");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="section-pad relative overflow-hidden bg-[#f7f7fb]"
    >
      <div className="dot-pattern pointer-events-none absolute inset-0 opacity-30" />
      <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-indigo-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-purple-200/40 blur-3xl" />

      <div className="section-container relative">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something"
          highlight="exceptional"
          description="Have a product in mind, a role to fill, or just want to talk shop? My inbox is always open."
        />

        <Reveal y={32}>
          <div className="overflow-hidden rounded-[2rem] border border-[rgba(15,23,42,0.07)] bg-white shadow-[0_40px_90px_-50px_rgba(15,23,42,0.5)]">
            <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
              {/* ---------------- Left — info panel ---------------- */}
              <div className="relative isolate overflow-hidden bg-gradient-to-br from-indigo-600 via-[#5a4fe0] to-purple-700 p-7 sm:p-9 lg:p-10">
                <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full border border-white/15" />
                <div className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 rounded-full border border-white/10" />
                <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

                <div className="relative flex h-full flex-col">
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur">
                    <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-300" />
                    Available for work
                  </span>

                  <h3 className="mt-5 text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
                    Let&apos;s build something great together.
                  </h3>

                  <p className="mt-3 max-w-sm text-[13.5px] leading-6 text-white/70">
                    I&apos;m open to full-time roles, freelance projects and
                    security-focused collaborations. Tell me what you&apos;re
                    working on — I&apos;ll reply within a day.
                  </p>

                  {/* Contact rows */}
                  <div className="mt-7 space-y-2.5">
                    {channels.map((channel) => {
                      const Icon = channel.icon;
                      const inner = (
                        <>
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/15 transition-colors group-hover:bg-white group-hover:text-indigo-600">
                            <Icon size={17} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-[9.5px] font-semibold uppercase tracking-[0.16em] text-white/45">
                              {channel.label}
                            </span>
                            <span className="block truncate text-[13.5px] font-medium text-white">
                              {channel.value}
                            </span>
                          </span>
                          {channel.href ? (
                            <ArrowUpRight
                              size={15}
                              className="shrink-0 text-white/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                            />
                          ) : null}
                        </>
                      );

                      return channel.href ? (
                        <a
                          key={channel.label}
                          href={channel.href}
                          className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-2.5 transition-colors hover:border-white/25 hover:bg-white/[0.12]"
                        >
                          {inner}
                        </a>
                      ) : (
                        <div
                          key={channel.label}
                          className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-2.5"
                        >
                          {inner}
                        </div>
                      );
                    })}
                  </div>

                  {/* Response time */}
                  <div className="mt-5 flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.05] px-3.5 py-3">
                    <Clock size={16} className="text-emerald-300" />
                    <p className="text-[12.5px] text-white/75">
                      <span className="font-semibold text-white">
                        Avg. response time:
                      </span>{" "}
                      under 24 hours
                    </p>
                  </div>

                  {/* Socials */}
                  <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-7">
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

                    <span className="mt-1 w-full text-[10px] font-medium uppercase tracking-[0.14em] text-white/40 sm:mt-0 sm:ml-auto sm:w-auto">
                      Working worldwide
                    </span>
                  </div>
                </div>
              </div>

              {/* ---------------- Right — form ---------------- */}
              <div className="bg-white p-7 sm:p-9 lg:p-10">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-[#0b1020] sm:text-2xl">
                      Send me a message
                    </h3>
                    <p className="mt-1.5 text-[13px] text-[#8a91a3]">
                      Fill in the details and I&apos;ll get back to you.
                    </p>
                  </div>
                  <span className="hidden shrink-0 rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-100 sm:inline-flex">
                    Open
                  </span>
                </div>

                <form ref={form} onSubmit={sendEmail} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Your name">
                      <input
                        type="text"
                        name="user_name"
                        placeholder="Jane Doe"
                        required
                        className="contact-input"
                      />
                    </Field>

                    <Field label="Email address">
                      <input
                        type="email"
                        name="user_email"
                        placeholder="jane@company.com"
                        required
                        className="contact-input"
                      />
                    </Field>
                  </div>

                  <Field label="Subject">
                    <input
                      type="text"
                      name="subject"
                      placeholder="Project inquiry"
                      className="contact-input"
                    />
                  </Field>

                  <Field label="Message">
                    <textarea
                      rows={5}
                      name="message"
                      placeholder="Tell me a little about what you have in mind…"
                      required
                      className="contact-input resize-none"
                    />
                  </Field>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn btn-primary group h-12 w-full disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 size={17} className="animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send
                          size={17}
                          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                        Send message
                      </>
                    )}
                  </button>

                  <div aria-live="polite" className="min-h-[1.25rem]">
                    <AnimatePresence mode="wait">
                      {status === "success" ? (
                        <motion.p
                          key="success"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center justify-center gap-1.5 text-[12.5px] font-medium text-emerald-600"
                        >
                          <CheckCircle2 size={15} />
                          Message sent successfully — thank you!
                        </motion.p>
                      ) : status === "error" ? (
                        <motion.p
                          key="error"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center justify-center gap-1.5 text-[12.5px] font-medium text-rose-600"
                        >
                          <AlertCircle size={15} />
                          Something went wrong — please try again.
                        </motion.p>
                      ) : (
                        <p className="text-center text-[11px] text-[#b3b9c7]">
                          Your details are only used to reply — no spam, ever.
                        </p>
                      )}
                    </AnimatePresence>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#8a91a3]">
        {label}
      </span>
      {children}
    </label>
  );
}

function Social({ href, label, children }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      whileHover={{ y: -2, scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white/85 ring-1 ring-white/15 transition-colors hover:bg-white hover:text-indigo-600"
    >
      {children}
    </motion.a>
  );
}
