import ScrollReveal from "./ScrollReveal";
import { projects } from "../data/projects";

const Projects = () => (
  <section id="projects" className="py-24 px-6 max-w-6xl mx-auto relative z-10">
    <ScrollReveal>
      <h2 className="text-4xl md:text-5xl font-bold mb-12 font-heading">Featured Projects</h2>
    </ScrollReveal>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {projects.map((proj, i) => (
        <ScrollReveal key={i}>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:-translate-y-2 hover:shadow-2xl transition duration-300">
            <img src={proj.image} alt={proj.title} className="rounded-lg mb-4 w-full" />
            <h3 className="text-xl font-semibold mb-1">{proj.title}</h3>
            <p className="text-slate-400 text-sm mb-3">{proj.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {proj.tech.map(t => (
                <span key={t} className="text-xs px-2 py-1 rounded-full bg-white/10 text-[#a78bfa]">{t}</span>
              ))}
            </div>
            <div className="flex gap-3">
              <a href={proj.github} target="_blank" rel="noreferrer" className="text-sm font-medium text-[#4f8cff] hover:underline">GitHub ↗</a>
              {proj.extraLink && (
                <a href={proj.extraLink} target="_blank" rel="noreferrer" className="text-sm font-medium text-slate-400 hover:underline">Related ↗</a>
              )}
            </div>
          </div>
        </ScrollReveal>
      ))}
    </div>
  </section>
);

export default Projects;