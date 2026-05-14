import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Photography from "./components/Photography";   // new
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ParticleBackground from "./components/ParticleBackground";
import CustomCursor from "./components/CustomCursor";

function App() {
  return (
    <div className="font-sans">
      <div className="animated-bg" />
      <ParticleBackground />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Photography />   {/* added here, before Contact */}
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;