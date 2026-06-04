import { ArrowUp } from "lucide-react";
import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">

      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 py-8">

        <div
          className="
          flex
          flex-col
          md:flex-row
          items-center
          justify-between
          gap-6
          "
        >

          {/* Left Side */}
          <div className="text-center md:text-left">

            <div className="flex items-center gap-2 justify-center md:justify-start">

              <div
                className="
                w-10
                h-10
                bg-gradient-to-r
                from-indigo-600
                to-purple-600
                text-white
                flex
                items-center
                justify-center
                font-bold
                "
                style={{
                  clipPath:
                    "polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%)",
                }}
              >
                SK
              </div>

              <h3 className="font-bold text-lg">
                Surya Kandregula
              </h3>

            </div>

            <p className="text-gray-500 mt-3">
              Full Stack Developer &
              Application Security Engineer
            </p>

          </div>

          {/* Center Social Links */}

          <div className="flex items-center gap-5">

            <a
              href="https://github.com/kandregulasurya"
              target="_blank"
              rel="noopener noreferrer"
              className="
              w-10
              h-10
              rounded-full
              border
              flex
              items-center
              justify-center
              hover:bg-black
              hover:text-white
              transition
              "
            >
              <FaGithub size={18} />
            </a>

            <a
              href="https://linkedin.com/in/surya-kandregula"
              target="_blank"
              rel="noopener noreferrer"
              className="
              w-10
              h-10
              rounded-full
              border
              flex
              items-center
              justify-center
              hover:bg-blue-600
              hover:text-white
              transition
              "
            >
              <FaLinkedin size={18} />
            </a>

          </div>

          {/* Right Side */}

          <a
            href="#home"
            className="
            w-12
            h-12
            rounded-full
            bg-indigo-600
            text-white
            flex
            items-center
            justify-center
            hover:scale-110
            transition
            "
          >
            <ArrowUp size={20} />
          </a>

        </div>

        {/* Bottom Line */}

        <div
          className="
          border-t
          border-gray-200
          mt-8
          pt-6
          text-center
          "
        >
          <p className="text-gray-500 text-sm">
  © {new Date().getFullYear()} Surya Kandregula.
  Designed & Developed by Surya.
</p>
        </div>

      </div>

    </footer>
  );
}