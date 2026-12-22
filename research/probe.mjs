const routes = [
  '/robots.txt',
  '/',
  '/about',
  '/projects',
  '/projects?9f173d2d_page=2',
  '/blogs',
  '/contact',
  '/project/neuro-vision',
  '/blogs/how-strategy-shapes-stronger-and-more-memorable-brand-identities',
];
const base = 'https://nooir.webflow.io';
const allLinks = new Set();
const results = [];
for (const path of routes) {
  try {
    const res = await fetch(base + path, { headers: { 'User-Agent': 'Mozilla/5.0 research-check' } });
    const text = await res.text();
    const titleMatch = text.match(/<title[^>]*>([^<]*)<\/title>/i);
    const links = [];
    if (path !== '/robots.txt') {
      for (const m of text.matchAll(/href="([^"]+)"/gi)) {
        const href = m[1];
        if (href.startsWith('/') && !href.startsWith('//') && !href.startsWith('/_')) {
          const clean = href.split('#')[0];
          if (clean) { allLinks.add(clean); links.push(clean); }
        }
      }
    }
    const h1 = [...text.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').trim()).filter(Boolean);
    const h2Count = (text.match(/<h2[\s>]/gi) || []).length;
    const h3Count = (text.match(/<h3[\s>]/gi) || []).length;
    const hasForm = /<form[\s>]/i.test(text);
    const hasVideo = /<video[\s>]/i.test(text);
    const scriptSrcs = [...text.matchAll(/src="(https?:\/\/[^"]+\.js[^"]*)"/gi)].map(m => {
      try { return new URL(m[1]).hostname; } catch { return ''; }
    }).filter(Boolean);
    results.push({
      path,
      status: res.status,
      contentType: res.headers.get('content-type'),
      bytes: text.length,
      title: titleMatch ? titleMatch[1].trim() : null,
      h1Count: h1.length,
      h2Count,
      h3Count,
      hasForm,
      hasVideo,
      scriptHosts: [...new Set(scriptSrcs)],
      sampleText: path === '/robots.txt' ? text.trim() : undefined,
      uniqueInternalLinks: [...new Set(links)].slice(0, 60),
    });
  } catch (err) {
    results.push({ path, error: String(err) });
  }
}
const fs = await import('node:fs');
fs.writeFileSync('research/manifests/reference-probe.json', JSON.stringify({
  probedAt: new Date().toISOString(),
  baseUrl: base,
  discoveredInternalPaths: [...allLinks].sort(),
  pages: results,
}, null, 2));
console.log('Discovered paths:', [...allLinks].sort().join('\n'));
console.log('---');
for (const r of results) {
  console.log(r.status, r.path, 'title:', r.title, 'h1/h2/h3:', r.h1Count + '/' + r.h2Count + '/' + r.h3Count, 'form:', r.hasForm, 'video:', r.hasVideo, 'hosts:', (r.scriptHosts || []).join(','));
}
