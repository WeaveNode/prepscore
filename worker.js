const INDEX_HTML = `<!DOCTYPE html>
<!-- Paste the full index.html code here -->
`;

const ROBOTS_TXT = `User-agent: *
Allow: /

Sitemap: https://prepscore.sdragonball936.workers.dev/sitemap.xml
`;

const SITEMAP_XML = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://prepscore.sdragonball936.workers.dev/</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;

export default {
  async fetch(request) {
    const path = new URL(request.url).pathname;

    if (path === '/robots.txt') {
      return new Response(ROBOTS_TXT, {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }

    if (path === '/sitemap.xml') {
      return new Response(SITEMAP_XML, {
        headers: { 'Content-Type': 'application/xml; charset=utf-8' }
      });
    }

    return new Response(INDEX_HTML, {
      headers: { 'Content-Type': 'text/html; charset=utf-8' }
    });
  }
};