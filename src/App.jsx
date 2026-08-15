import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Footer from "./sections/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen bg-base text-white">
      {/* Fixed aurora backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="orb animate-float-slow left-[-12%] top-[-12%] h-[40rem] w-[40rem] bg-red-600/[0.13]" />
        <div className="orb animate-float bottom-[-16%] right-[-10%] h-[36rem] w-[36rem] bg-rose-600/[0.10]" />
        <div className="absolute inset-0 grid-bg opacity-50 [mask-image:radial-gradient(ellipse_90%_70%_at_50%_0%,black,transparent)]" />
      </div>

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Experience />
        </main>
        <Footer />
      </div>
    </div>
  );
}
