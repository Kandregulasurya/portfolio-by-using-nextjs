"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const RESUME = "/Resume_Sk%20(2).pdf";
const easeOutExpo = [0.16, 1, 0.3, 1];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const sections = links
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActive(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.15, 0.4, 0.75] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -96, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: easeOutExpo }}
      className="fixed inset-x-0 top-0 z-[70]"
    >
      {/* Solid glass bar — always opaque enough that page content never bleeds through */}
      <div
        className={`absolute inset-0 -z-10 border-b backdrop-blur-xl transition-all duration-300 ${
          scrolled || open
            ? "border-[rgba(15,23,42,0.08)] bg-[#f7f7fb] shadow-[0_14px_36px_-26px_rgba(15,23,42,0.45)]"
            : "border-[rgba(15,23,42,0.05)] bg-[#f7f7fb]/95"
        }`}
      />

      <nav className="section-container flex h-[72px] items-center justify-between gap-4">
        {/* Logo */}
        <Link
          href="#home"
          className="group flex shrink-0 items-center gap-2.5"
          aria-label="Surya Kandregula — home"
        >
          <motion.div
            whileHover={{ rotate: 12, scale: 1.06 }}
            transition={{ type: "spring", stiffness: 320, damping: 18 }}
            className="flex h-10 w-10 items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-600 p-[2px]"
            style={{
              clipPath:
                "polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%)",
            }}
          >
            <div
              className="flex h-full w-full items-center justify-center bg-white text-[13px] font-extrabold tracking-tight text-indigo-600"
              style={{
                clipPath:
                  "polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%)",
              }}
            >
              SK
            </div>
          </motion.div>

          <div className="leading-tight">
            <p className="text-[15px] font-bold tracking-tight text-[#0b1020]">
              Surya Kandregula
            </p>
            <p className="hidden text-[10px] font-medium uppercase tracking-[0.18em] text-[#8a91a3] sm:block">
              Full Stack Developer
            </p>
          </div>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => {
            const isActive = active === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300 ${
                  isActive
                    ? "text-indigo-600"
                    : "text-[#4b5566] hover:text-[#0b1020]"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-indigo-50 ring-1 ring-indigo-100"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Right side */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={RESUME}
            download
            className="btn btn-primary hidden h-10 gap-2 px-4 text-[13px] lg:inline-flex"
          >
            <Download size={16} />
            Resume
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[rgba(15,23,42,0.1)] bg-white text-[#0b1020] transition hover:border-indigo-300 hover:text-indigo-600 lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "close" : "open"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* Mobile sheet */}
      <AnimatePresence>
        {open ? (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-x-0 bottom-0 top-[72px] -z-10 bg-[#0b1020]/25 backdrop-blur-sm lg:hidden"
            />

            <motion.div
              key="sheet"
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              transition={{ duration: 0.35, ease: easeOutExpo }}
              className="overflow-hidden border-b border-[rgba(15,23,42,0.08)] bg-white shadow-[0_30px_50px_-30px_rgba(15,23,42,0.4)] lg:hidden"
            >
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: { staggerChildren: 0.05, delayChildren: 0.06 },
                  },
                }}
                className="section-container flex flex-col gap-1 py-3"
              >
                {links.map((link) => (
                  <motion.div
                    key={link.href}
                    variants={{
                      hidden: { opacity: 0, x: -14 },
                      visible: { opacity: 1, x: 0 },
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium text-[#3d465c] transition hover:bg-indigo-50 hover:text-indigo-600"
                    >
                      {link.label}
                      <span className="text-[10px] font-semibold uppercase tracking-widest text-[#b3b9c7]">
                        0{links.indexOf(link) + 1}
                      </span>
                    </Link>
                  </motion.div>
                ))}

                <motion.a
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  href={RESUME}
                  download
                  className="btn btn-primary mt-2 mb-2 w-full"
                  onClick={() => setOpen(false)}
                >
                  <Download size={17} />
                  Download Resume
                </motion.a>
              </motion.div>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
