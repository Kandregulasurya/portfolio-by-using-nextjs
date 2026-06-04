import {
  User,
  GraduationCap,
  MapPin,
  Mail,
  Phone,
  Briefcase,
} from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12">

        {/* Heading */}

        <div className="text-center mb-14">
          <span className="text-indigo-600 font-semibold">
            ABOUT ME
          </span>

          <h2 className="mt-3 text-4xl font-bold">
            Get To Know Me
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Passionate Full Stack Developer and
            Application Security Engineer focused on
            building scalable, secure, and user-friendly
            web applications.
          </p>
        </div>

        {/* Main Content */}

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Left Side */}

          <div
            className="
            bg-gray-50
            rounded-3xl
            p-8
            border
            border-gray-100
            shadow-sm
            "
          >
            <h3 className="text-2xl font-bold mb-5">
              Who Am I?
            </h3>

            <p className="text-gray-600 leading-8">
              I'm a B.Tech graduate in Computer Science
              (AI & ML) with a passion for creating
              secure, scalable, and modern web
              applications.

              <br />
              <br />

              I have hands-on experience in Full Stack
              Development using React.js, Next.js,
              Node.js, Express.js, and MongoDB.

              <br />
              <br />

              Along with development, I'm interested
              in Cyber Security,Soc analyst and Application Security
              practices to build safer digital products.
            </p>

            <button
              className="
              mt-8
              bg-indigo-600
              hover:bg-indigo-700
              text-white
              px-6
              py-3
              rounded-xl
              transition
              "
            ><a href="https://linkedin.com/in/surya-kandregula"
              target="_blank"
              rel="noopener noreferrer">Know More</a>
              
            </button>
          </div>

          {/* Right Side */}

          <div
            className="
            bg-gray-50
            rounded-3xl
            p-8
            border
            border-gray-100
            shadow-sm
            "
          >
            <h3 className="text-2xl font-bold mb-8">
              Personal Information
            </h3>

            <div className="grid sm:grid-cols-2 gap-6">

              <InfoCard
                icon={<User size={20} />}
                title="Name"
                value="Kandregule surya"
              />

              <InfoCard
                icon={<GraduationCap size={20} />}
                title="Education"
                value="B.Tech (CSE - AI & ML)"
              />

              <InfoCard
                icon={<MapPin size={20} />}
                title="Location"
                value="Andhra Pradesh, India"
              />

              <InfoCard
                icon={<Mail size={20} />}
                title="Email"
                value="surya.devbox@gmail.com"
              />

              <InfoCard
                icon={<Phone size={20} />}
                title="Phone"
                value="+91 6281929437"
              />

              <InfoCard
                icon={<Briefcase size={20} />}
                title="Availability"
                value="Open To Opportunities"
                green
              />

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

function InfoCard({
  icon,
  title,
  value,
  green = false,
}) {
  return (
    <div
      className="
      bg-white
      rounded-2xl
      p-5
      border
      hover:shadow-md
      transition
      "
    >
      <div className="flex items-center gap-3 mb-3">

        <div className="text-indigo-600">
          {icon}
        </div>

        <h4 className="font-semibold">
          {title}
        </h4>

      </div>

      <p
        className={
          green
            ? "text-green-600 font-medium"
            : "text-gray-600"
        }
      >
        {value}
      </p>
    </div>
  );
}