import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Highlights } from "@/components/Highlights";
import { CareerTimeline } from "@/components/CareerTimeline";
import { Experience } from "@/components/Experience";
import { Workflow } from "@/components/Workflow";
import { Skills } from "@/components/Skills";
import { Certifications } from "@/components/Certifications";
import { Projects } from "@/components/Projects";
import { WhyHireMe } from "@/components/WhyHireMe";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Highlights />
        <CareerTimeline />
        <Experience />
        <Workflow />
        <Skills />
        <Certifications />
        <Projects />
        <WhyHireMe />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
