"use client";

import Image from "next/image";
import { useHeroSlideshow } from "../hooks/useHeroSlideshow";

/**
 * One slide as the hero renders it: the data file's shape with `href`
 * already passed through `localeHref` by `HomePage` on the server.
 */
export type HeroSlideView = {
  id: string;
  label: string;
  href: string;
  banner: string;
  alt: string;
};

export type HeroControlsCopy = { ariaShow: string; ariaPrev: string; ariaNext: string };

/**
 * The slideshow itself: a 16:9 stage of designed banners and, below it, the
 * dots, counter and arrows. The banners carry their own text, logo and badge,
 * so nothing is drawn over them and the controls sit in their own strip
 * rather than covering the artwork.
 *
 * Each banner is one link to the page behind it. Banner layers mount on
 * demand (see `slideState.ts`) and crossfade by opacity; only the first is
 * preloaded. Inactive banners are inert, so the tab order and the
 * accessibility tree hold just the visible one, whose alt text repeats what
 * the banner prints. A live region names the slide when the reader changes
 * it (silent during auto rotation). Hover and focus hold the rotation; there
 * is no pause button, at the owner's request (2026-10-29). Below `sm:` the
 * dots are dropped (nine 44px targets plus the arrows do not fit in 335px)
 * and the counter and arrows carry the position on their own.
 *
 * The control strip is fixed-dark, with the literals recorded in
 * HeroSection.tsx.
 */
export function HeroSlideshow({
  slides,
  intervalMs,
  copy,
}: {
  slides: HeroSlideView[];
  intervalMs: number;
  copy: HeroControlsCopy;
}) {
  const { active, mounted, rotating, go, next, prev, pause, resume } = useHeroSlideshow(slides.length, intervalMs);

  const slide = slides[active];
  const total = String(slides.length).padStart(2, "0");

  return (
    <div
      className="relative"
      aria-roledescription="carousel"
      onPointerEnter={pause}
      onPointerLeave={resume}
      onFocus={pause}
      onBlur={resume}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") next();
        if (event.key === "ArrowLeft") prev();
      }}
    >
      {/* The stage is 16:9 of the page width, but never taller than the first
          screen leaves room for (100svh less the utility bar and header,
          about 122px, and the control strip below, 52px), so the whole banner
          and its controls are visible on arrival. When that height cap makes
          the banner narrower than the page, a blurred copy of the same banner
          fills the sides; it requests the same file at the same `sizes`, so
          the browser fetches it once. */}
      <div className="relative h-[min(56.25vw,calc(100svh-174px),1080px)] min-h-[200px] w-full overflow-hidden bg-[var(--home-surface-2)]">
        {slides.map((s, index) =>
          mounted.includes(index) ? (
            <a
              key={s.id}
              href={s.href}
              inert={index !== active}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${
                index === active ? "z-[1] opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={s.banner}
                alt=""
                aria-hidden
                fill
                loading={index === 0 ? undefined : "lazy"}
                sizes="(min-width: 1920px) 1920px, 100vw"
                className="scale-110 object-cover blur-2xl"
              />
              <span className="relative mx-auto block aspect-[16/9] h-full max-w-full">
                <Image
                  src={s.banner}
                  alt={s.alt}
                  fill
                  preload={index === 0}
                  loading={index === 0 ? undefined : "lazy"}
                  sizes="(min-width: 1920px) 1920px, 100vw"
                  className="object-contain"
                />
              </span>
            </a>
          ) : null
        )}
      </div>

      {/* Silent while the slides rotate on their own (a reader elsewhere on
          the page must not hear a new slide every few seconds), polite once
          they stop, so a slide the reader chose is announced. */}
      <p aria-live={rotating ? "off" : "polite"} className="sr-only">
        {slide.label}
      </p>

      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-5 py-1 sm:px-8 lg:px-11">
        <div role="tablist" aria-label={copy.ariaShow.replace(/\{.*$/, "").trim()} className="hidden flex-wrap sm:flex">
          {slides.map((s, index) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-label={copy.ariaShow.replace("{n}", String(index + 1)).replace("{total}", String(slides.length)).replace("{kicker}", s.label)}
              onClick={() => go(index)}
              className="group grid h-11 min-w-11 place-items-center px-2"
            >
              <span
                aria-hidden
                className={`block h-[3px] w-7 transition-all duration-300 ${
                  index === active ? "w-11 bg-[var(--home-accent)]" : "bg-white/30 group-hover:bg-white/60"
                }`}
              />
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-3">
          <span className="text-[12px] tracking-[0.18em] text-white/60 tabular-nums">
            {String(active + 1).padStart(2, "0")} / {total}
          </span>
          <button
            type="button"
            onClick={prev}
            aria-label={copy.ariaPrev}
            className="grid h-11 w-11 place-items-center border border-white/30 text-white transition-colors hover:bg-white/10"
          >
            <span aria-hidden>&larr;</span>
          </button>
          <button
            type="button"
            onClick={next}
            aria-label={copy.ariaNext}
            className="grid h-11 w-11 place-items-center border border-white/30 text-white transition-colors hover:bg-white/10"
          >
            <span aria-hidden>&rarr;</span>
          </button>
        </div>
      </div>
    </div>
  );
}
