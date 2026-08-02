import type { ReactNode } from "react";

export default function Callout({
  icon = "💭",
  title,
  children,
}: {
  icon?: string;
  title?: string;
  children: ReactNode;
}) {
  return (
    <aside className="my-8 w-full max-w-xl rounded-xl border border-stone-200 bg-stone-50 p-6">
      <div className="flex gap-3">
        <span className="text-xl leading-none">{icon}</span>
        <div className="min-w-0 flex-1 text-[15px] leading-relaxed text-stone-700 [&>p:last-child]:mb-0 [&>ul]:mb-0">
          {title ? (
            <p className="mb-2 font-semibold text-stone-900">{title}</p>
          ) : null}
          {children}
        </div>
      </div>
    </aside>
  );
}
