import Link from "next/link";

const EMAIL = "sixian.chen17@gmail.com";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/70 bg-[#fbfaf8]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4 sm:px-8">
        <Link
          href="/"
          className="font-display text-lg font-semibold tracking-tight text-stone-900"
        >
          Sixian Chen
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-stone-600">
          <Link href="/#work" className="hidden transition hover:text-stone-900 sm:inline">
            Work
          </Link>
          <Link href="/#about" className="hidden transition hover:text-stone-900 sm:inline">
            About
          </Link>
          <a
            href={`mailto:${EMAIL}`}
            className="rounded-full bg-stone-900 px-4 py-2 text-white transition hover:bg-stone-700"
          >
            Get in touch
          </a>
        </nav>
      </div>
    </header>
  );
}
