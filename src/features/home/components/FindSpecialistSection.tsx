import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { RevealStagger } from "@/components/ui/RevealStagger";
import type { Locale } from "@/lib/i18n/locales";
import { localeHref } from "@/lib/i18n/paths";
import type { HomeContent } from "../data/getContent";
import { HomeIcon } from "./HomeIcon";
import { ArrowRight, Container, Eyebrow, displayHeading, pillButton } from "./primitives";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--home-accent)]";

/**
 * `#find-a-specialist`: the strip directly under the hero, on the sky card
 * the free OPD and laboratory bands share. At `lg` the eyebrow, heading and
 * sub-line sit top left with the two buttons under them, and the eight
 * speciality chips fill the right column in a two column grid. Below `lg` it
 * stacks in reading order: copy, chips (still two columns: four across a
 * tablet crowded the longer names), then the buttons, full width on phones.
 *
 * Every chip is a real link (44px and taller) with a visible focus ring. The
 * figures, the chip labels and the desk number all arrive from HomePage
 * (counted from the e-channeling directory in `specialistStrip.ts`), so this
 * band never reads a data file and never types a figure.
 */
export function FindSpecialistSection({
  content,
  consultants,
  specialities,
  chips,
  phone,
  phoneHref,
  locale,
}: {
  content: HomeContent["content"]["findSpecialist"];
  consultants: number;
  specialities: number;
  chips: readonly string[];
  phone: string;
  phoneHref: string;
  locale: Locale;
}) {
  // One span per sentence, kept whole from `sm` up, so the wider layouts
  // break the heading between sentences and never between a figure and its
  // noun ("32 / specialities").
  const sentences = content.headingTemplate
    .replace("{consultants}", String(consultants))
    .replace("{specialities}", String(specialities))
    .split(/(?<=\.)\s+/);
  const chipsHref = localeHref(content.chipsHref, locale);
  const [callBefore, callAfter = ""] = content.ctaSecondaryTemplate.split("{phone}");

  return (
    <section id="find-a-specialist" aria-labelledby="find-a-specialist-heading" className="pt-16 sm:pt-22">
      <Container>
        <Reveal className="grid gap-8 rounded-[18px] bg-[var(--home-sky-bg)] px-5 py-10 sm:gap-10 sm:px-12 sm:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-x-16 lg:gap-y-9 lg:px-16 lg:py-16">
          <div className="flex min-w-0 flex-col gap-4.5 lg:self-end">
            <Eyebrow>{content.eyebrow}</Eyebrow>
            <h2 id="find-a-specialist-heading" className={`${displayHeading} text-balance`}>
              {sentences.map((sentence, i) => (
                <span key={sentence}>
                  {i > 0 && " "}
                  <span className="sm:inline-block">{sentence}</span>
                </span>
              ))}
            </h2>
            <p className="m-0 max-w-[480px] text-[17px] leading-[1.65] text-pretty text-[var(--home-body)]">
              {content.body}
            </p>
          </div>

          <nav
            aria-label={content.ariaChips}
            className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center"
          >
          <RevealStagger stepMs={50} className="grid grid-cols-2 gap-2.5 sm:gap-3">
            {chips.map((chip) => (
              <Link
                key={chip}
                href={chipsHref}
                className={`group flex h-full min-h-[52px] items-center justify-between gap-2 rounded-xl border border-[var(--home-hairline)] bg-[var(--home-bg)] px-3.5 py-2.5 text-[14px] leading-[1.25] font-bold text-[var(--home-heading)] transition-colors hover:border-[var(--home-brand-text)] hover:text-[var(--home-brand-text)] sm:min-h-[56px] sm:px-4.5 sm:text-[15px] ${focusRing}`}
              >
                <span className="min-w-0">{chip}</span>
                <HomeIcon
                  name="arrow"
                  size={16}
                  stroke={2}
                  className="hidden shrink-0 text-[var(--home-brand-text)] transition-transform group-hover:translate-x-0.5 min-[420px]:block"
                />
              </Link>
            ))}
          </RevealStagger>
          </nav>

          <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-start-1 lg:row-start-2 lg:self-start">
            <Link
              href={localeHref(content.hrefPrimary, locale)}
              className={`${pillButton("brand")} h-[54px] w-full justify-center px-6.5 text-[14px] tracking-[0.06em] uppercase sm:w-auto ${focusRing}`}
            >
              {content.ctaPrimary} <ArrowRight />
            </Link>
            <a
              href={phoneHref}
              className={`${pillButton("outline")} min-h-[54px] w-full flex-wrap justify-center gap-x-1.5 gap-y-0 px-6.5 py-3 text-center text-[15px] leading-[1.3] max-sm:whitespace-normal sm:w-auto ${focusRing}`}
            >
              {callBefore.trim()} <span className="whitespace-nowrap tabular-nums">{phone}</span>
              {callAfter.trim()}
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
