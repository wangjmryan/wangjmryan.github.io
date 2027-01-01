// Checks data.js for mistakes. Run from the site's folder: node tools/check.js
const fs = require("fs");
const assert = require("assert");
const SITE = new Function(fs.readFileSync("data.js", "utf8") + "; return SITE")();

const seen = new Set();
for (const p of [...SITE.projects, ...SITE.experience.filter((e) => e.slug), ...SITE.poems]) {
  assert.match(p.slug || "", /^[a-z0-9-]+$/, `"${p.title}": slug needs lowercase letters, numbers and dashes only`);
  assert(!["projects", "experience", "about"].includes(p.slug), `"${p.slug}" is the address of a tab; pick another slug`);
  assert(!seen.has(p.slug), `two entries use the slug "${p.slug}"`);
  seen.add(p.slug);
  if (p.poem) continue;
  if (SITE.projects.includes(p)) assert(p.title && p.hook && p.skills?.length, `"${p.slug}" needs a title, a hook and at least one skill`);
  assert(!p.media || p.media.length, `"${p.slug}": delete the empty media list`);
  for (const f of [p.card?.image, p.card?.video]) assert(!f || fs.existsSync(f), `"${p.slug}": can't find ${f}`);
  for (const m of p.media || []) {
    assert(m.image && m.alt, `"${p.slug}": every media item needs image and alt`);
    for (const f of [m.image, m.video, m.model]) assert(!f || fs.existsSync(f), `"${p.slug}": can't find ${f}`);
  }
}
for (const m of SITE.aboutMe.filter((t) => t.image)) assert(m.alt && fs.existsSync(m.image), `about me: ${m.image} needs alt, and must be in assets`);
for (const e of SITE.experience) assert(!e.logo || fs.existsSync(e.logo), `"${e.title}": can't find ${e.logo}`);
console.log(`data.js looks good: ${SITE.projects.length} projects`);
