import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "Kandregula Surya — Full Stack Developer & AppSec Engineer",
    template: "%s | Kandregula Surya",
  },

  description:
    "Full Stack Developer and Application Security Enthusiast with hands-on experience building secure, scalable products with React.js, Next.js, Node.js, Express.js, MongoDB and REST APIs.",

  keywords: [
    "Kandregula Surya",
    "Full Stack Developer",
    "MERN Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "MongoDB",
    "Cybersecurity",
    "Application Security",
    "Kodewar Technologies",
    "Portfolio",
  ],

  authors: [{ name: "Kandregula Surya" }],
  creator: "Kandregula Surya",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Kandregula Surya — Full Stack Developer & AppSec Engineer",
    description:
      "Full Stack Developer and Application Security Enthusiast building secure, scalable web applications.",
    type: "website",
    locale: "en_US",
    siteName: "Kandregula Surya Portfolio",
  },

  twitter: {
    card: "summary_large_image",
    title: "Kandregula Surya — Full Stack Developer & AppSec Engineer",
    description:
      "Full Stack Developer and Application Security Enthusiast building secure, scalable web applications.",
  },
};

export const viewport = {
  themeColor: "#f7f7fb",
  width: "device-width",
  initialScale: 1,
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Kandregula Surya",
  jobTitle: "Full Stack Developer",
  email: "mailto:surya.devbox@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressRegion: "Andhra Pradesh",
    addressCountry: "IN",
  },
  worksFor: {
    "@type": "Organization",
    name: "Kodewar Technologies",
  },
  knowsAbout: [
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Application Security",
    "OWASP Top 10",
  ],
  sameAs: [
    "https://github.com/kandregulasurya",
    "https://linkedin.com/in/surya-kandregula",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>

        {children}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
