import { projects } from "./data";
import ProjectVisual from "./ProjectVisual";
import ScrollReveal from "./ScrollReveal";
import SectionHeader from "./SectionHeader";
import TechConstellation from "./TechConstellation";

export default function Projects() {
  const cardClassName = (project) => `group rounded-2xl border p-4 transition duration-300 sm:p-5 ${
    project.featured
      ? "border-cyan-300/35 bg-cyan-300/[0.06] shadow-2xl shadow-cyan-950/30 lg:col-span-2"
      : "border-white/10 bg-white/[0.035] hover:border-white/20"
  }`;

  const renderProjectContent = (project) => (
    <div className={`grid gap-4 ${project.featured ? "lg:grid-cols-[0.75fr_1.25fr]" : ""}`}>
      <ProjectVisual type={project.visual} />
      <div className="flex flex-col">
        {project.featured ? (
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-cyan-200">{project.kicker}</p>
        ) : null}
        <h3 className={project.featured ? "mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl" : "text-xl font-semibold tracking-tight text-white sm:text-2xl"}>{project.title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-300">{project.summary}</p>
        <div className="mt-auto pt-5">
          <TechConstellation items={project.technologies} />
        </div>
      </div>
    </div>
  );

  return (
    <section id="projects" className="relative px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeader title="My Projects" icon="projects" />
        </ScrollReveal>
        <div className="grid gap-4 lg:grid-cols-2">
          {projects.map((project, index) => (
            <ScrollReveal
              as="article"
              key={project.title}
              className={cardClassName(project)}
              delay={(index % 2) * 70}
            >
              {renderProjectContent(project)}
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
