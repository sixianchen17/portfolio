import Link from "next/link";
import type { ReactNode } from "react";
import type { ProjectMeta } from "@/lib/projects";

export default function CaseStudyLayout({
  project,
  next,
  children,
}: {
  project: ProjectMeta;
  next: ProjectMeta;
  children: ReactNode;
}) {
  return (
    <article>
      <div
        className="border-b border-stone-200"
        style={{ backgroundColor: project.accentSoft }}
      >
        <div className="mx-auto max-w-3xl px-6 py-16 sm:px-8 sm:py-24">
          <Link
            href="/#work"
            className="text-sm font-medium text-stone-600 transition hover:text-stone-900"
          >
            ← Back to work
          </Link>
          <span
            className="mt-6 block w-fit rounded-full bg-white/70 px-3 py-1 text-xs font-medium uppercase tracking-wide"
            style={{ color: project.accent }}
          >
            {project.category}
          </span>
          <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-stone-700">
            {project.overview}
          </p>
          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-3 text-sm">
            <div>
              <dt className="text-stone-500">Date</dt>
              <dd className="font-medium text-stone-900">{project.date}</dd>
            </div>
            <div>
              <dt className="text-stone-500">My Role</dt>
              <dd className="font-medium text-stone-900">{project.role}</dd>
            </div>
            {project.collaborators ? (
              <div>
                <dt className="text-stone-500">Collaborators</dt>
                <dd className="font-medium text-stone-900">
                  {project.collaborators}
                </dd>
              </div>
            ) : null}
          </dl>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-6 py-16 sm:px-8">{children}</div>

      <div className="border-t border-stone-200 bg-[#fbfaf8]">
        <div className="mx-auto max-w-3xl px-6 py-16 sm:px-8">
          <p className="text-sm font-medium uppercase tracking-wide text-stone-500">
            Next project
          </p>
          <Link
            href={`/work/${next.slug}`}
            className="group mt-3 flex items-center justify-between gap-4"
          >
            <span className="font-display text-2xl font-semibold text-stone-900 transition group-hover:text-stone-600 sm:text-3xl">
              {next.title}
            </span>
            <span className="text-2xl text-stone-400 transition group-hover:translate-x-1 group-hover:text-stone-900">
              →
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
