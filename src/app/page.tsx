import { ActiveSectionProvider } from "@/components/ActiveSectionProvider";
import { HoverSyncProvider } from "@/components/HoverSyncProvider";
import { ExperienceItem } from "@/components/ExperienceItem";
import { IntroRail } from "@/components/IntroRail";
import { MetricStrip } from "@/components/MetricStrip";
import { Products } from "@/components/Products";
import { ProjectItem } from "@/components/ProjectItem";
import { Reveal, Stagger } from "@/components/Motion";
import { Section } from "@/components/Section";
import { SkillGrid } from "@/components/SkillGrid";
import { CaseStudyList } from "@/components/CaseStudyList";
import { Publications } from "@/components/Publications";
import { AskPranav } from "@/components/AskPranav";
import { education, experience, projects } from "@/data/profile";

export default function Home() {
  return (
    <ActiveSectionProvider>
      <HoverSyncProvider>
        <main className="relative min-h-screen overflow-hidden md:h-screen">
          <div className="grid w-full gap-4 px-3 py-4 md:h-screen md:grid-cols-[clamp(280px,27vw,390px)_minmax(0,1fr)] md:grid-rows-1 md:gap-2 md:overflow-hidden md:p-2">
            <IntroRail />

            <div className="scrollbar-clean pb-12 md:h-full md:min-h-0 md:overflow-y-auto md:rounded-[1.25rem] md:pb-0">
              <Reveal className="glass mb-4 p-5 sm:p-6">
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.28em] text-amber">Currently building</p>
                <h2 className="mt-2 text-xl font-black tracking-tight text-white sm:text-2xl">
                  Citation-grounded AI systems that can show their work.
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
                  My strongest work sits where retrieval quality, backend systems, and product constraints meet:
                  agents that refuse unsupported answers, pipelines that expose evidence, and interfaces that make
                  reliability visible.
                </p>
              </Reveal>

              <MetricStrip />

              <Products />

              <div className="glass mb-4 p-5 sm:p-6">
                <AskPranav />
              </div>

              <Section
                id="experience"
                eyebrow="Experience"
                title="Applied AI work with real users, stakeholders, and production constraints"
                intro="I care most about systems that leave the notebook, serve people, and make their reliability visible through citations, tests, deployment paths, and operational guardrails."
              >
                <Stagger>
                  {experience.map((item) => (
                    <ExperienceItem key={item.company} item={item} />
                  ))}
                </Stagger>
              </Section>

              <Section
                id="education"
                eyebrow="Education"
                title="Academic background"
                intro="Graduate and undergraduate work spanning data science, machine learning, and computer science."
              >
                <Stagger>
                  {education.map((item) => (
                    <ExperienceItem key={item.company} item={item} />
                  ))}
                </Stagger>
              </Section>

              <Section
                id="publications"
                eyebrow="Publications"
                title="Research & Academic Contributions"
                intro="8 published works and 2 Best Paper awards across applied ML, security, and geoscience — the rest available on Google Scholar."
              >
                <Publications />
              </Section>

              <Section
                id="projects"
                eyebrow="Projects"
                title="Systems built around reliability, evaluation, and scale"
                intro="These projects emphasize retrieval, orchestration, document intelligence, and model behavior that can be inspected instead of blindly trusted."
              >
                <Stagger>
                  {projects.map((item) => (
                    <ProjectItem key={item.title} item={item} />
                  ))}
                </Stagger>
              </Section>

              <Section
                id="skills"
                eyebrow="Skills"
                title="A toolkit centered on applied AI systems"
                intro="I’m strongest where modeling, backend engineering, data quality, and evaluation meet."
              >
                <SkillGrid />
              </Section>

              <Section
                id="case-studies"
                eyebrow="Case Studies"
                title="How these systems actually work"
                intro="Deep-dives into the architecture, design tradeoffs, and results behind four of the projects above."
              >
                <CaseStudyList />
              </Section>
            </div>
          </div>
        </main>
      </HoverSyncProvider>
    </ActiveSectionProvider>
  );
}
