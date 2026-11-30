// Relative imports straight to each feature's own data file, not its
// `index.ts`: `index.ts` also re-exports that feature's Page component from a
// `.tsx` file, and `node --test` (which loads this file through
// specialistStrip.test.ts) has no JSX transform.
import { doctors, type Doctor } from "../../e-channeling/data/doctors.ts";
import { HOSPITAL_PHONE_LABEL, HOSPITAL_TEL } from "../../contact/data/content.ts";

/**
 * The facts behind the "Find a specialist" strip under the hero
 * (`#find-a-specialist`). Its prose lives in `content.ts` as
 * `findSpecialist`; this file holds only what is counted or checked.
 *
 * The two figures in the heading are counted from the e-channeling
 * directory's own `doctors` list, exactly the way `DoctorDirectory` counts
 * them for that page's intro line (rows, and distinct `specialization`
 * values), so a new roster changes the home page with no edit here.
 *
 * Each chip names the directory `specialization` it stands for, in the
 * directory's own spelling ("Pediatrician", "Dermatologist / Skin
 * Specialist"), beside the label the strip prints. HomePage keeps a chip only
 * while that speciality still has a consultant, the same rule the laboratory
 * band applies to its tiles, so a dropped speciality never leaves a chip that
 * lands on nobody. `specialistStrip.test.ts` fails if a chip stops matching.
 *
 * The chips are English in every locale (filter chips, by the register rule),
 * so this module has no `.si.ts` / `.ta.ts` overlay, for the same reason
 * `heroSlides.ts` has none.
 */
export const featuredSpecialities = [
  { label: "Paediatrician", specialization: "Pediatrician" },
  { label: "Gynaecologist", specialization: "Gynecologist" },
  { label: "Physician", specialization: "Physician" },
  { label: "Cardiologist", specialization: "Cardiologist" },
  { label: "Surgeon", specialization: "Surgeon" },
  { label: "Orthopaedic Surgeon", specialization: "Orthopaedic Surgeon" },
  { label: "Dermatologist", specialization: "Dermatologist / Skin Specialist" },
  { label: "ENT Surgeon", specialization: "ENT Surgeon" },
] as const;

/** Consultants and distinct specialities in a directory list, counted as DoctorDirectory counts them. */
export function channellingSummary(list: readonly Doctor[]) {
  return {
    consultants: list.length,
    specialities: new Set(list.map((doctor) => doctor.specialization)).size,
  };
}

/** The chip labels whose speciality still has a consultant in `list`, in the order above. */
export function liveChipLabels(list: readonly Doctor[]): string[] {
  const present = new Set(list.map((doctor) => doctor.specialization));
  return featuredSpecialities.flatMap(({ label, specialization }) =>
    present.has(specialization) ? [label] : []
  );
}

/**
 * The channelling desk, as printed and as dialled. It is the hospital
 * switchboard, so it reads `contact`'s constants rather than typing the
 * digits again; the test pins it to the e-channeling page's own help rail.
 */
export const channellingDesk = { phone: HOSPITAL_PHONE_LABEL, phoneHref: HOSPITAL_TEL };

/** Everything the strip counts or checks, from the English directory (the figures are the same in every locale). */
export const specialistStrip = {
  ...channellingSummary(doctors),
  chips: liveChipLabels(doctors),
  ...channellingDesk,
};
