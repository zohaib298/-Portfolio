import Header from "@/components/Header";
import Dock from "@/components/Dock";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Header />

      <Dock />

      <main>
        <Hero />
        <Projects />
        <Experience />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
