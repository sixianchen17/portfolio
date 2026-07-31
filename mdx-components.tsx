import type { MDXComponents } from "mdx/types";
import Callout from "@/components/Callout";
import Gallery from "@/components/Gallery";
import { getImageDims } from "@/lib/image-dimensions";

const components: MDXComponents = {
  h2: ({ children }) => (
    <h2 className="mt-14 mb-4 text-2xl font-semibold tracking-tight text-stone-900 first:mt-0 sm:text-3xl">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-10 mb-3 text-xl font-semibold text-stone-900">
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="mt-8 mb-2 text-base font-semibold uppercase tracking-wide text-stone-500">
      {children}
    </h4>
  ),
  p: ({ children }) => (
    <p className="mb-5 text-base leading-relaxed text-stone-700 sm:text-[17px]">
      {children}
    </p>
  ),
  ul: ({ children }) => (
    <ul className="mb-5 list-disc space-y-2 pl-5 text-stone-700">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mb-5 list-decimal space-y-2 pl-5 text-stone-700">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="pl-1 leading-relaxed">{children}</li>,
  blockquote: ({ children }) => (
    <blockquote className="my-6 border-l-2 border-stone-300 pl-5 text-lg italic text-stone-600">
      {children}
    </blockquote>
  ),
  img: (props) => {
    const dims = getImageDims(props.src ?? "");
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        {...props}
        alt={props.alt ?? ""}
        width={dims.width}
        height={dims.height}
        loading="lazy"
        className="my-8 h-auto w-full rounded-xl border border-stone-200 shadow-sm"
      />
    );
  },
  hr: () => <hr className="my-12 border-stone-200" />,
  a: ({ children, href }) => (
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
      className="font-medium text-stone-900 underline underline-offset-4 hover:text-stone-600"
    >
      {children}
    </a>
  ),
  table: ({ children }) => (
    <div className="my-6 overflow-x-auto rounded-lg border border-stone-200">
      <table className="w-full border-collapse text-left text-sm">
        {children}
      </table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border-b border-stone-200 bg-stone-50 px-4 py-2 font-semibold text-stone-700">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border-b border-stone-100 px-4 py-2 align-top text-stone-600">
      {children}
    </td>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-stone-900">{children}</strong>
  ),
  Callout,
  Gallery,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
