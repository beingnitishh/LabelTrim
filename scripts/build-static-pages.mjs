import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { guideLinks, pages } from "./static-page-content.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const publicDir = path.join(root, "public");
const siteUrl = "https://labeltrim.vercel.app";

const primaryLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "How to use", href: "/how-to-use" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms" },
];

const footerColumns = [
  {
    title: "Tool",
    links: [
      { label: "Label cropper", href: "/" },
      { label: "How to use", href: "/how-to-use" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  { title: "Legal", links: legalLinks },
  { title: "Guides", links: guideLinks },
];

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function linkList(links, className = "") {
  return links
    .map(
      (link) =>
        `<a${className ? ` class="${className}"` : ""} href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a>`
    )
    .join("");
}

function navMenu(label, links) {
  return `
        <details class="nav-menu">
          <summary>${escapeHtml(label)} <span aria-hidden="true">▾</span></summary>
          <div class="nav-dropdown">${linkList(links)}</div>
        </details>`;
}

function renderHeader() {
  return `
  <header class="site-header">
    <div class="site-header-inner">
      <a class="site-brand" href="/" aria-label="LabelTrim home">
        <svg class="brand-mark" viewBox="0 0 40 40" aria-hidden="true">
          <rect width="40" height="40" rx="10" fill="#2874f0"></rect>
          <g fill="#fff">
            <rect x="9" y="17" width="1.8" height="9" rx=".6"></rect>
            <rect x="12" y="15" width="1.2" height="10" rx=".6"></rect>
            <rect x="15" y="16" width="2.4" height="9" rx=".6"></rect>
            <rect x="18.5" y="14.5" width="1.2" height="10.5" rx=".6"></rect>
            <rect x="21" y="16.5" width="1.8" height="9" rx=".6"></rect>
            <rect x="24" y="14.5" width="1.2" height="10" rx=".6"></rect>
            <rect x="27" y="15" width="2.4" height="9" rx=".6"></rect>
            <rect x="31" y="16.5" width="1.2" height="9" rx=".6"></rect>
          </g>
          <path d="M7 27.5v3M7 25.5c0 1.1.9 2 2 2h3M31 25.5c0 1.1-.9 2-2 2h-3M7 12.5v-3M7 14.5c0-1.1.9-2 2-2h3M31 12.5v-3M31 14.5c0-1.1-.9-2-2-2h-3" stroke="#fbbf24" stroke-width="1.6" stroke-linecap="round" fill="none"></path>
        </svg>
        <span>Label<span class="brand-trim">Trim</span></span>
      </a>
      <nav class="site-nav" aria-label="Main navigation">
        ${linkList(primaryLinks)}
        ${navMenu("Guides", guideLinks)}
        ${navMenu("Legal", legalLinks)}
      </nav>
    </div>
  </header>`;
}

function renderFooter() {
  return `
  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-top">
        <div class="footer-brand">
          <a href="/">Label<span class="brand-trim">Trim</span></a>
          <p>A browser-based workspace for turning Flipkart shipping-label PDFs into clean 4×6 label pages.</p>
        </div>
        <nav class="footer-nav" aria-label="Footer navigation">
          ${footerColumns
            .map(
              (column) => `
          <div class="footer-column">
            <h2>${escapeHtml(column.title)}</h2>
            <div class="footer-links">${linkList(column.links)}</div>
          </div>`
            )
            .join("")}
        </nav>
      </div>
      <div class="footer-bottom">
        <p class="footer-disclaimer"><strong>LabelTrim is not affiliated with Flipkart.</strong> Flipkart is a trademark of Flipkart Internet Pvt. Ltd. LabelTrim is an independent tool.</p>
        <p class="footer-note">PDFs are processed in your browser. See the <a href="/privacy-policy">Privacy Policy</a> for advertising, analytics, and file-handling details.</p>
      </div>
    </div>
  </footer>`;
}

function renderPage(page) {
  const canonical = `${siteUrl}${page.path}`;
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="robots" content="index,follow" />
    <link rel="canonical" href="${escapeHtml(canonical)}" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${escapeHtml(canonical)}" />
    <meta name="twitter:card" content="summary" />
    <meta name="theme-color" content="#020617" />
    <link rel="stylesheet" href="/site.css" />
    <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-5T2T3T4B"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
    </script>
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2338954360536803"
      crossorigin="anonymous"></script>
  </head>
  <body>
    <a class="skip-link" href="#main">Skip to content</a>
    ${renderHeader()}
    <main id="main" class="site-main">
      <article class="site-article">
        <a class="back-link" href="/">← Back to LabelTrim</a>
        <header class="article-header">
          <p class="eyebrow">${escapeHtml(page.eyebrow)}</p>
          <h1>${escapeHtml(page.heading)}</h1>
          <p class="lede">${escapeHtml(page.intro)}</p>
        </header>
        ${page.body}
      </article>
    </main>
    ${renderFooter()}
  </body>
</html>
`;
}

for (const page of pages) {
  const segments = page.path.split("/").filter(Boolean);
  const outputPath = path.join(publicDir, ...segments, "index.html");
  await mkdir(path.dirname(outputPath), { recursive: true });
  const html = renderPage(page)
    .split("\n")
    .map((line) => line.replace(/[ \t]+$/g, ""))
    .join("\n");
  await writeFile(outputPath, html, "utf8");
}

console.log(`Generated ${pages.length} static HTML pages in public/`);
