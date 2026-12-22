const base = 'https://nooir.webflow.io';
const extra = ['/style-guide', '/licenses', '/changelog', '/instructions', '/401', '/404'];
const out = [];
for (const p of extra) {
  const r = await fetch(base + p, { headers: { 'User-Agent': 'Mozilla/5.0 research-check' } });
  out.push({ path: p, status: r.status });
}
const home = await (await fetch(base + '/')).text();
const jsdelivr = [...home.matchAll(/cdn\.jsdelivr\.net\/[^"'\s]+/gi)].map(m => m[0]);
const projectRes = await (await fetch(base + '/project/neuro-vision')).text();
const projectHeadings = [...projectRes.matchAll(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/gi)].map(m => m[1].replace(/<[^>]+>/g,'').trim());
const robots = await (await fetch(base + '/robots.txt')).text();
const fs = await import('node:fs');
fs.writeFileSync('research/manifests/reference-extra.json', JSON.stringify({
  utilityPages: out,
  jsdelivrScripts: [...new Set(jsdelivr)],
  projectDetailHeadingCount: projectHeadings.length,
  projectDetailStructureTypes: projectHeadings.map(h => h.length > 0 ? 'heading' : 'empty'),
  robotsTxt: robots.trim(),
}, null, 2));
console.log('Utility pages:', JSON.stringify(out));
console.log('JSDelivr libs:', [...new Set(jsdelivr)].join('\n'));
console.log('Project headings count:', projectHeadings.length);
console.log('robots.txt:', robots.trim());
