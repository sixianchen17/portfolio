import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import { getAllProjects } from "@/lib/projects";

export default function Home() {
  const projects = getAllProjects();

  return (
    <>
      <Hero />

      <section id="work" className="scroll-mt-20 border-t border-stone-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-12 sm:px-8 sm:py-16">
          <div className="mb-8 max-w-2xl">
            <h1 className="font-display mt-3 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
              Featured work
            </h1>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-20 border-t border-stone-200">
        <div className="mx-auto max-w-5xl px-6 py-12 sm:px-8 sm:py-16">
          <h1 className="font-display mt-3 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
              How I work
            </h1>
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div className="rounded-2xl border border-stone-200 bg-white p-8">
              <span className="text-3xl">🛠️</span>
              <h3 className="font-display mt-4 text-xl font-semibold text-stone-900">
                Rapid, AI-assisted prototyping
              </h3>
              <p className="mt-3 leading-relaxed text-stone-600">
                I move from a rough idea to a working prototype fast —
                sketching flows, writing code, and using AI tools to
                generate, iterate on, and stress-test concepts before anyone
                commits to building the real thing.
              </p>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-white p-8">
              <span className="text-3xl">🔍</span>
              <h3 className="font-display mt-4 text-xl font-semibold text-stone-900">
                Research-grounded building
              </h3>
              <p className="mt-3 leading-relaxed text-stone-600">
                My PhD in Human-Computer Interaction keeps the process
                honest. I pair fast, AI-powered iteration with real user
                research — interviews, testing, synthesis — so what I build
                actually holds up once people use it.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
