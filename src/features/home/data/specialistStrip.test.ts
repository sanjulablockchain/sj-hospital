import { test } from "node:test";
import assert from "node:assert/strict";
import { doctors, WEEKDAYS } from "../../e-channeling/data/doctors.ts";
import { helpRail } from "../../e-channeling/data/content.ts";
import { findSpecialist } from "./content.ts";
import {
  channellingSummary,
  featuredSpecialities,
  liveChipLabels,
  specialistStrip,
} from "./specialistStrip.ts";

test("the strip counts consultants and specialities from the e-channeling directory", () => {
  assert.equal(specialistStrip.consultants, doctors.length);
  assert.equal(
    specialistStrip.specialities,
    new Set(doctors.map((d) => d.specialization)).size
  );
});

test("channellingSummary counts rows and distinct specialities", () => {
  const sample = [
    { name: "A", specialization: "Surgeon", sessions: {} },
    { name: "B", specialization: "Surgeon", sessions: {} },
    { name: "C", specialization: "Physician", sessions: {} },
  ];
  assert.deepEqual(channellingSummary(sample), { consultants: 3, specialities: 2 });
});

test("every chip names a speciality the directory has a consultant for", () => {
  assert.equal(featuredSpecialities.length, 8);
  const present = new Set(doctors.map((d) => d.specialization));
  for (const { label, specialization } of featuredSpecialities) {
    assert.ok(present.has(specialization), `${label} (${specialization}) has no consultant`);
  }
  assert.deepEqual(
    specialistStrip.chips,
    featuredSpecialities.map((s) => s.label)
  );
});

test("a chip whose speciality has no consultant is dropped", () => {
  const onlySurgeons = [{ name: "A", specialization: "Surgeon", sessions: {} }];
  assert.deepEqual(liveChipLabels(onlySurgeons), ["Surgeon"]);
});

// The heading promises seven days; it stays true only while the roster has
// a session on every one of them.
test("the directory has a consultant session on every day of the week", () => {
  assert.match(findSpecialist.headingTemplate, /7 days a week/);
  for (const day of WEEKDAYS) {
    assert.ok(
      doctors.some((d) => d.sessions[day]?.length),
      `no consultant sits on ${day}`
    );
  }
});

test("the heading types no figure: both counts arrive through tokens", () => {
  assert.match(findSpecialist.headingTemplate, /\{consultants\}/);
  assert.match(findSpecialist.headingTemplate, /\{specialities\}/);
  assert.ok(!/\d{2,}/.test(findSpecialist.headingTemplate), "a count typed into the heading");
});

test("the desk number is the e-channeling page's own and every link goes to e-channeling", () => {
  assert.equal(specialistStrip.phone, helpRail.phone);
  assert.equal(specialistStrip.phoneHref, helpRail.phoneHref);
  assert.equal(specialistStrip.phoneHref, "tel:+94117848484");
  assert.match(findSpecialist.ctaSecondaryTemplate, /\{phone\}/);
  assert.equal(findSpecialist.hrefPrimary, "/e-channeling");
  assert.equal(findSpecialist.chipsHref, "/e-channeling");
});

test("the strip makes no price claim", () => {
  const copy = Object.values(findSpecialist).join(" ");
  assert.ok(!/%|lower|cheap|LKR|price/i.test(copy), "a price claim in the strip");
});
