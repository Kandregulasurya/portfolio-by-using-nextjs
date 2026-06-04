import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import foodimg from "../assets/food delivary website img.png"
import etms from "../assets/employee ms ui.png"
import Image from "next/image";

const projects = [
  {
    title: "Food Delivery Web Application",
    description:
      "Full-stack food delivery application built using MERN stack with authentication and order management.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
    ],
    image: foodimg,
      link: "https://github.com/Kandregulasurya/Food-Devlivery-website"
  },

  {
    title: "Employee Task Management System",
    description:
      "Role-based task management platform with secure authentication and CRUD operations.",
    technologies: [
      "React",
      "Node.js",
      "MongoDB",
      "JWT",
    ],
    image: etms ,
      link: "https://github.com/Kandregulasurya/employee-task-manager-mern"
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 bg-[#fafafa]"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12">

        {/* Heading */}

        <div className="text-center mb-14">
          <span className="text-indigo-600 font-semibold">
            PROJECTS
          </span>

          <h2 className="text-4xl font-bold mt-3">
            Featured Projects
          </h2>

          <p className="mt-4 text-gray-500">
            Some of the projects I have worked on.
          </p>
        </div>

        {/* Projects Grid */}

        <div
          className="
          grid
          grid-cols-1
          md:grid-cols-2
          gap-8
          "
        >
          {projects.map((project, index) => (
            <div
              key={index}
              className="
              project-card
              overflow-hidden
              "
            >

              {/* Image */}

              <div className="overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  className="
                  w-full
                  h-56
                  object-cover
                  transition-transform
                  duration-500
                  hover:scale-105
                  "
                />
              </div>

              {/* Content */}

              <div className="p-6">

                <h3 className="text-2xl font-bold">
                  {project.title}
                </h3>

                <p className="mt-4 text-gray-600 leading-7">
                  {project.description}
                </p>

                {/* Tech Stack */}

                <div
                  className="
                  flex
                  flex-wrap
                  gap-2
                  mt-5
                  "
                >
                  {project.technologies.map(
                    (tech) => (
                      <span
                        key={tech}
                        className="
                        px-3
                        py-1
                        text-sm
                        bg-indigo-50
                        text-indigo-600
                        rounded-full
                        "
                      >
                        {tech}
                      </span>
                    )
                  )}
                </div>

                {/* Buttons */}

                <div
                  className="
                  flex
                  flex-wrap
                  gap-4
                  mt-6
                  "
                >
                 
                    
                    <a href={project.link}
                       target="_blank"
                       rel="noopener noreferrer"
                       className="
                    primary-btn
                    flex
                    items-center
                    gap-2
                    "
                    ><FaGithub size={18} />GitHub</a> 
                 

                  

                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}