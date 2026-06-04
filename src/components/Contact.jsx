"use client";

import { useRef } from "react";
import emailjs from "@emailjs/browser";

import {
  Mail,
  Phone,
  MapPin,
  Send,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

export default function Contact() {
  const form = useRef();

  const sendEmail = async (e) => {
    e.preventDefault();

    try {
      await emailjs.sendForm(
        "service_zhkdayc",
        "template_y26z9ms",
        form.current,
        "QX6Bka8DyMcXjaOPb"
      );

      alert("✅ Message Sent Successfully!");
      form.current.reset();
    } catch (error) {
      console.error(error);
      alert("❌ Failed to send message.");
    }
  };

  return (
    <section
      id="contact"
      className="py-20 bg-[#fafafa]"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12">

        {/* Heading */}
        <div className="text-center mb-14">
          <span className="text-indigo-600 font-semibold">
            CONTACT
          </span>

          <h2 className="text-4xl font-bold mt-3">
            Let's Connect
          </h2>

          <p className="mt-4 text-gray-500">
            Have a project in mind? Let's build
            something amazing together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">

          {/* Left Side */}
          <div className="contact-card p-8">

            <h3 className="text-2xl font-bold mb-6">
              Contact Information
            </h3>

            <div className="space-y-6">

              <div className="contact-item">
                <Mail size={20} />
                <span>
                  surya.devbox@gmail.com
                </span>
              </div>

              <div className="contact-item">
                <Phone size={20} />
                <span>
                  +91 6281929437
                </span>
              </div>

              <div className="contact-item">
                <MapPin size={20} />
                <span>
                  Andhra Pradesh, India
                </span>
              </div>

              <a
                href="https://linkedin.com/in/surya-kandregula"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <FaLinkedin size={20} />
                <span>LinkedIn Profile</span>
              </a>

              <a
                href="https://github.com/kandregulasurya"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <FaGithub size={20} />
                <span>GitHub Profile</span>
              </a>

            </div>

          </div>

          {/* Right Side */}
          <div className="contact-card p-8">

            <h3 className="text-2xl font-bold mb-6">
              Send a Message
            </h3>

            <form
              ref={form}
              onSubmit={sendEmail}
              className="space-y-5"
            >

              <input
                type="text"
                name="user_name"
                placeholder="Your Name"
                required
                className="contact-input"
              />

              <input
                type="email"
                name="user_email"
                placeholder="Your Email"
                required
                className="contact-input"
              />

              <textarea
                rows={5}
                name="message"
                placeholder="Your Message"
                required
                className="contact-input resize-none"
              />

              <button
                type="submit"
                className="
                primary-btn
                flex
                items-center
                gap-2
                "
              >
                <Send size={18} />
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}