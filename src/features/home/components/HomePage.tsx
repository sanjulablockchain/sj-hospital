import { ThemedShell } from "@/components/layout/ThemedShell";
import { FloatingActions } from "@/components/layout/FloatingActions";
import type { Locale } from "@/lib/i18n/locales";
import { localeHref } from "@/lib/i18n/paths";
import { services } from "@/features/services";
import { featuredCodes, fillTemplate, labCatalogueSummary, labTests } from "@/features/laboratory";
import { getHomeContent } from "../data/getContent";
import { heroSlides, HERO_SLIDE_INTERVAL_MS } from "../data/heroSlides";
import { specialistStrip } from "../data/specialistStrip";
import { HeroSection } from "./HeroSection";
import { FindSpecialistSection } from "./FindSpecialistSection";
import { QuickAccessSection } from "./QuickAccessSection";
import { WhoWeAreSection } from "./WhoWeAreSection";
import { FreeOpdSection } from "./FreeOpdSection";
import { LaboratorySection } from "./LaboratorySection";
import { CommunitySection } from "./CommunitySection";
import { SpecialtiesSection } from "./SpecialtiesSection";
import { PatientCareSection } from "./PatientCareSection";
import { PharmacySection } from "./PharmacySection";
import { StandardsSection } from "./StandardsSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { InternationalCareSection } from "./InternationalCareSection";
import { NetworkSection } from "./NetworkSection";
import { PartnerLogosSection } from "./PartnerLogosSection";
import { FaqSection } from "./FaqSection";
import { MediaCareersSection } from "./MediaCareersSection";
import { ContactCtaSection } from "./ContactCtaSection";
import { HomeFooter } from "./HomeFooter";
import { AnnouncementModal } from "./AnnouncementModal";

/**
 * The home page, rebuilt to the v4 reference
 * (docs/superpowers/specs/2026-09-23-home-page-v4-design.md): the brand
 * palette, the solid header with the utility bar above it, and the bands in
 * the reference's order. All copy is fetched ONCE here through
 * `getHomeContent` and handed down as props, so the Client Component leaves
 * (the slideshow, the specialties carousel, the reviews carousel, the network
 * accordion, the FAQ list and the announcement pop-up) never import a data
 * file and no translation reaches the client bundle.
 *
 * `AnnouncementModal` sits last, outside `<main>` beside `FloatingActions`:
 * it is chrome over the page rather than a band of it.
 */
export async function HomePage({ locale }: { locale: Locale }) {
  const home = await getHomeContent(locale);
  const { content } = home;

  // The hero slides leave here ready to render: the laboratory slide's
  // `{count}` / `{fromPrice}` filled from the catalogue summary and every
  // route passed through `localeHref` (`tel:` is left alone), so the client
  // leaf never touches a data file or the locale.
  const slides = heroSlides.map((slide) => ({
    ...slide,
    body: fillTemplate(slide.body, labCatalogueSummary),
    ctaPrimary: { ...slide.ctaPrimary, href: localeHref(slide.ctaPrimary.href, locale) },
    ctaSecondary: slide.ctaSecondary
      ? { ...slide.ctaSecondary, href: localeHref(slide.ctaSecondary.href, locale) }
      : undefined,
  }));

  // The laboratory band's figures come from the catalogue, never the copy:
  // the body's `{count}` / `{fromPrice}` are filled here, and each tile is
  // kept only while its test is in the catalogue, so a re-imported price
  // list changes the band on its own. The tiles show names, not prices.
  const laboratoryBody = fillTemplate(content.laboratory.bodyTemplate, labCatalogueSummary);
  const laboratoryTiles = featuredCodes.flatMap(({ code, label }) =>
    labTests.some((t) => t.code === code) ? [label] : []
  );

  return (
    <ThemedShell palette="brand" header="solid" utilityBar>
      <main>
        <HeroSection
          slides={slides}
          intervalMs={HERO_SLIDE_INTERVAL_MS}
          controls={content.heroControls}
          locationLabel={content.hero.locationLabel}
          tickerItems={content.statTickerItems}
        />
        <FindSpecialistSection
          content={content.findSpecialist}
          consultants={specialistStrip.consultants}
          specialities={specialistStrip.specialities}
          chips={specialistStrip.chips}
          phone={specialistStrip.phone}
          phoneHref={specialistStrip.phoneHref}
          locale={locale}
        />
        <QuickAccessSection content={content.quickAccess} servicesCount={services.length} locale={locale} />
        <WhoWeAreSection content={content.whoWeAre} servicesCount={services.length} locale={locale} />
        <FreeOpdSection content={content.freeOpd} locale={locale} />
        <LaboratorySection content={content.laboratory} body={laboratoryBody} tiles={laboratoryTiles} locale={locale} />
        <CommunitySection content={content.community} locale={locale} />
        <SpecialtiesSection content={content.specialties} servicesCount={services.length} locale={locale} />
        <PatientCareSection content={content.patientCare} locale={locale} />
        <PharmacySection content={content.pharmacy} locale={locale} />
        <StandardsSection content={content.standards} />
        <TestimonialsSection
          items={home.testimonials.testimonials}
          heading={home.testimonials.heading}
          body={home.testimonials.body}
          ariaShow={home.testimonials.ariaShow}
          ariaPrev={home.testimonials.ariaPrev}
          ariaNext={home.testimonials.ariaNext}
          photo={home.testimonials.photo}
          photoAlt={home.testimonials.photoAlt}
        />
        <InternationalCareSection content={home.internationalCare} locale={locale} />
        <NetworkSection content={home.network} locale={locale} />
        <PartnerLogosSection content={home.network} locale={locale} />
        <FaqSection content={home.faq} locale={locale} />
        <MediaCareersSection media={home.media} careers={home.careers} locale={locale} />
        <ContactCtaSection content={content.contactCta} locale={locale} />
      </main>
      <HomeFooter locale={locale} />
      <FloatingActions />
      <AnnouncementModal content={home.announcement} locale={locale} />
    </ThemedShell>
  );
}
