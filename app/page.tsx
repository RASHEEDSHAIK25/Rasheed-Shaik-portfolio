import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { DataEngineering } from "@/components/DataEngineering";
import { Education } from "@/components/Education";
import { Certificates } from "@/components/Certificates";
import { LinkedInHighlights } from "@/components/LinkedInHighlights";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Experience />
        <DataEngineering />
        <Education />
        <Certificates />
        <LinkedInHighlights />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
