import Link from "next/link";
import type { ProjectMeta } from "@/lib/projects";

export default function ProjectCard({ project }: { project: ProjectMeta }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition hover:-translate-y-1 hover:shadow-lg hover:shadow-stone-200/60"
    >
      <div
        className="flex h-52 items-center justify-center px-8 text-center sm:h-60"
        style={{ backgroundColor: project.accentSoft }}
      >
        {project.coverImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.coverImage}
            alt={`${project.title} illustration`}
            className="h-full w-full object-contain p-6"
          />
        ) : (
          <span
            className="font-display text-3xl font-semibold tracking-tight sm:text-4xl"
            style={{ color: project.accent }}
          >
            {project.shortTitle}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <span className="w-fit rounded-full bg-stone-100 px-3 py-1 text-xs font-medium uppercase tracking-wide text-stone-500">
          {project.category}
        </span>
        <h3 className="font-display text-xl font-semibold text-stone-900">
          {project.title}
        </h3>
        <p className="line-clamp-3 text-sm leading-relaxed text-stone-600">
          {project.overview}
        </p>
        <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium text-stone-900">
          View case study
          <span className="transition group-hover:translate-x-1">→</span>
        </span>
      </div>
    </Link>
  );
}
