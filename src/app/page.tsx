import Background from "@/components/Background";
import Fireworks from "@/components/Fireworks";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Projects from "@/components/Projects";
import { About, Contact, Footer, Music, Skills } from "@/components/Sections";
import Terminal from "@/components/Terminal";

export default function Home() {
  return (
    <>
      <Background />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Music />
        <Contact />
      </main>
      <Footer />
      <Terminal />
      <Fireworks />
    </>
  );
}
