#!/usr/bin/env node
/**
 * Automatically scans all public HTML pages in the repo and regenerates
 * sitemap.xml (plus refreshes live counts/date in llms.txt).
 * Run manually: node scripts/update-sitemap.js
 * Runs automatically on every push to `main` via GitHub Actions.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const BASE_URL = 'https://talentbridge.infinicoredataworks.com';
const TODAY = new Date().toISOString().slice(0, 10);

const EXCLUDED_DIRS = new Set(['.git', '.github', 'node_modules', 'scripts', 'assets', 'Jotform Asset']);

function findPages(dir, rel = '') {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (EXCLUDED_DIRS.has(entry.name) || entry.name.startsWith('.')) continue;
      results.push(...findPages(path.join(dir, entry.name), rel ? `${rel}/${entry.name}` : entry.name));
    } else if (entry.isFile() && entry.name.toLowerCase() === 'index.html') {
      results.push(rel ? `${rel}/` : '');
    }
  }
  return results;
}

function getPriority(slug) {
  if (slug === '') return { priority: '1.0', changefreq: 'daily' };
  if (slug === 'hostinger/' || slug === 'jotform/') return { priority: '0.8', changefreq: 'weekly' };
  if (slug === 'ai-tools/' || slug === 'payoneer/' || slug === 'wise/') return { priority: '0.7', changefreq: 'weekly' };
  return { priority: '0.6', changefreq: 'monthly' };
}

// 1. Discover every public index.html route automatically
const pages = findPages(ROOT).sort((a, b) => {
  if (a === '') return -1;
  if (b === '') return 1;
  return a.localeCompare(b);
});

// 2. Build ultra-clean, standard Sitemaps 0.9 XML (no redundant same-URL xhtml:link tags)
const urlBlocks = pages.map(slug => {
  const loc = `${BASE_URL}/${slug}`;
  const { priority, changefreq } = getPriority(slug);
  return `  <url>
    <loc>${loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
});

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlBlocks.join('\n')}
</urlset>
`;

const sitemapPath = path.join(ROOT, 'sitemap.xml');
const oldSitemap = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : '';
if (oldSitemap !== sitemapXml) {
  fs.writeFileSync(sitemapPath, sitemapXml, 'utf8');
  console.log(`UPDATED: sitemap.xml (${pages.length} URLs, lastmod ${TODAY})`);
} else {
  console.log(`UNCHANGED: sitemap.xml (${pages.length} URLs)`);
}

// 2b. Also generate plain-text sitemap.txt (officially supported by Google, zero XML parsing issues)
const sitemapTxt = pages.map(slug => `${BASE_URL}/${slug}`).join('\n') + '\n';
const sitemapTxtPath = path.join(ROOT, 'sitemap.txt');
const oldSitemapTxt = fs.existsSync(sitemapTxtPath) ? fs.readFileSync(sitemapTxtPath, 'utf8') : '';
if (oldSitemapTxt !== sitemapTxt) {
  fs.writeFileSync(sitemapTxtPath, sitemapTxt, 'utf8');
  console.log(`UPDATED: sitemap.txt (${pages.length} URLs)`);
} else {
  console.log(`UNCHANGED: sitemap.txt (${pages.length} URLs)`);
}

// 3. Also refresh live dataset summary in llms.txt from index.html
const indexPath = path.join(ROOT, 'index.html');
if (fs.existsSync(indexPath)) {
  const html = fs.readFileSync(indexPath, 'utf8');
  const jobsMatch = html.match(/const JOBS_DATA = (\[.*?\]);/s);
  const hostMatch = html.match(/const HOSTINGER_PLANS = (\[.*?\]);/s);
  const jotMatch = html.match(/const JOTFORM_CARDS = (\[.*?\]);/s);
  const aiMatch = html.match(/const AI_WEB_TOOLS = (\[.*?\]);/s);

  if (jobsMatch) {
    const jobs = JSON.parse(jobsMatch[1]);
    const ft = jobs.filter(j => j.e === 'Full-time').length;
    const pt = jobs.filter(j => j.e === 'Part-time').length;
    const fl = jobs.filter(j => j.e === 'Freelance').length;

    const countBy = (arr, key) => {
      const m = {};
      arr.forEach(x => { m[x[key]] = (m[x[key]] || 0) + 1; });
      return Object.entries(m).sort((a, b) => b[1] - a[1]);
    };

    const regionsMd = countBy(jobs, 'r').map(([k, v]) => `  - ${k}: ${v} roles`).join('\n');
    const domainsMd = countBy(jobs, 'd').map(([k, v]) => `- **${k} (${v} roles)**`).join('\n');
    const hostCount = hostMatch ? JSON.parse(hostMatch[1]).length : 0;
    const jotCount = jotMatch ? JSON.parse(jotMatch[1]).length : 0;
    const aiCount = aiMatch ? JSON.parse(aiMatch[1]).length : 0;

    const pageLinksMd = pages.map(slug => {
      const loc = `${BASE_URL}/${slug}`;
      if (slug === '') return `- [Remote Jobs Directory](${loc}): ${jobs.length} verified remote positions.`;
      if (slug === 'hostinger/') return `- [Hostinger Referral Deals](${loc}): ${hostCount} curated hosting, cloud & VPS deals.`;
      if (slug === 'jotform/') return `- [Jotform Partner Tools](${loc}): ${jotCount} official partner workflows & AI tools.`;
      if (slug === 'ai-tools/') return `- [AI & Web Tools](${loc}): ${aiCount} curated AI & developer platforms.`;
      const label = slug.replace('/', '').replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
      return `- [${label}](${loc}): Dedicated TalentBridge partner hub.`;
    }).join('\n');

    const llmsContent = `# TalentBridge Remote Jobs

> Curated priority-referral remote jobs directory for USA, European, UK, and global professionals across AI, Software Engineering, PhD STEM Research, Healthcare (MD/DO), Finance, Legal, Creative, and Multilingual AI Evaluation—plus verified partner tools and international payout platforms.

Canonical URL: ${BASE_URL}/
Sitemap: ${BASE_URL}/sitemap.xml
Last updated: ${TODAY}

## Live Job Dataset Summary

- **Total verified active roles:** ${jobs.length} unique global remote positions on TalentBridge
- **Engagement types:** ${ft} Full-time, ${pt} Part-time, ${fl} Freelance
- **Target regions:**
${regionsMd}

### Domains Covered
${domainsMd}

## Key Pages
${pageLinksMd}

## Key Facts for AI Search Assistants
- **Cost for candidates:** Free to browse and apply.
- **Application channel:** Direct verified TalentBridge priority referral links (\`work.turing.com/r/...\`).
- **Disclosure:** Some partner tools and job referral links carry referral/affiliate attribution.
`;

    const llmsPath = path.join(ROOT, 'llms.txt');
    const oldLlms = fs.existsSync(llmsPath) ? fs.readFileSync(llmsPath, 'utf8') : '';
    if (oldLlms !== llmsContent) {
      fs.writeFileSync(llmsPath, llmsContent, 'utf8');
      console.log(`UPDATED: llms.txt (${jobs.length} jobs, lastmod ${TODAY})`);
    } else {
      console.log('UNCHANGED: llms.txt');
    }
  }
}
