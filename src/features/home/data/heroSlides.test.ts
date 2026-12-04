import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { BLUE_SAPPHIRE_SITE_URL, heroSlides, HERO_SLIDE_INTERVAL_MS } from "./heroSlides.ts";
import { RATNAPURA_SITE_URL } from "../../locations/data/content.ts";
import { serviceSlugs } from "../../services/data/services.ts";

const REPO = fileURLToPath(new URL("../../../../", import.meta.url));

/** Every static route under src/app/[locale], the way megaNavigation.test.ts walks them. */
function staticRoutes(dir: string, prefix = ""): string[] {
  const found: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith("[") || entry.name.startsWith("_")) continue;
    const route = `${prefix}/${entry.name}`;
    if (existsSync(join(dir, entry.name, "page.tsx"))) found.push(route);
    found.push(...staticRoutes(join(dir, entry.name), route));
  }
  return found;
}

/**
 * Whether the feature renders a section `id="<fragment>"`: literally in a
 * component, or as `id: "<fragment>"` in its data when the component sets
 * `id={item.id}` (the locations page does).
 */
function sectionExists(feature: string, fragment: string): boolean {
  const pattern = new RegExp(`id(="|: ")${fragment}"`);
  const walk = (d: string): boolean =>
    existsSync(d) &&
    readdirSync(d, { withFileTypes: true }).some((entry) =>
      entry.isDirectory() ? walk(join(d, entry.name)) : pattern.test(readFileSync(join(d, entry.name), "utf8"))
    );
  return ["components", "data"].some((sub) => walk(join(REPO, "src", "features", feature, sub)));
}

test("nine slides in the owner's order, each with a distinct id and its own banner on disk", () => {
  assert.deepEqual(
    heroSlides.map((s) => s.id),
    ["free-opd", "medicine-delivery", "patient-transport", "digital-xray", "laboratory", "channeling", "insurance", "cashless", "ratnapura"]
  );
  assert.equal(new Set(heroSlides.map((s) => s.banner)).size, 9);
  for (const s of heroSlides) {
    assert.ok(existsSync(join(REPO, "public", s.banner)), `${s.id}: ${s.banner} is not in public/`);
    assert.match(s.banner, /^\/images\/home\/banners\/banner-[a-z-]+-\d{4}-\d{2}\.webp$/, `${s.id}: banner name`);
    assert.ok(s.label.length > 2, `${s.id} has no label`);
  }
  assert.equal(HERO_SLIDE_INTERVAL_MS, 3000);
});

// The banner's words exist only in the picture, so the alt text has to carry
// them: at least a sentence, and never a dash as punctuation.
test("every banner's alt text repeats what the banner says", () => {
  for (const s of heroSlides) {
    assert.ok(s.alt.length > 60, `${s.id}: alt text is too short to carry the banner's words`);
    assert.ok(!/[–—]| - /.test(s.alt), `${s.id}: alt text uses a dash`);
  }
});

// The one off-site link is Blue Sapphire Hospital's own site, on the owner's
// request (2026-11-20).
test("every slide links to a page on this site (or Blue Sapphire's own), and every fragment names a real section", () => {
  assert.equal(BLUE_SAPPHIRE_SITE_URL, RATNAPURA_SITE_URL);
  const routes = new Set([...staticRoutes(join(REPO, "src", "app", "[locale]")), "/", ...serviceSlugs.map((slug) => `/services/${slug}`)]);
  // Route → the feature folder whose components render that page's sections.
  const featureOf: Record<string, string> = {
    "/facilities": "facilities",
    "/e-channeling": "e-channeling",
    "/school-wellness": "school-wellness",
    "/locations": "locations",
  };
  for (const s of heroSlides) {
    if (s.href === BLUE_SAPPHIRE_SITE_URL) continue;
    const [path, fragment] = s.href.split("#");
    assert.ok(routes.has(path), `${s.id}: ${s.href} is not a route`);
    if (fragment) {
      const feature = featureOf[path];
      assert.ok(feature, `${s.id}: add ${path} to featureOf to check #${fragment}`);
      assert.ok(sectionExists(feature, fragment), `${s.id}: no section id="${fragment}" under features/${feature}`);
    }
  }
});
