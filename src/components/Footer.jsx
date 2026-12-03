import Link from "next/link";
import { ArrowUpRight, Heart } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import Reveal from "./ui/Reveal";

const nav = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[rgba(15,23,42,0.07)] bg-[#0b1020] text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent" />
      <div className="pointer-events-none absolute -bottom-32 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-3xl" />

      <div className="section-container relative py-14">
        <Reveal y={20}>
          <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-start">
            <div>
              <div className="flex items-center gap-2.5">
                <div
                  className="flex h-10 w-10 items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600 text-[12px] font-extrabold text-white"
                  style={{
                    clipPath:
                      "polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%)",
                  }}
                >
                  SK
                </div>
                <div>
                  <h3 className="font-bold tracking-tight">Surya Kandregula</h3>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">
                    Full Stack &amp; AppSec
                  </p>
                </div>
              </div>

              <p className="mt-5 max-w-sm text-[14px] leading-7 text-white/55">
                Building secure, scalable and thoughtful web products — one
                carefully engineered detail at a time.
              </p>

              <a
                href="mailto:surya.devbox@gmail.com"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-300 transition-colors hover:text-white"
              >
                surya.devbox@gmail.com
                <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
                  Navigate
                </p>
                <ul className="mt-4 space-y-2.5">
                  {nav.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="group inline-flex items-center gap-1.5 text-[13.5px] text-white/60 transition-colors hover:text-white"
                      >
                        <span className="h-px w-0 bg-indigo-400 transition-all duration-300 group-hover:w-3" />
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
                  Connect
                </p>
                <div className="mt-4 flex gap-2.5">
                  <a
                    href="https://github.com/kandregulasurya"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] text-white/80 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#0b1020]"
                  >
                    <FaGithub size={17} />
                  </a>
                  <a
                    href="https://linkedin.com/in/surya-kandregula"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] text-white/80 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#0A66C2] hover:text-white"
                  >
                    <FaLinkedin size={17} />
                  </a>
                </div>

                <p className="mt-5 text-[11px] leading-5 text-white/35">
                  Open to full-time, freelance and security-focused roles.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-[12px] text-white/40">
            © {new Date().getFullYear()} Surya Kandregula. All rights reserved.
          </p>

          <p className="inline-flex items-center gap-1.5 text-[12px] text-white/40">
            Designed &amp; built with
            <Heart size={12} className="fill-indigo-400 text-indigo-400" />
            using Next.js &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
