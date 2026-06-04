import {
  Monitor,
  Server,
  Database,
  Shield,
  Wrench,
  Star,
} from "lucide-react";

const skills = [
  {
    title: "Frontend",
    icon: <Monitor size={20} />,
    color: "text-blue-500",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js",
      "Tailwind CSS",
      "Next.js",
    ],
  },
  {
    title: "Backend",
    icon: <Server size={20} />,
    color: "text-cyan-500",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Authentication",
      "JWT",
    ],
  },
  {
    title: "Database",
    icon: <Database size={20} />,
    color: "text-orange-500",
    items: [
      "MongoDB",
      "MySQL",
    ],
  },
  {
    title: "Security",
    icon: <Shield size={20} />,
    color: "text-red-500",
    items: [
      "OWASP Top 10",
      "Burp Suite",
      "OWASP ZAP",
      "Nmap",
      "Wireshark",
      "IAM",
    ],
  },
  {
    title: "Tools",
    icon: <Wrench size={20} />,
    color: "text-purple-500",
    items: [
      "Git & GitHub",
      "VS Code",
      "Postman",
    ],
  },
  {
    title: "Others",
    icon: <Star size={20} />,
    color: "text-sky-500",
    items: [
      "Python",
      "DSA",
      "SDLC",
      "GRC Concepts",
      "Communication",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12">

        <div className="mb-10">
          <h2 className="text-3xl font-bold">
            Skills & Expertise
          </h2>
        </div>

        <div
          className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          xl:grid-cols-6
          gap-4
          "
        >
          {skills.map((skill) => (
            <div
              key={skill.title}
              className="
              bg-white
              border
              border-gray-200
              rounded-2xl
              p-5
              hover:shadow-lg
              hover:-translate-y-1
              transition-all
              duration-300
              "
            >
              <div className="flex items-center gap-2 mb-4">
                <span className={skill.color}>
                  {skill.icon}
                </span>

                <h3 className="font-semibold">
                  {skill.title}
                </h3>
              </div>

              <ul className="space-y-3">
                {skill.items.map((item) => (
                  <li
                    key={item}
                    className="
                    flex
                    items-center
                    gap-2
                    text-sm
                    text-gray-600
                    "
                  >
                    <span
                      className="
                      w-1.5
                      h-1.5
                      rounded-full
                      bg-indigo-500
                      "
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}