"use client";

import Link from "next/link";
import { Menu, X, Download } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <nav className="w-full bg-white shadow-sm border-b border-gray-100">

        <div className="w-full px-[5px] h-20 flex items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-2">
  <div
    className="w-14 h-14 bg-indigo-600 p-[2px]"
    style={{
      clipPath:
        "polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%)",
    }}
  >
    <div
      className="
        w-full
        h-full
        bg-white
        text-indigo-600
        font-bold
        flex
        items-center
        justify-center
      "
      style={{
        clipPath:
          "polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%)",
      }}
    >
      SK
    </div>
  </div>

  <h1 className="font-semibold text-sm md:text-lg">
    Surya Kandregula
  </h1>
</div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8 font-medium">
            <Link href="#home"
            className="transition-all duration-300 hover:text-blue-600 hover:-translate-y-1">Home</Link>
            <Link href="#about"
            className="transition-all duration-300 hover:text-blue-600 hover:-translate-y-1">About</Link>
            <Link href="#skills"
            className="transition-all duration-300 hover:text-blue-600 hover:-translate-y-1">Skills</Link>
            <Link href="#experience"
            className="transition-all duration-300 hover:text-blue-600 hover:-translate-y-1">Experience</Link>
            <Link href="#projects"
            className="transition-all duration-300 hover:text-blue-600 hover:-translate-y-1">Projects</Link>
            <Link href="#contact"className="transition-all duration-300 hover:text-blue-600 hover:-translate-y-1">Contact</Link>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3">

            {/* Desktop Resume Button */}
            <a
              href="/Surya_Kandregula_Resume.pdf"
              download
              className="
              hidden lg:flex
              items-center
              gap-2
              bg-indigo-600
              hover:bg-indigo-700
              text-white
              px-5
              py-2.5
              rounded-xl
              transition
              "
            >
              <Download size={18} />
               Dowload Resume
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden"
            >
              {open ? <X size={28} /> : <Menu size={28} />}
            </button>

          </div>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="lg:hidden border-t bg-white">

            <div className="flex flex-col px-6 py-5 gap-5">

              <Link href="#home" onClick={() => setOpen(false)}>
                Home
              </Link>

              <Link href="#about" onClick={() => setOpen(false)}>
                About
              </Link>

              <Link href="#skills" onClick={() => setOpen(false)}>
                Skills
              </Link>

              <Link href="#experience" onClick={() => setOpen(false)}>
                Experience
              </Link>

              <Link href="#projects" onClick={() => setOpen(false)}>
                Projects
              </Link>

              <Link href="#contact" onClick={() => setOpen(false)}>
                Contact
              </Link>

              {/* Resume Button Inside Mobile Menu */}
              <a
                href="/Surya_Kandregula_Resume.pdf"
                download
                className="
                flex
                items-center
                justify-center
                gap-2
                bg-indigo-600
                hover:bg-indigo-700
                text-white
                py-3
                rounded-xl
                transition
                "
              >
                <Download size={18} />
                Download Resume
              </a>

            </div>

          </div>
        )}

      </nav>
    </header>
  );
}