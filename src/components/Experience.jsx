import {
  Briefcase,
  Calendar,
  MapPin,
} from "lucide-react";

const experiences = [
  {
    role: "Application Security & Web Development Intern",
    company: "cyber x",
    duration: "Dec 2025 - May 2026",
    location: "Remote",
    description:
      "Developed secure web applications and performed vulnerability assessments using OWASP ZAP, Burp Suite and Wireshark.",
  },
  {
    role: "Full Stack Web Developer Intern",
    company: "Tech of Town",
    duration: "Mar 2026 - Present",
    location: "Freelancing",
    description:
      "Built scalable MERN applications, integrated APIs and authentication systems.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-20 bg-[#fafafa]"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12">

        {/* Heading */}
        <div className="text-center mb-16">
          <span className="text-indigo-600 font-semibold">
            EXPERIENCE
          </span>

          <h2 className="text-4xl font-bold mt-3">
            Professional Journey
          </h2>

          <p className="text-gray-500 mt-4">
            My experience in development and security.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">

          <div
            className="
            hidden md:block
            absolute
            left-5
            top-0
            h-full
            timeline-line
            "
          />

          {experiences.map((exp, index) => (
            <div
              key={index}
              className="
              relative
              pl-0
              md:pl-20
              mb-10
              "
            >

              {/* Timeline Icon */}
              <div
                className="
                hidden
                md:flex
                absolute
                left-0
                top-6
                timeline-dot
                "
              >
                <Briefcase
                  size={18}
                  className="text-indigo-600"
                />
              </div>

              {/* Card */}
              <div className="experience-card p-6 md:p-8">

                <div
                  className="
                  flex
                  flex-col
                  lg:flex-row
                  lg:items-center
                  lg:justify-between
                  gap-4
                  "
                >
                  <div>
                    <h3 className="text-xl font-bold">
                      {exp.role}
                    </h3>

                    <p className="text-indigo-600 font-medium">
                      {exp.company}
                    </p>
                  </div>

                  <div
                    className="
                    flex
                    flex-wrap
                    gap-4
                    text-sm
                    text-gray-500
                    "
                  >
                    <span className="flex items-center gap-2">
                      <Calendar size={16} />
                      {exp.duration}
                    </span>

                    <span className="flex items-center gap-2">
                      <MapPin size={16} />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="mt-6 text-gray-600 leading-8">
                  {exp.description}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}