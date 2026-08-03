import Link from "next/link";
import type { ReactNode } from "react";
import Callout from "@/components/Callout";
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
  const showHackathonBadge = project.slug === "budget-planner";

  return (
    <article>
      <div
        className="border-b border-stone-200"
        style={{ backgroundColor: project.accentSoft }}
      >
        <div className="mx-auto max-w-5xl px-6 py-16 sm:px-8 sm:py-24">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
            <div
              className={
                project.prototypeUrl
                  ? "flex-1 lg:max-w-[calc(100%-380px)]"
                  : "flex-1"
              }
            >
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

              {showHackathonBadge ? (
                <Callout icon="🏆" title="Hackathon win">
                  This is a hackathon project that won first place across the
                  Card Servicing Lab.
                </Callout>
              ) : null}
            </div>

            {project.prototypeUrl ? (
              <div className="w-full max-w-[430px] lg:ml-8">
                {project.prototypeFrame === "browser" ? (
                  <div className="overflow-hidden rounded-2xl border border-stone-300/80 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.15)]">
                    <div className="flex items-center gap-1.5 border-b border-stone-200 bg-stone-100 px-4 py-3">
                      <span className="h-2.5 w-2.5 rounded-full bg-stone-300" />
                      <span className="h-2.5 w-2.5 rounded-full bg-stone-300" />
                      <span className="h-2.5 w-2.5 rounded-full bg-stone-300" />
                    </div>
                    <iframe
                      src={project.prototypeUrl}
                      title={`${project.title} prototype`}
                      allowFullScreen
                      style={{
                        border: "none",
                        display: "block",
                        width: "100%",
                        aspectRatio: "800 / 450",
                      }}
                    />
                  </div>
                ) : (
                  <div className="mx-auto w-[430px] max-w-full overflow-hidden rounded-[32px] border border-stone-300/80 bg-stone-100 p-2 shadow-[0_20px_60px_rgba(0,0,0,0.15)]">
                    <div className="h-[920px] w-[430px] max-w-full overflow-hidden rounded-[28px] bg-white">
                      {project.prototypeExternal ? (
                        <div className="flex h-full flex-col items-center justify-center gap-4 px-8 text-center">
                          <span
                            className="flex h-12 w-12 items-center justify-center rounded-full text-xl"
                            style={{ backgroundColor: project.accentSoft }}
                          >
                            ↗
                          </span>
                          <p className="font-display text-lg font-semibold text-stone-900">
                            Interactive prototype
                          </p>
                          <p className="text-sm leading-relaxed text-stone-600">
                            This prototype can&apos;t be embedded here — open
                            it in a new tab to try it.
                          </p>
                          <a
                            href={project.prototypeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-stone-700"
                          >
                            View live prototype ↗
                          </a>
                        </div>
                      ) : (
                        <iframe
                          src={project.prototypeUrl}
                          title={`${project.title} prototype`}
                          className="h-full w-full border-0 bg-transparent"
                        />
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : null}
          </div>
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
