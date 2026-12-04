import { Ticker } from "@/components/ui/Ticker";
import type { HomeContent } from "../data/getContent";
import { HeroSlideshow, type HeroSlideView } from "./HeroSlideshow";

/**
 * The hero: nine designed banners, one per advantage the hospital leads with
 * (`heroSlides.ts`), with the slide controls and the stat ticker in a strip
 * beneath them. The banners print their own headings, so the page's `<h1>`
 * is visually hidden here and names the hospital.
 *
 * The strip under the banners is fixed-dark in both themes: it keeps the
 * look the hero band has always had and the Ticker is built for a dark
 * ground. Its literals are the ones this band has always used; see
 * CLAUDE.md's theme rule for why they stay.
 *
 * This stays a Server Component; `HeroSlideshow` is the one client leaf.
 * The header is in normal flow above this band (ThemedShell `header="solid"`),
 * and the banners' 16:9 shape sets the band's height at every width.
 */
export function HeroSection({
  heading,
  slides,
  intervalMs,
  controls,
  tickerItems,
}: {
  heading: string;
  slides: HeroSlideView[];
  intervalMs: number;
  controls: HomeContent["content"]["heroControls"];
  tickerItems: readonly string[];
}) {
  return (
    <section id="top" className="relative overflow-hidden bg-[#061026] sj-fixed-dark">
      <h1 className="sr-only">{heading}</h1>
      <HeroSlideshow slides={slides} intervalMs={intervalMs} copy={controls} />
      <Ticker items={tickerItems} />
    </section>
  );
}
