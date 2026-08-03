import type { ComponentType } from "react";
import * as budgetPlanner from "@/content/work/budget-planner.mdx";
import * as leafLovers from "@/content/work/leaf-lovers.mdx";
import * as swurl from "@/content/work/swurl.mdx";
import * as lendwise from "@/content/work/lendwise.mdx";

export type ProjectMeta = {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  date: string;
  role: string;
  collaborators?: string;
  overview: string;
  accent: string;
  accentSoft: string;
  coverImage?: string;
  prototypeUrl?: string;
  prototypeExternal?: boolean;
  prototypeFrame?: "phone" | "browser";
};

export const projectSlugs = [
  "budget-planner",
  "lendwise",
  "swurl",
  "leaf-lovers"
  ,
] as const;

export type ProjectSlug = (typeof projectSlugs)[number];

type CaseStudyModule = { metadata: ProjectMeta; default: ComponentType };

const modules: Record<ProjectSlug, CaseStudyModule> = {
  "budget-planner": budgetPlanner as unknown as CaseStudyModule,
  "lendwise": lendwise as unknown as CaseStudyModule,
  "swurl": swurl as unknown as CaseStudyModule,
  "leaf-lovers": leafLovers as unknown as CaseStudyModule,


};

export function getAllProjects(): ProjectMeta[] {
  return projectSlugs.map((slug) => modules[slug].metadata);
}

export function getProject(slug: string) {
  if (!projectSlugs.includes(slug as ProjectSlug)) return null;
  const mod = modules[slug as ProjectSlug];
  return {
    metadata: mod.metadata,
    Content: mod.default,
  };
}
