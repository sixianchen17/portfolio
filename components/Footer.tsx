const EMAIL = "sixian.chen17@gmail.com";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-stone-200 bg-[#fbfaf8]">
      <div className="mx-auto max-w-5xl px-6 py-16 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-2xl font-semibold text-stone-900 sm:text-3xl">
              Let&apos;s work together.
            </p>
            <p className="mt-2 max-w-md text-stone-600">
              Open to research and product design collaborations. Reach out
              and let&apos;s talk about what you&apos;re building.
            </p>
          </div>
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-stone-700"
          >
            {EMAIL}
          </a>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-stone-200 pt-6 text-sm text-stone-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Sixian Chen. All rights reserved.</p>
          <p>Creative Technologist &middot; PhD, Human-Computer Interaction</p>
        </div>
      </div>
    </footer>
  );
}
