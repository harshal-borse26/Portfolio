import ScrollReveal from "./ScrollReveal";

const About = () => (
  <section id="about" className="py-24 px-6 max-w-6xl mx-auto relative z-10">
    <ScrollReveal>
      <h2 className="text-4xl md:text-5xl font-bold mb-12 font-heading">About Me</h2>
    </ScrollReveal>
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <ScrollReveal>
        <div className="w-full aspect-square rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center overflow-hidden">
          <img src="https://placehold.co/600x600/131720/4f8cff?text=Harshal+Borse" alt="Harshal" className="w-full h-full object-cover" />
        </div>
      </ScrollReveal>
      <div>
        <ScrollReveal>
          <p className="text-lg text-slate-300 mb-6">
            Self‑taught developer with a focus on creating responsive, accessible interfaces. I love turning complex problems into simple, beautiful code.
          </p>
        </ScrollReveal>
        <ScrollReveal>
          <div className="relative border-l-2 border-[#4f8cff] pl-8 space-y-8">
            {[
              { year: "2023", text: "Mastered HTML, CSS & JavaScript" },
              { year: "2024", text: "Built projects with React & APIs" },
              { year: "2025", text: "Exploring Express.js & Node.js" },
              { year: "2026", text: "Exploring AWS & Python" },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[2.45rem] top-1 w-4 h-4 rounded-full bg-[#4f8cff] shadow-lg shadow-[#4f8cff]/50" />
                <h3 className="font-semibold text-white">{item.year}</h3>
                <p className="text-slate-400">{item.text}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </div>
  </section>
);

export default About;