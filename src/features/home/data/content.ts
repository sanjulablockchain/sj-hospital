/**
 * Copy for the home page bands that have no data file of their own: the hero
 * and its ticker, the "find a specialist" strip, the quick access mosaic, "who we are" and its stat cards, the
 * free OPD band, the specialties carousel, the patient care tiles, the
 * pharmacy band, the standards band and the closing "come see us" band. The
 * reviews, international care, network, FAQ, media and careers bands read
 * their own files beside this one, and `getContent.ts` fetches all of them
 * once per request.
 *
 * Layout and copy follow the v4 reference
 * (docs/superpowers/specs/2026-09-23-home-page-v4-reference.html). Facts
 * (phone numbers, prices, counts, routes, image paths, icon and tone keys)
 * live here and nowhere else; `content.si.ts` / `content.ta.ts` may only
 * replace prose. Where the reference and the repo disagreed on a fact or a
 * house spelling, the repo won: "X-ray", "in-house", and "Ambulance" is not a
 * service, so its chip goes to the facilities page's ambulance section.
 */

// Relative imports straight to each feature's own data file, not its
// `index.ts`: `index.ts` also re-exports that feature's Page component from
// a `.tsx` file, and `node --test` (which loads this file directly, through
// bands.test.ts and content.i18n.test.ts) has no JSX transform, only
// TypeScript type-stripping.
import { hero as pharmacyHero } from "../../pharmacy/data/content.ts";
import { DIRECTIONS_URL } from "../../contact/data/content.ts";
import type { ServiceGroup } from "../../services/types.ts";
import type { HomeIconKey, StatTone } from "../types.ts";

/**
 * Not yet read by a Sinhala or Tamil speaker. `npm run i18n:status` lists
 * every file still in this state.
 */
export const __review = { status: "draft", reviewer: null, date: null } as const;

/**
 * `hero.locationLabel` is the vertical rail beside the slides, the one field
 * the old motto hero keeps. The slides themselves are in `heroSlides.ts`:
 * hero copy is English in every locale, so they live outside this overlaid
 * module (whose walker would otherwise demand eight placeholder entries per
 * language).
 */
export const hero = {
  locationLabel: "Negombo, Sri Lanka",
};

/** Assistive labels on the slideshow controls. `{n}`, `{total}` and `{kicker}` are filled per dot. */
export const heroControls = {
  ariaShow: "Slide {n} of {total}: {kicker}",
  ariaPrev: "Previous slide",
  ariaNext: "Next slide",
};

/** The five-item ticker under the hero. The room price is the fact `facilities/data/content.ts` owns. */
export const statTickerItems = [
  "Emergency open 24/7",
  "Surgical theatres to US protocol",
  "Cleaned every two hours",
  "Reports same day, checked twice",
  "Rooms from 9,500 LKR",
];

/**
 * `#find-a-specialist`: the strip directly under the hero. It carries NO
 * figure: `{consultants}` and `{specialities}` are counted by
 * `specialistStrip.ts` from the e-channeling directory, and `{phone}` is the
 * channelling desk from `contact`'s constants, both filled by HomePage. The
 * eight chips are facts too (each pinned to a directory speciality), so they
 * live in `specialistStrip.ts`, not here, where the overlay walker would
 * demand eight placeholder entries per language.
 *
 * The directory filters by speciality in component state only (no query
 * parameter or hash), so every chip links to the e-channeling page itself.
 * No price or saving is claimed here, at the owner's instruction.
 */
export const findSpecialist = {
  eyebrow: "Specialist channelling",
  headingTemplate: "{consultants} consultants. {specialities} specialities. 7 days a week.",
  body: "Start with a free OPD doctor, or book a specialist online, any time of day.",
  ariaChips: "Book a consultant by speciality",
  chipsHref: "/e-channeling",
  ctaPrimary: "Book a consultant online",
  hrefPrimary: "/e-channeling",
  ctaSecondaryTemplate: "Call the channelling desk {phone}",
};

/**
 * `#book`: the mosaic under the hero. `cta` leaves are link labels (English by
 * the register rule); `bodyTemplate` carries a `{count}` the component fills
 * with `services.length`. "Get directions" opens the same Google Maps route
 * the contact page's map offers, imported rather than typed twice.
 */
export const quickAccess = {
  channel: {
    heading: "Channel a doctor",
    body: "Pick a consultant and a time online, or walk in to our free OPD.",
    cta: "Book a consultation",
    href: "/e-channeling",
    photo: "/images/career-staff.jpg",
    photoAlt: "St. Joseph Hospital doctors and nurses",
  },
  emergencyCall: {
    heading: "24 hour emergency assistance. Call us on",
    href: "tel:+94117848484",
  },
  emergency: {
    title: "Emergency assistance",
    body: "Walk in at any hour. The ambulance bay is open 24/7, and critical care opens soon.",
    cta: "Read more",
    href: "/services/accident-emergency",
    photo: "/images/services/heroes/accident-emergency.jpg",
    photoAlt: "The St. Joseph Hospital emergency team",
  },
  facilities: {
    title: "Facilities and services",
    bodyTemplate: "{count} services under one roof, run to US protocol.",
    cta: "Read more",
    href: "/services",
    photo: "/images/services/heroes/laboratory.jpg",
    photoAlt: "The St. Joseph Hospital laboratory",
  },
  location: {
    title: "Our location",
    body: "229/10 St. Joseph Street, Negombo. Ten minutes from the airport.",
    cta: "Get directions",
    href: DIRECTIONS_URL,
    photo: "/images/hero-exterior.jpg",
    photoAlt: "The St. Joseph Hospital building",
  },
};

/**
 * `#about`. `stats[*].value` is a fact (`{count}` is filled with
 * `services.length`); `icon`, `tone` and `href` are structural keys. `label`
 * and `desc` are the stat's caption and translate, the same split the old
 * `caption` had.
 *
 * Each card's `href` is the page that backs its claim: emergency care,
 * the services directory, the facilities page's own floors and hygiene
 * sections, home care, and international care. The "Emergency and OPD"
 * card names two services; it goes to accident and emergency, since the
 * free OPD claim already has its own band and link two sections down.
 */
export const whoWeAre = {
  eyebrow: "Who we are",
  heading: "A USA hospital in a Sri Lankan neighbourhood",
  intro:
    "Managed and operated by the Kids & Teens Pediatric Medical Group of Los Angeles: the standards, protocols and clinical discipline of American care, priced for families in Negombo.",
  body: "Consumables are never reused. Every surface is cleaned on a two hour cycle. Every report is read by two doctors before it reaches you.",
  stats: [
    {
      icon: "clock",
      value: "24/7",
      label: "Emergency",
      desc: "Accident and emergency care, every hour, every day of the year.",
      tone: "red",
      href: "/services/accident-emergency",
    },
    {
      icon: "grid",
      value: "{count}",
      label: "Services",
      desc: "From emergency care to women's health, under one roof.",
      tone: "brand",
      href: "/services",
    },
    {
      icon: "building",
      value: "6",
      label: "Floor hospital",
      desc: "Purpose built in Negombo, with ambulance bay and covered arrival.",
      tone: "sky",
      href: "/facilities#floors",
    },
    {
      icon: "spark",
      value: "2h",
      label: "Cleaning cycle",
      desc: "Every surface, cleaned to US specification.",
      tone: "green",
      href: "/facilities#hygiene",
    },
    {
      icon: "ambulance",
      value: "6",
      label: "Home visit vehicles",
      desc: "Doctors, nurses and lab technicians at your door.",
      tone: "orange",
      href: "/home-care#visits",
    },
    {
      icon: "plane",
      value: "10",
      label: "Minutes from the airport",
      desc: "Bandaranaike International to our door.",
      tone: "brand",
      href: "/international-care",
    },
  ] satisfies { icon: HomeIconKey; value: string; label: string; desc: string; tone: StatTone; href: string }[],
};

/**
 * `#free-opd`: the band announcing that an OPD consultation costs nothing.
 * `eyebrow` is the "A first for Sri Lanka" pill. It carries NO figures,
 * deliberately: the 24 hours, the same-day slots and the 10% laboratory
 * discount all have one home, the `outpatient-department` entry in
 * `services/data/clinics.ts`; `bands.test.ts` fails if a number appears.
 *
 * The photograph is one of the hospital's own doctors, cut from the
 * five-clinician team frame (`2025/08/DSC_6347.jpg`); see the git history of
 * this file for the three frames it replaced and why.
 */
export const freeOpd = {
  eyebrow: "A first for Sri Lanka",
  heading: "Seeing a doctor costs you nothing",
  body: "Consultations at our outpatient department are free, so nobody has to weigh up whether a fever, a lump or a week of pain is worth the money. Walk in and see a doctor.",
  points: [
    "Free consultation, 7.00 AM to 6.00 PM",
    "General complaints and specialist referral alike",
    "Your diagnosis explained before you leave",
  ],
  ctaPrimary: "See the OPD",
  hrefPrimary: "/services/outpatient-department",
  ctaSecondary: "Call the hospital",
  hrefSecondary: "tel:+94117848484",
  photo: "/images/home/free-opd-doctor.jpg",
  photoAlt:
    "A St. Joseph Hospital doctor in a branded white coat, arms folded, a stethoscope around his neck.",
};

/**
 * `#laboratory`: the teaser band between the free OPD band and the community
 * band. It carries NO figure: `{count}` and `{fromPrice}` are filled by the
 * page from the laboratory feature's catalogue summary, and each of the
 * eight tiles names one of the laboratory feature's own `featuredCodes` (its
 * price list page's ticker shows the same eight, with prices; the tiles here
 * carry none), checked against the catalogue by code, so a re-import of the
 * price list changes this band too
 * (`laboratoryTeaser.test.ts`). No array of facts lives here: the overlay
 * walker would demand eight placeholder entries for it in every language.
 */
export const laboratory = {
  eyebrow: "Laboratory",
  heading: { line1: "The best equipment,", line2: "at the lowest prices." },
  bodyTemplate:
    "{count} tests, most back the same day, every report read by two doctors, and prices set for Negombo. Tests from {fromPrice} LKR onwards.",
  ctaPrimary: "See all tests and prices",
  hrefPrimary: "/laboratory-tests",
  ctaSecondary: "Book a test",
  hrefSecondary: "/services/laboratory",
};

/**
 * `#community`: the band under the free OPD one, on the work the hospital does
 * for the town rather than for its patients. Every claim has a home elsewhere:
 * the Wellness Centers in `school-wellness/data/schools.ts` (the hospital's own
 * tracker, verified, and the source of both `{total}` and `{open}`, which the
 * component counts so the figures can never drift), the free consultation in
 * `freeOpd` above, and the trilingual health tips in `features/health-tips`.
 *
 * It deliberately does NOT say the school programme is free. That is in
 * `school-wellness/data/content.ts`'s list of unverified placeholder claims,
 * and this band must not promote it to fact. The "LKR 0" figure is the OPD
 * consultation, which is.
 *
 * The three tiles are the hospital's own photographs, already on the site:
 * the school assembly from the programme's hero, three clinicians from the
 * careers page, and the reception desk.
 */
export const community = {
  eyebrow: "In our community",
  heading: "Good care should reach everyone",
  body: "A hospital belongs to the town around it. Our doctors and nurses set up Wellness Centers inside local schools and run screening and health programmes there through the school year. Our OPD consultation is free, so cost never stands between anyone and a doctor, and our health tips are free to read in English, Sinhala and Tamil.",
  stats: [
    { value: "{total}", label: "Schools in our Wellness Center Program" },
    { value: "{open}", label: "Wellness Centers already open" },
    { value: "LKR 0", label: "For an OPD consultation" },
  ],
  ctaPrimary: "Our school programme",
  hrefPrimary: "/school-wellness",
  ctaSecondary: "Free health tips",
  hrefSecondary: "/health-tips",
  // Keyed rather than an array so the overlays, which carry no tile strings
  // (alt text stays English on this page), need no placeholder entries.
  tiles: {
    school: {
      photo: "/images/school-wellness/assembly.jpg",
      photoAlt: "A school assembly of students in uniform seen from behind, seated in rows.",
    },
    team: {
      photo: "/images/career-staff.jpg",
      photoAlt: "A nurse, a doctor in a white coat and a doctor in scrubs, arms folded, in St. Joseph Hospital uniforms.",
    },
    welcome: {
      photo: "/images/welcome.jpg",
      photoAlt: "The St. Joseph Hospital reception desk, its counter reading We treat the human spirit.",
    },
  },
};

export type SpecialtyLink = { title: string; href: string };
export type SpecialtyTab = {
  /** Compared against `SERVICE_GROUPS`; the tabs run in that order. */
  group: ServiceGroup;
  label: string;
  title: string;
  desc: string;
  image: string;
  links: SpecialtyLink[];
};

/**
 * `#services`: six tabs, one per service group, each with a photograph, a
 * paragraph and the group's top services as chips. Every `/services/<slug>`
 * href names a real entry in `services/data/services.ts`
 * (`specialties.test.ts`). Ambulance is not a service in the catalogue, so its
 * chip goes to the facilities page's ambulance section. `headingTemplate` and
 * `viewAll.ctaTemplate` take `{count}`; `countTemplate` takes `{n}` and
 * `{total}`.
 */
export const specialties = {
  eyebrow: "What we do",
  headingTemplate: "{count} services, six ways we look after you",
  body: "From a walk in consultation to surgery, diagnostics and care at home, every service runs to the same American protocol.",
  topServicesHeading: "Top services",
  findDoctor: { cta: "Find a doctor", href: "/e-channeling" },
  exploreMore: { cta: "Explore more", href: "/services#directory" },
  viewAll: { ctaTemplate: "View all {count} services", href: "/services" },
  countTemplate: "{n} of {total}",
  ariaPrev: "Previous specialty",
  ariaNext: "Next specialty",
  tabs: [
    {
      group: "Emergency",
      label: "Emergency",
      title: "Emergency and critical care",
      desc: "Accident and emergency care around the clock, with intensive and critical care opening soon. Walk in at any hour, every day of the year, or call and we come to you.",
      image: "/images/services/heroes/accident-emergency.jpg",
      links: [
        { title: "Accident and emergency", href: "/services/accident-emergency" },
        { title: "Intensive and critical care", href: "/services/intensive-critical-care" },
        { title: "Ambulance", href: "/facilities#ambulance" },
      ],
    },
    {
      group: "Surgical",
      label: "Surgical",
      title: "Surgical care",
      desc: "Consultant led theatres with consultant anaesthesia, single use consumables, sterile tracking on every instrument set and a nurse assigned to your recovery.",
      image: "/images/services/heroes/general-surgery.jpg",
      links: [
        { title: "General surgery", href: "/services/general-surgery" },
        { title: "Orthopaedic surgery", href: "/services/orthopaedic-surgery" },
        { title: "ENT surgery and audiology", href: "/services/ent-surgery" },
        { title: "Urology", href: "/services/urology" },
        { title: "Ophthalmology and cataract", href: "/services/ophthalmology" },
        { title: "Neurosurgery", href: "/services/neurosurgery" },
        { title: "Endoscopy", href: "/services/endoscopy" },
      ],
    },
    {
      group: "Diagnostics",
      label: "Diagnostics",
      title: "Laboratory and imaging",
      desc: "A 24 hour laboratory and digital X-ray, with every report read by two doctors and returned the same day. OPD patients save 10% on laboratory tests.",
      image: "/images/services/heroes/laboratory.jpg",
      links: [
        { title: "Laboratory services", href: "/services/laboratory" },
        { title: "Radiology and digital X-ray", href: "/services/radiology" },
        { title: "Cardiac screening and ECG", href: "/services/cardiac-screening" },
        { title: "CTG and fetal monitoring", href: "/services/fetal-monitoring" },
      ],
    },
    {
      group: "Clinics",
      label: "Clinics",
      title: "Specialist clinics",
      desc: "Specialist clinics beside a free outpatient department, so a referral is a walk down the corridor rather than a trip across town.",
      image: "/images/services/heroes/cardiology.jpg",
      links: [
        { title: "Outpatient department", href: "/services/outpatient-department" },
        { title: "Cardiology", href: "/services/cardiology" },
        { title: "Dermatology", href: "/services/dermatology" },
        { title: "Diabetes and endocrine care", href: "/services/diabetes-endocrinology" },
        { title: "Neurology", href: "/services/neurology" },
        { title: "Nephrology", href: "/services/nephrology" },
        { title: "Physiotherapy", href: "/services/physiotherapy" },
        { title: "Mental health", href: "/services/mental-health" },
      ],
    },
    {
      group: "Women & children",
      label: "Women and children",
      title: "Women and children",
      desc: "Gynaecology and paediatric care, led by the same Kids and Teens protocol our Los Angeles group uses for its own patients, with maternity care opening soon.",
      image: "/images/services/heroes/obstetrics-maternity.jpg",
      links: [
        { title: "Obstetrics and maternity", href: "/services/obstetrics-maternity" },
        { title: "Gynaecology", href: "/services/gynaecology" },
        { title: "Paediatrics and neonatal care", href: "/services/paediatrics" },
        { title: "Fertility and embryology", href: "/services/fertility" },
        { title: "Vaccination clinic", href: "/services/vaccination-clinic" },
      ],
    },
    {
      group: "At home",
      label: "At home",
      title: "Care at home",
      desc: "A pharmacy that never closes, medicine delivered across Negombo and home visits on six dedicated vehicles, with telemedicine coming soon.",
      image: "/images/services/heroes/home-visits.jpg",
      links: [
        { title: "24 hour pharmacy", href: "/services/pharmacy" },
        { title: "Medicine delivery", href: "/services/medicine-delivery" },
        { title: "Home visits", href: "/services/home-visits" },
        { title: "Telemedicine", href: "/services/telemedicine" },
      ],
    },
  ] satisfies SpecialtyTab[],
};

/**
 * `#care`. The six tiles themselves are the Patient Care menu of
 * `src/config/megaNavigation.ts`, read through `patientCareTiles.ts`, so the
 * labels and one-liners have one home; only the band's own copy lives here.
 * "All patient care" has no index page of its own, so it opens the first
 * tile's destination.
 */
export const patientCare = {
  heading: "Committed to your better health",
  body1:
    "St. Joseph Hospital is a six floor, purpose built hospital in Negombo, run to the protocols of an American pediatric group.",
  body2:
    "Care does not stop at the ward. Our pharmacy never closes, our doctors visit homes and schools, and travelling patients are looked after from the airport onward.",
  cta: "All patient care",
  href: "/facilities",
};

/**
 * `#pharmacy`. The heading is `pharmacy`'s own hero heading, read back
 * through its data file rather than typed here a second time. `stats[*].value`
 * is a fact and stays in this file only; `label` is the caption and
 * translates. `tone` picks the value's colour.
 */
export const pharmacy = {
  eyebrow: "24 hour pharmacy",
  heading: {
    line1: pharmacyHero.headingLead,
    line2: pharmacyHero.headingOutline,
    line3: pharmacyHero.headingAccent,
  },
  body: "Our in-house pharmacy stocks only verified, authorized stock, dispensed by pharmacists who can read your file, at any hour of the night.",
  ctaPrimary: "Order a delivery",
  hrefPrimary: "/pharmacy#delivery",
  ctaSecondary: "Ask a pharmacist",
  hrefSecondary: "/pharmacy#contact",
  stats: [
    { icon: "clock", label: "Counter hours", value: "24 / 7", tone: "ink" },
    { icon: "ambulance", label: "Home delivery radius", value: "Negombo", tone: "ink" },
    { icon: "report", label: "Prescriptions on file", value: "Digital", tone: "sky" },
    { icon: "flask", label: "OPD patient lab discount", value: "10%", tone: "brand" },
  ] satisfies { icon: HomeIconKey; label: string; value: string; tone: "ink" | "sky" | "brand" }[],
};

/** `#standards`: the deep band and the motto plaque hanging off its foot. */
export const standards = {
  heading: "Built like a US facility",
  sub: "Medical quality care, to American protocol",
  items: [
    {
      icon: "drop",
      title: "Single use consumables",
      desc: "Consumables are never reused, and waste is managed to international protocol.",
    },
    {
      icon: "shield",
      title: "Infection control",
      desc: "Every surface is cleaned on a two hour cycle, to US specification.",
    },
    {
      icon: "report",
      title: "Reports read twice",
      desc: "Every result is read by two doctors before it reaches you, the same day.",
    },
    // The group's size is the owner's figure (2026-11-30): 95 doctors in
    // Los Angeles. Governance,
    // protocols and training are what `network.ts` credits the group with.
    {
      icon: "globe",
      title: "Governed from Los Angeles",
      desc: "Protocols, physician training and clinical oversight come from Kids & Teens Medical Group, 95 doctors in Los Angeles.",
    },
  ] satisfies { icon: HomeIconKey; title: string; desc: string }[],
  /** The motto set as a brand mark, English in every locale (see ThemedFooter's note). */
  plaqueHeading: "To live is a privilege.",
};

/**
 * `#contact`: the closing band. "St. Joseph Street" keeps the hospital's own
 * street name in English, unchanged, the same rule `contact`'s own content.ts
 * states. `contactRows[*].label` are link labels (English); `href` and `icon`
 * are facts.
 */
export const contactCta = {
  eyebrow: "Come see us",
  heading: "Open right now. Yes, right now.",
  body: "229/10 St. Joseph Street, Negombo. Walk in, call us, or send a message on WhatsApp.",
  contactRows: [
    { label: "Surgical care", href: "/services/general-surgery", icon: "arrow" },
    { label: "Reserve a room", href: "/accommodation", icon: "arrow" },
    { label: "WhatsApp 074 222 333 4", href: "https://wa.me/94742223334", icon: "chat" },
    { label: "0117 84 84 84 / 031", href: "tel:+94117848484", icon: "phone" },
  ] satisfies { label: string; href: string; icon: HomeIconKey }[],
};
