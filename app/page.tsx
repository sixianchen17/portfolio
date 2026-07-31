import ProjectCard from "@/components/ProjectCard";
import { getAllProjects } from "@/lib/projects";

export default function Home() {
  const projects = getAllProjects();

  return (
    <>
      <section className="mx-auto max-w-5xl px-6 pt-20 pb-24 sm:px-8 sm:pt-28 sm:pb-32">
        <p className="text-sm font-medium uppercase tracking-wide text-stone-500">
          Hey, I&apos;m Sixian Chen
        </p>
        <h1 className="font-display mt-4 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-stone-900 sm:text-6xl">
          UX / Design Researcher, PhD in Human-Computer Interaction
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600">
          Using design research and AI-powered methods to uncover unmet
          needs, challenge assumptions, and shape human-centered products.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#work"
            className="rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-stone-700"
          >
            View my work
          </a>
          <a
            href="mailto:sixian.chen17@gmail.com"
            className="rounded-full border border-stone-300 px-6 py-3 text-sm font-medium text-stone-900 transition hover:border-stone-400 hover:bg-stone-100"
          >
            Get in touch
          </a>
        </div>
      </section>

      <section id="work" className="scroll-mt-20 border-t border-stone-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-20 sm:px-8 sm:py-28">
          <div className="mb-12 max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-wide text-stone-500">
              Featured work
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
              Four case studies in research-led product design.
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-20 border-t border-stone-200">
        <div className="mx-auto max-w-5xl px-6 py-20 sm:px-8 sm:py-28">
          <p className="text-sm font-medium uppercase tracking-wide text-stone-500">
            What I do
          </p>
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div className="rounded-2xl border border-stone-200 bg-white p-8">
              <span className="text-3xl">👨‍🏫</span>
              <h3 className="font-display mt-4 text-xl font-semibold text-stone-900">
                UX research
              </h3>
              <p className="mt-3 leading-relaxed text-stone-600">
                I conduct rigorous user research to understand needs and
                behaviors, applying methods like interviews, usability
                testing, and surveys to generate actionable insights that
                drive evidence-based design decisions.
              </p>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-white p-8">
              <span className="text-3xl">🤖</span>
              <h3 className="font-display mt-4 text-xl font-semibold text-stone-900">
                AI-assisted research
              </h3>
              <p className="mt-3 leading-relaxed text-stone-600">
                I leverage AI tools to enhance and accelerate the research
                process — for desk research, interview preparation, thematic
                analysis, insight synthesis, and hypothesis generation.
                Combining AI-assisted workflows with critical thinking and
                human judgment lets me uncover patterns more efficiently
                while keeping findings grounded in real user needs and
                research evidence.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
