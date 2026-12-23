// Checks data.js for mistakes. Run from the site's folder: node tools/check.js
const fs = require("fs");
const assert = require("assert");
const SITE = new Function(fs.readFileSync("data.js", "utf8") + "; return SITE")();

const seen = new Set();
for (const p of SITE.projects) {
  assert.match(p.slug || "", /^[a-z0-9-]+$/, `"${p.title}": slug needs lowercase letters, numbers and dashes only`);
  assert(!["projects", "experience", "about"].includes(p.slug), `"${p.slug}" is the address of a tab; pick another slug`);
  assert(!seen.has(p.slug), `two projects use the slug "${p.slug}"`);
  seen.add(p.slug);
  assert(p.title && p.hook && p.skills?.length, `"${p.slug}" needs a title, a hook and at least one skill`);
  assert(!p.media || p.media.length, `"${p.slug}": delete the empty media list`);
  for (const m of p.media || []) {
    assert(m.image && m.alt, `"${p.slug}": every media item needs image and alt`);
    for (const f of [m.image, m.video, m.model]) assert(!f || fs.existsSync(f), `"${p.slug}": can't find ${f}`);
  }
}
console.log(`data.js looks good: ${SITE.projects.length} projects`);
