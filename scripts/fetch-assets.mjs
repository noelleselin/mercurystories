// One-time copy of all images and downloadable files from the old Squarespace site and the MIT
// web locker into this repository, as listed in scripts/asset-sources.json.
//   npm run fetch-assets
// Files that already exist are skipped, so it is safe to run again (and it is a no-op in the
// GitHub build once everything is committed).
import { readFile, writeFile, mkdir, access } from "node:fs/promises";
import { dirname, join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const sources = JSON.parse(await readFile(join(ROOT, "scripts/asset-sources.json"), "utf8"));
const GITHUB_LIMIT = 100 * 1024 * 1024; // GitHub rejects single files of 100 MB or more

const jobs = [
  ...Object.entries(sources.images).map(([path, url]) => ({ path, url: url + "?format=1500w" })),
  ...Object.entries(sources.files).map(([path, url]) => ({ path, url: url.replace(/^http:/, "https:") })),
];

let ok = 0, skipped = 0;
const failed = [], tooBig = [];
for (const { path, url } of jobs) {
  const dest = join(ROOT, "src", path);
  try { await access(dest); skipped++; continue; } catch {}
  try {
    const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (site migration)" } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    await mkdir(dirname(dest), { recursive: true });
    await writeFile(dest, buf);
    const mb = (buf.length / 1048576).toFixed(1);
    console.log(`✓ ${path} (${mb} MB)`);
    if (buf.length >= GITHUB_LIMIT) tooBig.push(`${path} (${mb} MB)`);
    ok++;
  } catch (e) {
    console.log(`✗ ${path} — ${e.message}\n    from ${url}`);
    failed.push(path);
  }
}
console.log(`\n${ok} downloaded, ${skipped} already present, ${failed.length} failed.`);
if (tooBig.length) {
  console.log("\n⚠ These files are too large for GitHub (100 MB limit). See README → 'Large files':");
  tooBig.forEach((f) => console.log("   " + f));
}
if (failed.length && !process.env.CI) process.exitCode = 1;
