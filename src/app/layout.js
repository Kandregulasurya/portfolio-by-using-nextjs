import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Kandregula Surya",
    template: "%s | Kandregula Surya",
  },

  description:
    "Full Stack Developer and Application Security Enthusiast with hands-on experience in MERN Stack development. Skilled in React.js, Next.js, Node.js, Express.js, MongoDB, REST APIs, and Cybersecurity.",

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
    "Portfolio",
  ],

  authors: [{ name: "Kandregula Surya" }],
  creator: "Kandregula Surya",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Kandregula Surya",
    description:
      "Full Stack Developer and Application Security Enthusiast.",
    type: "website",
    locale: "en_US",
    siteName: "Kandregula Surya Portfolio",
  },

  twitter: {
    card: "summary_large_image",
    title: "Kandregula Surya",
    description:
      "Full Stack Developer and Application Security Enthusiast.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}