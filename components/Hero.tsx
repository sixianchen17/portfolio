"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import StoryboardIllustration from "@/components/StoryboardIllustration";

const HEADING_LINES = [
  ["UX", "designer", "and", "creative", "developer"],
  ["PhD", "in", "Digital", "Media", "(HCI)"],
];

function handlePressEnter(e: React.MouseEvent<HTMLElement>) {
  gsap.to(e.currentTarget, { scale: 1.05, duration: 0.3, ease: "back.out(3)" });
}

function handlePressLeave(e: React.MouseEvent<HTMLElement>) {
  gsap.to(e.currentTarget, { scale: 1, duration: 0.3, ease: "power2.out" });
}

export default function Hero() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from(".hero-blob", {
          scale: 0,
          opacity: 0,
          duration: 1.1,
          ease: "elastic.out(1, 0.6)",
        })
          .from(".hero-eyebrow", { opacity: 0, y: 12, duration: 0.5 }, "-=0.7")
          .from(
            ".hero-word",
            { yPercent: 120, stagger: 0.05, duration: 0.8 },
            "-=0.25",
          )
          .from(".hero-sub", { opacity: 0, y: 16, duration: 0.6 }, "-=0.4")
          .from(
            ".hero-cta",
            {
              opacity: 0,
              y: 16,
              scale: 0.9,
              stagger: 0.1,
              duration: 0.5,
              ease: "back.out(1.7)",
            },
            "-=0.3",
          )
          .from(
            ".hero-portrait-img",
            {
              opacity: 0,
              scale: 0.8,
              rotate: -8,
              duration: 0.9,
              ease: "back.out(1.6)",
            },
            "-=1.1",
          )
          .from(
            ".board-stickies path",
            {
              scale: 0,
              rotate: () => gsap.utils.random(-20, 20),
              stagger: 0.07,
              duration: 0.5,
              ease: "back.out(2.4)",
            },
            "-=0.6",
          )
          .from(
            ".board-arrow",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.5,
              ease: "power2.out",
            },
            "-=0.3",
          )
          .from(
            ".board-person",
            { x: 18, duration: 0.6, ease: "power2.out" },
            "-=0.4",
          )
          .to(".hero-blob", {
            y: 20,
            x: 12,
            duration: 4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          })
          .to(
            ".hero-portrait-img",
            {
              y: -14,
              rotate: -1,
              duration: 5,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            },
            "<",
          )
          .to(
            ".board-stickies path",
            {
              rotate: () => gsap.utils.random(-4, 4),
              duration: 2.5,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              stagger: { each: 0.3, from: "random" },
            },
            "<",
          )
          .to(
            ".board-arrow",
            {
              scaleX: 1.08,
              transformOrigin: "left center",
              duration: 1.4,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            },
            "<",
          )
          .to(
            ".board-person",
            {
              y: -3,
              duration: 1.6,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            },
            "<",
          );
      }, rootRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative mx-auto max-w-5xl overflow-hidden px-6 pt-20 pb-24 sm:px-8 sm:pt-28 sm:pb-32"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div className="order-2 lg:order-1">
          <p className="hero-eyebrow text-sm font-medium uppercase tracking-wide text-stone-500">
            Hey, I&apos;m Sixian Chen
          </p>
          <h1 className="font-display mt-4 text-xl font-semibold leading-[1.1] tracking-tight text-stone-900 sm:text-3xl">
            {HEADING_LINES.map((line, lineIndex) => (
              <div key={lineIndex} className="overflow-hidden">
                {line.map((word, i) => (
                  <span key={i} className="hero-word inline-block pb-1 align-bottom">
                    {word}
                    {i < line.length - 1 ? " " : ""}
                  </span>
                ))}
                {lineIndex < HEADING_LINES.length - 1 ? <br /> : null}
              </div>
            ))}
          </h1>
          <p className="hero-sub mt-6 max-w-xl text-lg leading-relaxed text-stone-600">
            I turn ideas into working prototypes, fast — combining code,
            design, and AI-powered tools to explore what a product could be
            before anyone commits to how it should be built.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#work"
              onMouseEnter={handlePressEnter}
              onMouseLeave={handlePressLeave}
              className="hero-cta rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-stone-700"
            >
              View my work
            </a>
            <a
              href="mailto:sixian.chen17@gmail.com"
              onMouseEnter={handlePressEnter}
              onMouseLeave={handlePressLeave}
              className="hero-cta rounded-full border border-stone-300 px-6 py-3 text-sm font-medium text-stone-900 transition-colors hover:border-stone-400 hover:bg-stone-100"
            >
              Get in touch
            </a>
          </div>
        </div>

        <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
          <div className="relative">
            <div className="hero-blob pointer-events-none absolute inset-0 -z-10 m-auto h-56 w-72 rounded-full bg-gradient-to-br from-amber-200/50 to-stone-300/40 blur-3xl sm:h-64 sm:w-96" />
            <StoryboardIllustration
              className="hero-portrait-img w-72 -rotate-2 drop-shadow-xl sm:w-96 lg:w-[26rem] xl:w-[30rem]"
              style={{ "--primary-svg-color": "#b45309" } as React.CSSProperties}
              role="img"
              aria-label="Animated illustration of a UX storyboard: a whiteboard with sticky notes and two connected wireframe screens showing a user flow, with a designer walking past"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
