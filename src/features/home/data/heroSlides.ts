/**
 * The hero is a slideshow of nine designed banners, one per advantage the
 * hospital leads with, in the order the owner set on 2026-10-28 (the ninth,
 * Ratnapura, added 2026-10-29). The banners were made by the hospital's
 * design agency, Novagraphy (delivered 2026-11-25 and 2026-12-04, see
 * docs/image-credits.md), and carry their own heading, text, phone pill,
 * logo and affiliation badge, so the hero draws no copy over them.
 *
 * Each slide is one image and one link. `label` names the slide on its dot
 * for a screen reader; `alt` repeats everything the banner prints, because
 * that text is in the picture and nowhere else on the slide. The agency sent
 * 16:9 desktop artwork only (the first four also came in 9:16, unused so
 * every slide keeps one shape), so the same 1920x1080 file serves every
 * screen width, at the owner's decision (2026-12-04).
 *
 * Banner copy is English in every locale (the hero register rule), so this
 * module has no `.si.ts` / `.ta.ts` overlay.
 *
 * The hero these banners replaced (nine photo slides with live headings,
 * buttons and the Ken Burns zoom) is kept under the git tag
 * `hero-photo-slideshow`; its photographs are still in public/images/home.
 */
export type HeroSlideContent = {
  id: string;
  label: string;
  href: string;
  banner: string;
  alt: string;
};

/** Time each slide holds before the next crossfade begins (the owner asked for three seconds, 2026-11-17; five before that). */
export const HERO_SLIDE_INTERVAL_MS = 3000;

/** Blue Sapphire Hospital's own site; heroSlides.test.ts pins it to the locations feature's `RATNAPURA_SITE_URL`. */
export const BLUE_SAPPHIRE_SITE_URL = "https://bluesapphirehospitals.lk";

/** The page's one `<h1>`, visually hidden: the banners print their own headings. */
export const HERO_HEADING = "St. Joseph Hospital, Negombo";

export const heroSlides: readonly HeroSlideContent[] = [
  {
    id: "free-opd",
    label: "Free OPD",
    href: "/services/outpatient-department",
    banner: "/images/home/banners/banner-free-opd-2026-12.webp",
    alt: "Free OPD. Seeing a doctor costs you nothing. Free outpatient consultations from 7.00 AM to 6.00 PM, a first for Sri Lanka. Call anytime: 0317 84 84 84.",
  },
  {
    id: "medicine-delivery",
    label: "Pharmacy and delivery",
    href: "/services/medicine-delivery",
    banner: "/images/home/banners/banner-medicine-delivery-2026-12.webp",
    alt: "24/7 Pharmacy and Delivery. A promise of care, day and night. 100% genuine medications from our 24/7 pharmacy, now delivered with respect straight to your doorstep within 1 km. Call anytime: 0317 84 84 84, www.sjhospital.lk.",
  },
  {
    id: "patient-transport",
    label: "Ambulance, 24/7",
    href: "/facilities#ambulance",
    banner: "/images/home/banners/banner-ambulance-2026-12.webp",
    alt: "Ambulance, 24/7. Our own ambulances, on call at every hour for emergencies and transfers. Call anytime: 0317 84 84 84.",
  },
  {
    id: "digital-xray",
    label: "Digital X-ray",
    href: "/services/radiology",
    banner: "/images/home/banners/banner-digital-xray-2026-12.webp",
    alt: "Digital X-Ray. First in Negombo, unmatched in precision. Proudly home to Negombo's only digital X-ray, delivering crystal clear imaging, lower radiation and faster answers you can trust. No. 229/10, St. Joseph Street, Negombo.",
  },
  {
    id: "laboratory",
    label: "Laboratory",
    href: "/laboratory-tests",
    banner: "/images/home/banners/banner-laboratory-2026-12.webp",
    alt: "Laboratory. The best equipment. The lowest prices. Most reports the same day, and every report checked by two doctors. Book a lab test: 0317 84 84 84.",
  },
  {
    id: "channeling",
    label: "Specialist channeling",
    href: "/e-channeling",
    banner: "/images/home/banners/banner-specialist-channeling-2026-12.webp",
    alt: "Specialist Channeling. Excellence in every consultation. Super Channeling brings Sri Lanka's most respected specialists to Negombo, backed by US-managed standards and a heart for our community. Reserve your visit: 0317 84 84 84.",
  },
  {
    id: "insurance",
    label: "Insurance",
    href: "/contact-us",
    banner: "/images/home/banners/banner-insurance-2026-12.webp",
    alt: "Insurance. We accept all insurance. Every insurer, personal or corporate, at the OPD and on the wards; our billing desk handles the paperwork. For insurance assistance: 0317 84 84 84.",
  },
  {
    id: "cashless",
    label: "Cashless care",
    href: "/about-us",
    banner: "/images/home/banners/banner-cashless-2026-12.webp",
    alt: "Cashless care. Free consultation, cashless admission, reports read twice and surfaces cleaned every two hours. Cashless admission: 0317 84 84 84.",
  },
  // The link goes to Blue Sapphire Hospital's own site in the same tab, at the
  // owner's request (2026-11-20).
  {
    id: "ratnapura",
    label: "Our sister hospital in Ratnapura",
    href: BLUE_SAPPHIRE_SITE_URL,
    banner: "/images/home/banners/banner-ratnapura-2026-12.webp",
    alt: "Our sister hospital in Ratnapura: Blue Sapphire Hospital, No. 189 Colombo Road, Ratnapura. Open 24 hours. 045 250 0500. bluesapphirehospitals.lk.",
  },
];
