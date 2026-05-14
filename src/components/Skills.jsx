import ScrollReveal from "./ScrollReveal";
import { skills } from "../data/skills";

const Skills = () => (
  <section id="skills" className="py-24 px-6 max-w-3xl mx-auto relative z-10">
    <ScrollReveal>
      <h2 className="text-4xl md:text-5xl font-bold mb-12 font-heading text-center">
        Skills & Tools
      </h2>
    </ScrollReveal>

    {/* Wrap the bars list in a ScrollReveal so they animate when visible */}
    <ScrollReveal>
      <div className="space-y-5">
        {skills.map((skill) => (
          <div key={skill.name}>
            <div className="flex justify-between items-center mb-2">
              <span className="text-slate-300 font-medium">{skill.name}</span>
              <span className="text-slate-400 text-sm">{skill.percentage}%</span>
            </div>
            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className="skill-bar-fill h-full rounded-full bg-gradient-to-r from-[#4f8cff] to-[#a78bfa]"
                style={{ "--progress": `${skill.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </ScrollReveal>
  </section>
);

export default Skills;