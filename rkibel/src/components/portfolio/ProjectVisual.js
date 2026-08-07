import ProjectImageCarousel from "./ProjectImageCarousel";

const carouselProjects = {
  pointer: "pointer",
  bionic: "temporal-scene",
  robots: "semantic-3d",
  aot: "ahead-of-its-time",
  reward: "reward-hacking",
};

export default function ProjectVisual({ type }) {
  const carouselProject = carouselProjects[type];

  return (
    <div className="project-visual h-52 overflow-hidden rounded-xl border border-white/10 bg-slate-950/60 sm:h-64">
      <ProjectImageCarousel project={carouselProject} />
    </div>
  );
}
