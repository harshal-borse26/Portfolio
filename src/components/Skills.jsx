import ScrollReveal from "./ScrollReveal";
import { skills } from "../data/skills";

const Skills = () => (
  <section id="skills" className="py-24 px-6 max-w-6xl mx-auto relative z-10">
    <ScrollReveal>
      <h2 className="text-4xl md:text-5xl font-bold mb-12 font-heading">Skills & Tools</h2>
    </ScrollReveal>
    <ScrollReveal>
      <div className="flex flex-wrap gap-3">
        {skills.map(skill => (
          <span key={skill} className="px-5 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-[#4f8cff]/10 hover:border-[#4f8cff] transition">
            {skill}
          </span>
        ))}
      </div>
    </ScrollReveal>
  </section>
);

export default Skills;