import GlitchText from "./GlitchText";
import ScrollReveal from "./ScrollReveal";

const Hero = () => (
  <section id="home" className="min-h-screen flex items-center justify-center px-6 relative z-10">
    <div className="text-center max-w-3xl">
      <ScrollReveal>
        <h1 className="text-5xl md:text-7xl font-bold mb-2 font-heading leading-tight">
          Hi, I'm Harshal Borse</h1>
      </ScrollReveal>
      <ScrollReveal>
        <p className="text-2xl md:text-3xl font-heading font-semibold text-[#a78bfa] mb-6">
          Frontend Developer
        </p>
      </ScrollReveal>
      <ScrollReveal>
        <p className="text-lg text-slate-400 max-w-xl mx-auto mb-8 leading-relaxed">
          I build clean, responsive interfaces with modern web technologies. Passionate about turning complex ideas into seamless user experiences.
        </p>
      </ScrollReveal>
      <ScrollReveal>
        <div className="flex gap-4 justify-center flex-wrap">
          <a href="#projects" className="glow-btn bg-[#4f8cff] text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-[#4f8cff]/30 transition">
            Explore Work
          </a>
          <a href="#contact" className="border border-white/20 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/5 transition">
            Get in Touch
          </a>
        </div>
      </ScrollReveal>
    </div>
  </section>
);

export default Hero;