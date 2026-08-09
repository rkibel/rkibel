import Image from "next/image";
import { experiences } from "./data";
import ScrollReveal from "./ScrollReveal";
import SectionHeader from "./SectionHeader";
import TechConstellation from "./TechConstellation";

const accentClasses = {
  cyan: "bg-cyan-300",
  emerald: "bg-emerald-300",
  violet: "bg-violet-300",
};

const experienceGroups = experiences.reduce((groups, job) => {
  const previousGroup = groups[groups.length - 1];
  if (previousGroup?.company === job.company) {
    previousGroup.jobs.push(job);
    return groups;
  }

  groups.push({
    company: job.company,
    logo: job.logo,
    jobs: [job],
  });
  return groups;
}, []);

function formatRoleTitle(job) {
  return job.team ? `${job.role} - ${job.team}` : job.role;
}

export default function Experience() {
  return (
    <section id="experience" className="relative px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeader title="Where I&apos;ve Worked" icon="building" />
        </ScrollReveal>
        <div className="relative max-w-6xl">
          <div className="experience-main-rail absolute left-7 top-12 z-0 h-[calc(100%-4.5rem)] w-0.5 -translate-x-1/2" />
          <div className="relative z-10 divide-y divide-white/10 border-y border-white/10">
            {experienceGroups.map((group) => (
              <ScrollReveal
                as="article"
                key={group.company}
                className="relative py-6 transition hover:bg-white/[0.025]"
                delay={40}
              >
                <div className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-5 lg:grid-cols-[3.5rem_minmax(13rem,0.55fr)_minmax(20rem,1fr)] lg:gap-6">
                  <div className="relative flex justify-center">
                    {group.logo ? (
                      <span className={`experience-logo-frame relative z-10 grid shrink-0 place-items-center rounded-xl border shadow-sm shadow-slate-950/20 backdrop-blur ${group.logo.containerClassName}`}>
                        <Image
                          src={group.logo.src}
                          alt=""
                          aria-hidden="true"
                          width={group.logo.width}
                          height={group.logo.height}
                          className={`object-contain ${group.logo.className}`}
                          unoptimized
                        />
                      </span>
                    ) : null}
                  </div>
                  <div className="lg:col-span-2">
                    <h3 className="flex h-12 items-center text-lg font-semibold text-white">{group.company}</h3>
                    {group.jobs.length === 1 ? (
                      <div className="mt-2 grid gap-3 lg:grid-cols-[20rem_1px_minmax(20rem,1fr)] lg:items-center lg:gap-6">
                        <div>
                          <h4 className="text-base font-semibold text-white">{formatRoleTitle(group.jobs[0])}</h4>
                          <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-slate-500">{group.jobs[0].dates}</p>
                        </div>
                        <div className="experience-description-divider hidden lg:block" aria-hidden="true" />
                        <div className="lg:flex lg:items-center">
                          <div>
                            <p className="text-sm leading-6 text-slate-300">{group.jobs[0].summary}</p>
                            {group.jobs[0].technologies?.length ? (
                              <div className="mt-3">
                                <TechConstellation items={group.jobs[0].technologies} />
                              </div>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </div>
                </div>
                {group.jobs.length > 1 ? (
                  <div className="mt-3 space-y-5">
                    {group.jobs.map((job) => (
                      <div key={`${job.company}-${job.role}-${job.team ?? job.dates}`} className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-5 gap-y-3 lg:grid-cols-[3.5rem_20rem_1px_minmax(20rem,1fr)] lg:items-center lg:gap-6">
                        <div className="relative flex justify-center">
                          <span className={`relative z-10 mt-2 h-2.5 w-2.5 rounded-full ring-4 ring-[var(--background)] ${accentClasses[job.accent]}`} />
                        </div>
                        <div>
                          <h4 className="text-base font-semibold text-white">{formatRoleTitle(job)}</h4>
                          <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-slate-500">{job.dates}</p>
                        </div>
                        <div className="experience-description-divider hidden lg:block" aria-hidden="true" />
                        <div className="col-start-2 lg:col-start-auto lg:flex lg:items-center">
                          <div>
                            <p className="text-sm leading-6 text-slate-300">{job.summary}</p>
                            {job.technologies?.length ? (
                              <div className="mt-3">
                                <TechConstellation items={job.technologies} />
                              </div>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : null}
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
