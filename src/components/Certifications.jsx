import {
  Award,
  Shield,
  Code,
  BadgeCheck,
} from "lucide-react";

const certifications = [
  {
    title: "Cybersecurity Virtual Internship",
    issuer: "Cyber X",
    icon: <Shield size={24} />,
    color: "text-red-500",
  },
  {
    title: "Web Development Virtual Internship",
    issuer: "Tech of Town",
    icon: <Code size={24} />,
    color: "text-blue-500",
  },
  {
    title: "Python Basics",
    issuer: "HackerRank",
    icon: <Award size={24} />,
    color: "text-green-500",
  },
  {
    title: "React.js Basics",
    issuer: "HackerRank",
    icon: <BadgeCheck size={24} />,
    color: "text-purple-500",
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="py-20 bg-[#fafafa]"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12">

        {/* Heading */}

        <div className="text-center mb-14">
          <span className="text-indigo-600 font-semibold">
            CERTIFICATIONS
          </span>

          <h2 className="text-4xl font-bold mt-3">
            Achievements & Certifications
          </h2>

          <p className="mt-4 text-gray-500">
            Certifications and learning milestones
            completed throughout my journey.
          </p>
        </div>

        {/* Cards */}

        <div
          className="
          grid
          grid-cols-1
          sm:grid-cols-2
          xl:grid-cols-4
          gap-6
          "
        >
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="
              certification-card
              p-6
              "
            >
              <div
                className={`
                ${cert.color}
                mb-5
                `}
              >
                {cert.icon}
              </div>

              <h3
                className="
                text-lg
                font-bold
                "
              >
                {cert.title}
              </h3>

              <p
                className="
                mt-3
                text-gray-500
                "
              >
                {cert.issuer}
              </p>

              <div
                className="
                mt-5
                inline-flex
                px-3
                py-1
                rounded-full
                bg-indigo-50
                text-indigo-600
                text-sm
                "
              >
                Certified
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}