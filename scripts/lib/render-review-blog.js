const fs = require('fs');
const path = require('path');

function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderReviewBlog(cfg) {
  const baseUrl = 'https://talentbridge.infinicoredataworks.com';
  const fullUrl = `${baseUrl}${cfg.routePath}`;
  const assetPrefix = cfg.assetPrefix || '../../../assets';
  const brandColor = cfg.brandColor || '#047857';
  const brandDark = cfg.brandDark || '#064E3B';
  const brandSoft = cfg.brandSoft || '#ECFDF5';
  const bannerFullUrl = `${baseUrl}/assets/${cfg.bannerFile}`;
  const logoSrc = `${assetPrefix}/${cfg.logoRelPath}`;
  const bannerSrc = `${assetPrefix}/${cfg.bannerFile}`;
  const portraitSrc = `${assetPrefix}/jamrul-portrait.webp`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${fullUrl}#article`,
        headline: cfg.h1,
        description: cfg.metaDescription,
        url: fullUrl,
        mainEntityOfPage: fullUrl,
        image: {
          '@type': 'ImageObject',
          url: bannerFullUrl,
          contentUrl: bannerFullUrl,
          width: 1200,
          height: 675,
          caption: cfg.bannerCaption,
          creditText: 'TalentBridge Global Remote Jobs',
          copyrightNotice: '© 2026–2027 TalentBridge Global Remote Jobs — InfiniCore DataWorks',
          license: `${baseUrl}/terms/`,
          acquireLicensePage: `${baseUrl}/contact/`,
          creator: { '@type': 'Organization', name: 'TalentBridge Global Remote Jobs' }
        },
        datePublished: '2026-12-30',
        dateModified: '2026-12-30',
        inLanguage: 'en-US',
        keywords: cfg.keywords.join(', '),
        author: {
          '@type': 'Person',
          name: 'Md Jamrul M.',
          jobTitle: 'Senior AI Enabler, WordPress & Automation Developer',
          url: `${baseUrl}/about/`
        },
        publisher: {
          '@type': 'Organization',
          name: 'TalentBridge Global Remote Jobs',
          url: `${baseUrl}/`,
          logo: { '@type': 'ImageObject', url: `${baseUrl}/assets/logo-512.png` }
        }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: cfg.parentLabel, item: `${baseUrl}${cfg.parentPath}` },
          { '@type': 'ListItem', position: 3, name: cfg.shortTitle, item: fullUrl }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: cfg.faqs.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      }
    ]
  };

  const tocItems = [
    { id: 'verdict', label: '60-Second Executive Verdict' },
    { id: 'overview', label: cfg.overviewHeading },
    { id: 'features', label: 'Core Features & Real-World Benefits' },
    { id: 'specs-table', label: cfg.tableHeading },
    { id: 'pros-cons', label: 'Honest Pros & Cons (Tested)' },
    { id: 'playbook', label: cfg.stepsHeading },
    { id: 'faq', label: `Frequently Asked Questions (${cfg.faqs.length})` }
  ];

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="referrer" content="strict-origin-when-cross-origin" />
  <meta http-equiv="X-Content-Type-Options" content="nosniff" />
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(cfg.metaTitle)}</title>
  <meta name="google-site-verification" content="njyt3ZP53HRc2YhFCf8YArb9o4iZvex5yyMEdViGGWY" />
  <meta name="description" content="${esc(cfg.metaDescription)}" />
  <meta name="keywords" content="${esc(cfg.keywords.join(', '))}" />
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
  <meta name="author" content="Md Jamrul M. — TalentBridge Global Remote Jobs" />
  <meta name="theme-color" content="#064E3B" />
  <link rel="icon" type="image/png" sizes="32x32" href="${baseUrl}/assets/favicon-32.png" />
  <link rel="icon" type="image/png" sizes="192x192" href="${baseUrl}/assets/favicon-192.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="${baseUrl}/assets/apple-touch-icon.png" />
  <link rel="manifest" href="${baseUrl}/site.webmanifest" />
  <link rel="canonical" href="${fullUrl}" />
  <link rel="alternate" hreflang="en-US" href="${fullUrl}" />
  <link rel="alternate" hreflang="en-GB" href="${fullUrl}" />
  <link rel="alternate" hreflang="x-default" href="${fullUrl}" />

  <meta property="og:type" content="article" />
  <meta property="og:url" content="${fullUrl}" />
  <meta property="og:site_name" content="TalentBridge Global Remote Jobs" />
  <meta property="og:title" content="${esc(cfg.h1)}" />
  <meta property="og:description" content="${esc(cfg.metaDescription)}" />
  <meta property="og:image" content="${bannerFullUrl}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="675" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(cfg.metaTitle)}" />
  <meta name="twitter:description" content="${esc(cfg.metaDescription)}" />
  <meta name="twitter:image" content="${bannerFullUrl}" />

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=optional" rel="stylesheet" />
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  <style>
    :root { --bg: #EBF7F1; --surface: #FFFFFF; --ink: #0B2219; --secondary: #243E35; --muted: #476358; --green: #047857; --dark: #064E3B; --border: #D2E8DD; --brand: ${brandColor}; --brand-dark: ${brandDark}; --brand-soft: ${brandSoft}; }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body { margin: 0; font-family: 'Inter', system-ui, sans-serif; background: var(--bg); color: var(--ink); line-height: 1.72; }
    .topbar { background: linear-gradient(90deg, #064E3B, #065F46); color: #fff; position: sticky; top: 0; z-index: 50; box-shadow: 0 2px 12px rgba(6,78,59,.18); }
    .topbar-inner { max-width: 1120px; margin: 0 auto; padding: 11px 20px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }
    .brand { display: inline-flex; align-items: center; gap: 9px; color: #fff; text-decoration: none; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 800; font-size: 16px; }
    .brand img { background: #fff; border-radius: 7px; padding: 2px; }
    .topbar nav { display: flex; flex-wrap: wrap; gap: 6px; }
    .nav-link { color: #D1FAE5; text-decoration: none; font-size: 13px; font-weight: 600; padding: 6px 11px; border-radius: 8px; }
    .nav-link:hover, .nav-link.active { background: #fff; color: var(--dark); }

    .wrap { max-width: 1040px; margin: 0 auto; padding: 26px 20px 56px; }
    .crumb { font-size: 12.5px; color: var(--muted); margin-bottom: 14px; }
    .crumb a { color: var(--green); text-decoration: none; font-weight: 600; }
    .article-card { background: var(--surface); border: 1px solid var(--border); border-top: 5px solid var(--brand); border-radius: 20px; padding: 36px 40px; box-shadow: 0 8px 28px rgba(6,78,59,.06); }
    @media (max-width: 720px) { .article-card { padding: 22px 18px; } }

    .brand-hero-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-bottom: 14px; }
    .brand-hero-bar img { width: 44px; height: 44px; border-radius: 12px; box-shadow: 0 3px 10px rgba(0,0,0,.14); object-fit: contain; background: #fff; padding: 3px; }
    .meta-pill { display: inline-flex; align-items: center; gap: 8px; padding: 5px 13px; border-radius: 999px; background: var(--brand-soft); border: 1px solid var(--brand); color: var(--brand-dark); font-size: 12px; font-weight: 700; }
    .meta-pill.green { background: #ECFDF5; border-color: #A7F3D0; color: #065F46; }

    h1 { margin: 0 0 14px; font-family: 'Plus Jakarta Sans', sans-serif; font-size: clamp(26px, 3.5vw, 38px); line-height: 1.16; color: var(--dark); letter-spacing: -0.025em; }
    .subtitle { margin: 0 0 22px; font-size: 16.5px; color: var(--muted); max-width: 74ch; }
    .author-strip { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; padding: 14px 18px; border-radius: 14px; background: #F8FCFA; border: 1px solid var(--border); margin-bottom: 24px; }
    .author-strip img { width: 50px; height: 50px; border-radius: 50%; object-fit: cover; border: 2px solid #047857; }
    .author-strip strong { display: block; font-size: 14.5px; color: var(--dark); }
    .author-strip span { font-size: 12.8px; color: var(--muted); }

    /* Collapsible Top-Header Table of Contents */
    .toc-box { display: block; background: #FFFFFF; border: 1.5px solid #B7DFCF; border-left: 5px solid #064E3B; border-radius: 14px; margin: 0 0 28px; box-shadow: 0 4px 14px rgba(6,78,59,.06); overflow: hidden; }
    .toc-summary { list-style: none; cursor: pointer; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 15px 20px; background: #EAF7F1; border-bottom: 1px solid #CBE5D9; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 15.5px; font-weight: 800; color: #064E3B; user-select: none; }
    .toc-summary::-webkit-details-marker { display: none; }
    .toc-box:not([open]) .toc-summary { border-bottom: none; }
    .toc-toggle-pill { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 700; color: #065F46; background: #FFFFFF; border: 1px solid #A7F3D0; padding: 4px 11px; border-radius: 999px; }
    .toc-chevron { display: inline-block; transition: transform .2s ease; font-size: 11px; }
    .toc-box[open] .toc-chevron { transform: rotate(180deg); }
    .toc-list { list-style: none; margin: 0; padding: 12px 16px 14px; display: flex; flex-direction: column; gap: 4px; }
    .toc-list li { margin: 0; }
    .toc-list a { display: flex; align-items: center; gap: 10px; font-size: 14px; font-weight: 600; color: #065F46; text-decoration: none; padding: 7px 10px; border-radius: 8px; }
    .toc-list a:hover { background: #ECFDF5; color: #064E3B; }
    .toc-num { display: inline-flex; align-items: center; justify-content: center; min-width: 26px; height: 24px; border-radius: 6px; background: #DFF2EA; color: #064E3B; font-size: 11.5px; font-weight: 800; flex-shrink: 0; }

    .verdict-box { background: linear-gradient(135deg, #0F172A 0%, var(--brand-dark) 58%, #064E3B 100%); color: #fff; border-radius: 16px; padding: 24px 26px; margin: 22px 0 30px; }
    .verdict-box .v-label { display: inline-block; font-size: 11px; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; background: rgba(255,255,255,.16); color: #FDE68A; padding: 4px 10px; border-radius: 999px; margin-bottom: 10px; }
    .verdict-box h2 { margin: 0 0 10px; color: #fff; font-size: 21px; }
    .verdict-box p { margin: 0 0 14px; color: #F1F5F9; font-size: 15px; }
    .verdict-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; margin-top: 14px; }
    .verdict-stat { background: rgba(255,255,255,.12); border: 1px solid rgba(255,255,255,.22); border-radius: 12px; padding: 12px 14px; }
    .verdict-stat strong { display: block; color: #FDE68A; font-size: 14.5px; margin-bottom: 3px; }
    .verdict-stat span { color: #F1F5F9; font-size: 12.8px; line-height: 1.45; display: block; }

    h2 { margin: 34px 0 12px; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 24px; color: var(--dark); line-height: 1.26; }
    h3 { margin: 20px 0 8px; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 18px; color: #065F46; }
    p { margin: 0 0 14px; color: var(--secondary); font-size: 15.5px; }
    ul, ol { margin: 0 0 16px; padding-left: 22px; color: var(--secondary); font-size: 15px; }
    li { margin-bottom: 8px; }

    .editorial-section { margin: 30px 0; padding: 28px 30px; border-radius: 18px; background: #F8FCFA; border: 1px solid var(--border); }
    .editorial-section .zz-badge { display: inline-block; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: .05em; padding: 4px 11px; border-radius: 999px; background: var(--brand-soft); color: var(--brand-dark); border: 1px solid var(--brand); margin-bottom: 10px; }
    .editorial-section h2 { margin: 0 0 12px; font-size: 23px; }
    .editorial-figure { margin: 20px 0 22px; text-align: center; }
    .editorial-figure img { width: 100%; height: auto; border-radius: 16px; display: block; box-shadow: 0 12px 30px rgba(15,23,42,.13); border: 1px solid rgba(15,23,42,.08); }
    .editorial-figure figcaption { margin-top: 10px; font-size: 13px; color: var(--muted); font-style: italic; }

    .feat-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 15px; margin: 16px 0 26px; }
    .feat-card { background: #FFFFFF; border: 1px solid var(--border); border-top: 3px solid var(--brand); border-radius: 14px; padding: 18px; }
    .feat-card h3 { margin: 0 0 7px; font-size: 16px; color: var(--dark); }
    .feat-card p { margin: 0; font-size: 14px; }

    .pros-cons { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 18px; margin: 20px 0 28px; }
    .pc-card { border-radius: 16px; padding: 22px; border: 1px solid var(--border); }
    .pc-card.pros { background: #F2FBF6; border-color: #A7F3D0; }
    .pc-card.cons { background: #FFF7F5; border-color: #FECACA; }
    .pc-card h3 { margin: 0 0 12px; font-size: 17.5px; }
    .pc-card.pros h3 { color: #065F46; }
    .pc-card.cons h3 { color: #991B1B; }
    .pc-card ul { margin: 0; padding-left: 19px; }
    .pc-card li { font-size: 14.5px; margin-bottom: 9px; }

    .callout { background: #FFFBEB; border: 1px solid #FDE68A; border-left: 4px solid #D97706; border-radius: 12px; padding: 16px 18px; margin: 20px 0 24px; }
    .callout strong { color: #92400E; }

    /* Excel-Style Branded Data Tables */
    .table-wrap { overflow-x: auto; margin: 18px 0 28px; border: 1.5px solid #B7DFCF; border-radius: 14px; box-shadow: 0 4px 14px rgba(6,78,59,.05); }
    table { width: 100%; border-collapse: collapse; font-size: 14px; background: #fff; }
    th, td { padding: 13px 15px; text-align: left; border-bottom: 1px solid #D6E4DD; vertical-align: top; }
    thead th { background: #DFF2EA; color: #064E3B; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 800; border-bottom: 2px solid #9FD3BE; }
    tbody td:first-child { background: #DFF2EA; color: #064E3B; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700; border-right: 1.5px solid #B7DFCF; }
    tbody tr:nth-child(odd) td:not(:first-child) { background: #FFFFFF; }
    tbody tr:nth-child(even) td:not(:first-child) { background: #F2F4F7; }
    tbody tr:hover td:not(:first-child) { background: #EAF7F1; }
    tr:last-child td { border-bottom: none; }

    .steps-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 14px; margin: 16px 0 26px; }
    .step-card { background: #F8FCFA; border: 1px solid var(--border); border-radius: 14px; padding: 16px; }
    .step-num { display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; border-radius: 50%; background: var(--brand); color: #fff; font-weight: 800; font-size: 13px; margin-bottom: 8px; }
    .step-card h4 { margin: 0 0 6px; font-size: 15px; color: var(--dark); font-family: 'Plus Jakarta Sans', sans-serif; }
    .step-card p { margin: 0; font-size: 13.2px; }

    .cta-banner { background: linear-gradient(135deg, #0F172A 0%, var(--brand-dark) 58%, var(--brand) 100%); color: #fff; border-radius: 16px; padding: 24px 26px; margin: 26px 0; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; }
    .cta-banner h3 { margin: 0 0 5px; color: #fff; font-size: 19px; }
    .cta-banner p { margin: 0; color: #F1F5F9; font-size: 14.2px; max-width: 56ch; }
    .btn-row { display: flex; flex-wrap: wrap; gap: 10px; }
    .btn-light { display: inline-flex; align-items: center; gap: 7px; padding: 11px 18px; border-radius: 10px; background: #fff; color: #0F172A; text-decoration: none; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 800; font-size: 14px; }
    .btn-outline { display: inline-flex; align-items: center; gap: 7px; padding: 10px 16px; border-radius: 10px; background: rgba(255,255,255,.12); color: #fff; border: 1.5px solid rgba(255,255,255,.45); text-decoration: none; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700; font-size: 13.5px; }

    .faq-box { margin-top: 32px; padding-top: 22px; border-top: 1px solid var(--border); }
    .faq { border: 1px solid var(--border); border-radius: 12px; padding: 14px 16px; margin-bottom: 10px; background: #F8FCFA; }
    .faq summary { cursor: pointer; font-weight: 700; color: var(--dark); font-size: 14.5px; }
    .faq p { margin: 8px 0 0; font-size: 14px; }

    .kw-box { margin-top: 26px; padding: 18px 20px; border-radius: 14px; background: #F8FCFA; border: 1px solid var(--border); }
    .kw-box strong { display: block; font-size: 13px; color: var(--dark); margin-bottom: 10px; text-transform: uppercase; letter-spacing: .04em; }
    .kw-list { display: flex; flex-wrap: wrap; gap: 7px; }
    .kw-pill { font-size: 12px; color: #065F46; background: #ECFDF5; border: 1px solid #A7F3D0; padding: 4px 10px; border-radius: 999px; font-weight: 600; }

    .related-heading { margin: 34px 0 14px; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 21px; color: var(--dark); }
    .related-links { display: grid; grid-template-columns: repeat(2, 1fr); gap: 18px; margin-top: 10px; }
    @media (max-width: 640px) { .related-links { grid-template-columns: 1fr; } }
    .related-card { display: flex; flex-direction: column; overflow: hidden; border-radius: 14px; background: #fff; border: 1px solid var(--border); text-decoration: none; box-shadow: 0 4px 12px rgba(6,78,59,.05); transition: transform .18s ease, box-shadow .18s ease; }
    .related-card:hover { transform: translateY(-3px); border-color: var(--brand); box-shadow: 0 10px 24px rgba(15,23,42,.12); }
    .related-thumb { width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; display: block; border-bottom: 1px solid var(--border); }
    .related-body { padding: 14px 15px 16px; display: flex; flex-direction: column; gap: 6px; flex: 1; }
    .related-tag { align-self: flex-start; font-size: 10.5px; font-weight: 800; text-transform: uppercase; color: #065F46; background: #ECFDF5; border: 1px solid #A7F3D0; padding: 2px 8px; border-radius: 999px; }
    .related-card strong { display: block; color: var(--dark); font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14.5px; line-height: 1.32; }
    .related-card span.related-desc { font-size: 12.8px; color: var(--muted); line-height: 1.48; flex: 1; }
    .related-cta { font-size: 12.5px; font-weight: 700; color: var(--brand-dark); margin-top: 4px; }

    .disclosure { margin-top: 26px; padding: 14px 16px; border-radius: 12px; background: #F8FAFC; border: 1px solid #E2E8F0; font-size: 12.8px; color: #475569; }
    footer { text-align: center; padding: 24px 20px; font-size: 12.5px; color: var(--muted); border-top: 1px solid var(--border); background: #fff; }
    footer a { color: var(--green); font-weight: 600; text-decoration: none; margin: 0 6px; }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <a href="${baseUrl}/" class="brand"><img src="${baseUrl}/assets/logo-64.webp" width="30" height="30" alt="TalentBridge Global Remote Jobs logo" /><span><span style="color:#F59E0B;">TalentBridge</span> <span style="color:#FFFFFF;">Global Remote Jobs</span></span></a>
      <nav aria-label="Primary navigation">
        <a href="${baseUrl}/" class="nav-link">Remote Jobs</a>
        <a href="${baseUrl}/blog/" class="nav-link active">Blog</a>
        <a href="${baseUrl}/hostinger/" class="nav-link">Hostinger</a>
        <a href="${baseUrl}/jotform/" class="nav-link">Jotform</a>
        <a href="${baseUrl}/ai-tools/" class="nav-link">AI &amp; Web Tools</a>
        <a href="${baseUrl}/payoneer/" class="nav-link">Payoneer</a>
        <a href="${baseUrl}/wise/" class="nav-link">Wise</a>
      </nav>
    </div>
  </header>

  <main class="wrap">
    <div class="crumb">
      <a href="${baseUrl}/">Home</a> &rsaquo; <a href="${baseUrl}${cfg.parentPath}">${esc(cfg.parentLabel)}</a> &rsaquo; <span>${esc(cfg.shortTitle)}</span>
    </div>

    <article class="article-card">
      <div class="brand-hero-bar">
        <img src="${logoSrc}" width="44" height="44" alt="${esc(cfg.logoAlt)}" />
        <span class="meta-pill">${esc(cfg.badgeText)}</span>
        <span class="meta-pill green">Hands-On 2026 Review &middot; Updated Dec 30, 2026</span>
      </div>

      <h1>${esc(cfg.h1)}</h1>
      <p class="subtitle">${esc(cfg.subtitle)}</p>

      <div class="author-strip">
        <img src="${portraitSrc}" width="50" height="50" alt="Md Jamrul M. — Senior AI Enabler and Remote Specialist" />
        <div>
          <strong>Reviewed by Md Jamrul M. &middot; Founder, InfiniCore DataWorks</strong>
          <span>Top Rated Upwork Specialist ($60K+ earned, 188 jobs, 100% JSS) &middot; Independent 2026 Testing</span>
        </div>
      </div>

      <details class="toc-box" open>
        <summary class="toc-summary">
          <span>Table of Contents</span>
          <span class="toc-toggle-pill">${tocItems.length} Sections <span class="toc-chevron">&#9660;</span></span>
        </summary>
        <ol class="toc-list">
          ${tocItems.map((t, i) => `<li><a href="#${t.id}"><span class="toc-num">${String(i + 1).padStart(2, '0')}</span> ${esc(t.label)}</a></li>`).join('\n          ')}
        </ol>
      </details>

      <section id="verdict" class="verdict-box" aria-label="60-second executive verdict">
        <span class="v-label">60-Second Executive Verdict (2026)</span>
        <h2>${esc(cfg.verdictHeading)}</h2>
        <p>${cfg.verdictHtml}</p>
        <div class="verdict-grid">
          ${cfg.verdictStats.map(s => `<div class="verdict-stat"><strong>${esc(s.label)}</strong><span>${esc(s.value)}</span></div>`).join('\n          ')}
        </div>
      </section>

      <div class="cta-banner">
        <div>
          <h3>${esc(cfg.ctaTitle)}</h3>
          <p>${esc(cfg.ctaDesc)}</p>
        </div>
        <div class="btn-row">
          <a href="${esc(cfg.ctaUrl)}" target="_blank" rel="noopener noreferrer sponsored" class="btn-light">${esc(cfg.ctaLabel)} &rarr;</a>
          <a href="${baseUrl}${cfg.parentPath}" class="btn-outline">Explore ${esc(cfg.parentLabel)}</a>
        </div>
      </div>

      <section id="overview" class="editorial-section">
        <span class="zz-badge">${esc(cfg.overviewBadge)}</span>
        <h2>${esc(cfg.overviewHeading)}</h2>
        <p>${cfg.overviewIntroHtml}</p>
        <figure class="editorial-figure">
          <img src="${bannerSrc}" width="1200" height="675" loading="eager" decoding="sync" fetchpriority="high" alt="${esc(cfg.bannerAlt)}" title="${esc(cfg.shortTitle)}" />
          <figcaption>${esc(cfg.bannerCaption)}</figcaption>
        </figure>
        <p style="margin-bottom:0;">${cfg.overviewDetailHtml}</p>
      </section>

      <h2 id="features">Core Features &amp; Real-World Benefits</h2>
      <p>${esc(cfg.featuresIntro)}</p>
      <div class="feat-grid">
        ${cfg.features.map(f => `<div class="feat-card"><h3>${esc(f.title)}</h3><p>${esc(f.desc)}</p></div>`).join('\n        ')}
      </div>

      <h2 id="specs-table">${esc(cfg.tableHeading)}</h2>
      <p>${esc(cfg.tableIntro)}</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>${cfg.tableHeaders.map(h => `<th>${esc(h)}</th>`).join('')}</tr>
          </thead>
          <tbody>
            ${cfg.tableRows.map(row => `<tr>${row.map(cell => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('\n            ')}
          </tbody>
        </table>
      </div>

      ${cfg.insiderTip ? `<div class="callout"><strong>Insider Tip:</strong> ${cfg.insiderTip}</div>` : ''}

      <h2 id="pros-cons">Honest Human Review: Pros &amp; Cons</h2>
      <div class="pros-cons">
        <div class="pc-card pros">
          <h3>&#10003; What Stands Out (Real Pros)</h3>
          <ul>${cfg.pros.map(p => `<li>${p}</li>`).join('')}</ul>
        </div>
        <div class="pc-card cons">
          <h3>&#10007; Honest Drawbacks (Real Cons)</h3>
          <ul>${cfg.cons.map(c => `<li>${c}</li>`).join('')}</ul>
        </div>
      </div>

      <h2 id="playbook">${esc(cfg.stepsHeading)}</h2>
      <div class="steps-grid">
        ${cfg.steps.map((st, idx) => `<div class="step-card"><span class="step-num">${idx + 1}</span><h4>${esc(st.title)}</h4><p>${esc(st.desc)}</p></div>`).join('\n        ')}
      </div>

      <div class="cta-banner">
        <div>
          <h3>${esc(cfg.bottomCtaTitle || cfg.ctaTitle)}</h3>
          <p>${esc(cfg.bottomCtaDesc || cfg.ctaDesc)}</p>
        </div>
        <div class="btn-row">
          <a href="${esc(cfg.ctaUrl)}" target="_blank" rel="noopener noreferrer sponsored" class="btn-light">${esc(cfg.ctaLabel)} &rarr;</a>
          <a href="${baseUrl}/" class="btn-outline">Browse 230 Remote Jobs</a>
        </div>
      </div>

      <section id="faq" class="faq-box" aria-label="Frequently Asked Questions">
        <h2>Frequently Asked Questions</h2>
        ${cfg.faqs.map((f, i) => `<details class="faq"${i < 2 ? ' open' : ''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n        ')}
      </section>

      <div class="kw-box">
        <strong>Related Topics &amp; Search Keywords</strong>
        <div class="kw-list">
          ${cfg.keywords.map(k => `<span class="kw-pill">${esc(k)}</span>`).join('\n          ')}
        </div>
      </div>

      <h2 class="related-heading">Recommended Reviews &amp; Guides on TalentBridge</h2>
      <div class="related-links">
        ${cfg.relatedCards.map(r => `<a href="${r.href}" class="related-card"><img src="${assetPrefix}/${r.thumb}" width="400" height="225" loading="lazy" decoding="async" class="related-thumb" alt="${esc(r.title)} thumbnail" /><div class="related-body"><span class="related-tag">${esc(r.tag)}</span><strong>${esc(r.title)}</strong><span class="related-desc">${esc(r.desc)}</span><span class="related-cta">Read Full Review &rarr;</span></div></a>`).join('\n        ')}
      </div>

      <div class="disclosure">
        <strong>Affiliate &amp; Editorial Disclosure:</strong> Some links on this page are verified partner referral links. Signing up or purchasing through them costs you $0 extra (and often unlocks extra referral discounts) while keeping TalentBridge Global Remote Jobs free for candidates worldwide.
      </div>
    </article>
  </main>

  <footer>
    <p><strong>TalentBridge Global Remote Jobs</strong> &middot; <a href="${baseUrl}/">230 Remote Jobs</a> <a href="${baseUrl}/blog/">Blog</a> <a href="${baseUrl}/about/">About</a> <a href="${baseUrl}/privacy-policy/">Privacy</a> <a href="${baseUrl}/disclaimer/">Disclaimer</a> <a href="${baseUrl}/contact/">Contact</a></p>
  </footer>
</body>
</html>`;

  const outDir = path.join('D:\\Turing Jobs', cfg.routePath.replace(/^\//, '').replace(/\//g, path.sep));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  return path.join(outDir, 'index.html');
}

module.exports = { renderReviewBlog };
