import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechStack from "@/components/ui/TechStack";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import GithubStats from "@/components/GithubStats";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import CursorGlow from "@/components/ui/CursorGlow";
import BackToTop from "@/components/ui/BackToTop";

export default function Home() {
  return (
    <main className="relative">
      <ScrollProgress />
      <CursorGlow />

      <Navbar />

      <Hero />

      <TechStack />

      <About />

      <Skills />

      <Experience />

      <Projects />

      <Certifications />

      <GithubStats />

      <Contact />

      <Footer />

      <BackToTop />
    </main>
  );
}
