"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

import profile from "../assets/surya img.jpg";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-28 lg:pt-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 w-full">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT SIDE */}

          <motion.div
            initial={{ opacity: 0, x: -70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="
                inline-flex
                items-center
                gap-2
                bg-indigo-100
                text-indigo-700
                px-4
                py-2
                rounded-full
                text-sm
                font-medium
              "
            >
              👋 Hello, I'm
            </motion.span>

            <h1
              className="
                mt-6
                font-bold
                leading-tight
                text-5xl
                sm:text-6xl
                lg:text-7xl
              "
            >
              Surya
              <br />

              <span
                className="
                  bg-gradient-to-r
                  from-indigo-600
                  via-purple-600
                  to-pink-600
                  bg-[length:200%_auto]
                  bg-clip-text
                  text-transparent
                  animate-gradient
                "
              >
                Kandregula
              </span>
            </h1>

            <h2
              className="
                mt-6
                text-xl
                md:text-2xl
                font-semibold
              "
            >
              Full Stack Developer &
              <br />

              <span className="text-indigo-600">
                Application Security Engineer
              </span>
            </h2>

            <p
              className="
                mt-6
                text-gray-600
                max-w-xl
                mx-auto
                lg:mx-0
                leading-8
              "
            >
              I build secure, scalable and modern web
              applications using MERN Stack and apply
              security best practices to protect what
              matters.
            </p>

            {/* BUTTONS */}

            <div
              className="
                mt-8
                flex
                flex-col
                sm:flex-row
                gap-4
                justify-center
                lg:justify-start
              "
            >
              <motion.button
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                className="
                  px-6
                  py-3
                  rounded-xl
                  bg-indigo-600
                  text-white
                  font-medium
                  flex
                  items-center
                  justify-center
                  gap-2
                "
              >
                <Link href="#contact">Let's Work Together</Link>
                <ArrowRight size={18} />
              </motion.button>

              <motion.button
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                className="
                  px-6
                  py-3
                  rounded-xl
                  border
                  border-gray-300
                  font-medium
                  flex
                  items-center
                  justify-center
                  gap-2
                "
              >
                <Link href="#projects">View My Work</Link>
                <ExternalLink size={18} />
              </motion.button>
            </div>

            {/* SOCIAL LINKS */}

            <div
              className="
                mt-10
                flex
                flex-wrap
                gap-6
                justify-center
                lg:justify-start
                text-sm
              "
            >
              <a
                href="https://github.com/kandregulasurya"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex items-center gap-2
                  hover:text-indigo-600
                  transition
                "
              >
                <FaGithub size={18} />
                GitHub
              </a>

              <a
                href="https://linkedin.com/in/surya-kandregula"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex items-center gap-2
                  hover:text-indigo-600
                  transition
                "
              >
                <FaLinkedin size={18} />
                LinkedIn
              </a>

              <a
                href="mailto:surya.devbox@gmail.com"
                className="
                  flex items-center gap-2
                  hover:text-indigo-600
                  transition"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Mail size={18} />
                Email
              </a>

              <span className="flex items-center gap-2">
                <MapPin size={18} />
                Andhra Pradesh, India
              </span>
            </div>
          </motion.div>

          {/* RIGHT SIDE */}

          <motion.div
            initial={{ opacity: 0, x: 70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center"
          >

            {/* OUTER ROTATING RING */}

            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
              }}
              className="
                absolute
                w-[320px]
                h-[320px]
                md:w-[450px]
                md:h-[450px]
                border
                border-indigo-200
                rounded-full
              "
            />

            {/* INNER ROTATING RING */}

            <motion.div
              animate={{
                rotate: -360,
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
              className="
                absolute
                w-[280px]
                h-[280px]
                md:w-[400px]
                md:h-[400px]
                border
                border-indigo-100
                rounded-full
              "
            />

            {/* PROFILE IMAGE */}

            <motion.div
              animate={{
                y: [0, -15, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                relative
                w-[250px]
                h-[250px]
                sm:w-[320px]
                sm:h-[320px]
                md:w-[380px]
                md:h-[380px]
                rounded-full
                overflow-hidden
                shadow-[0_0_60px_rgba(99,102,241,0.4)]
              "
            >
              <Image
                src={profile}
                alt="Surya"
                fill
                priority
                className="object-cover"
              />
            </motion.div>

            {/* FLOATING BADGES */}

            {[
              {
                text: "⚛ React.js",
                pos: "top-10 left-0",
                delay: 0,
              },
              {
                text: "🟢 Node.js",
                pos: "top-20 right-0",
                delay: 0.5,
              },
              {
                text: "🍃 MongoDB",
                pos: "bottom-24 left-0",
                delay: 1,
              },
              {
                text: "🛡 Security",
                pos: "bottom-10 right-0",
                delay: 1.5,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                animate={{
                  y: [0, -12, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: item.delay,
                }}
                className={`
                  hidden
                  md:flex
                  absolute
                  ${item.pos}
                  bg-white
                  px-4
                  py-2
                  rounded-xl
                  shadow-lg
                  backdrop-blur-md
                `}
              >
                {item.text}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}