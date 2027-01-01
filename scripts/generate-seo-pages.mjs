import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = 'https://mrunalbhavsar.vercel.app';
const DIST_DIR = path.resolve('dist');
const template = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');

const ROUTES = [
  {
    route: '/projects',
    title: 'Projects | Mrunal Bhavsar',
    description:
      'Explore frontend development, UI design, and interactive 3D web projects built by Mrunal Bhavsar.',
    heading: 'Projects by Mrunal Bhavsar',
    body: 'Browse selected web design, AI study app, and interactive 3D development projects including Resume Website, Answer.ai, and 3D Website.',
    breadcrumbs: [
      { name: 'Home', item: `${SITE_URL}/` },
      { name: 'Projects', item: `${SITE_URL}/projects` },
    ],
  },
  {
    route: '/projects/resume-website',
    title: 'Resume Website — Case Study | Mrunal Bhavsar',
    description:
      'A modern and professional resume website by Mrunal Bhavsar showcasing skills, education, and experience.',
    heading: 'Resume Website — Case Study',
    body: 'A modern and professional resume website designed to showcase personal information, skills, education, and professional details. Live demo: https://resumzy.vercel.app',
    breadcrumbs: [
      { name: 'Home', item: `${SITE_URL}/` },
      { name: 'Projects', item: `${SITE_URL}/projects` },
      { name: 'Resume Website', item: `${SITE_URL}/projects/resume-website` },
    ],
  },
  {
    route: '/projects/answer-ai',
    title: 'Answer.ai – Study App — Case Study | Mrunal Bhavsar',
    description:
      'An AI-powered study application concept designed to help students learn and explore questions faster.',
    heading: 'Answer.ai – Study App — Case Study',
    body: 'An AI-powered study application designed to help students learn, explore questions, and make studying easier through a digital experience.',
    breadcrumbs: [
      { name: 'Home', item: `${SITE_URL}/` },
      { name: 'Projects', item: `${SITE_URL}/projects` },
      { name: 'Answer.ai – Study App', item: `${SITE_URL}/projects/answer-ai` },
    ],
  },
  {
    route: '/projects/3d-website',
    title: '3D Website — Case Study | Mrunal Bhavsar',
    description:
      'An interactive 3D web experience focused on creative visuals and smooth browser interactions by Mrunal Bhavsar.',
    heading: '3D Website — Case Study',
    body: 'An interactive 3D website focused on creative visuals, engaging interactions, and an immersive browsing experience. Live demo: https://chicken-dum-biryani-3d.vercel.app',
    breadcrumbs: [
      { name: 'Home', item: `${SITE_URL}/` },
      { name: 'Projects', item: `${SITE_URL}/projects` },
      { name: '3D Website', item: `${SITE_URL}/projects/3d-website` },
    ],
  },
  {
    route: '/projects/kanchipuram-saree-heritage',
    title: 'Kanchipuram Saree Heritage — Case Study | Mrunal Bhavsar',
    description:
      'An interactive heritage storytelling website celebrating Kanchipuram silk sarees with a 3D welcome doorway animation and circular collection gallery.',
    heading: 'Kanchipuram Saree Heritage — Case Study',
    body: 'An interactive heritage storytelling website celebrating Kanchipuram silk sarees, featuring a 3D welcome doorway animation, silk-making journey, circular collection gallery, and legacy showcase. Live demo: https://kanchipuram-saree-heritage.vercel.app',
    breadcrumbs: [
      { name: 'Home', item: `${SITE_URL}/` },
      { name: 'Projects', item: `${SITE_URL}/projects` },
      {
        name: 'Kanchipuram Saree Heritage',
        item: `${SITE_URL}/projects/kanchipuram-saree-heritage`,
      },
    ],
  },
  {
    route: '/lab',
    title: 'Lab | Mrunal Bhavsar',
    description:
      'Experimental prototypes, motion studies, and interactive frontend explorations by Mrunal Bhavsar.',
    heading: 'Lab — Experimental Explorations',
    body: 'Prototypes, creative coding studies, and interactive experiments by Mrunal Bhavsar.',
    breadcrumbs: [
      { name: 'Home', item: `${SITE_URL}/` },
      { name: 'Lab', item: `${SITE_URL}/lab` },
    ],
  },
  {
    route: '/journal',
    title: 'Journal | Mrunal Bhavsar',
    description:
      'Notes and writing on frontend development, UI design, and creative web craft by Mrunal Bhavsar.',
    heading: 'Journal',
    body: 'Notes and articles on frontend development, UI design, and building interactive web interfaces.',
    breadcrumbs: [
      { name: 'Home', item: `${SITE_URL}/` },
      { name: 'Journal', item: `${SITE_URL}/journal` },
    ],
  },
  {
    route: '/now',
    title: 'Now | Mrunal Bhavsar',
    description:
      'What Mrunal Bhavsar is currently building, learning, and exploring in frontend development and UI design.',
    heading: 'Now',
    body: 'Current focus, learning goals, and active projects from Mrunal Bhavsar.',
    breadcrumbs: [
      { name: 'Home', item: `${SITE_URL}/` },
      { name: 'Now', item: `${SITE_URL}/now` },
    ],
  },
  {
    route: '/uses',
    title: 'Uses | Mrunal Bhavsar',
    description:
      'Tools, frameworks, libraries, and workflow stack powering Mrunal Bhavsar’s portfolio and web projects.',
    heading: 'Uses',
    body: 'Frontend frameworks, animation libraries, build tools, and software used by Mrunal Bhavsar.',
    breadcrumbs: [
      { name: 'Home', item: `${SITE_URL}/` },
      { name: 'Uses', item: `${SITE_URL}/uses` },
    ],
  },
  {
    route: '/achievements',
    title: 'Achievements & Certifications | Mrunal Bhavsar',
    description:
      'Verified milestones, education highlights, and Infosys Internship certification for Mrunal Bhavsar.',
    heading: 'Achievements & Certifications',
    body: 'Infosys Internship Certificate in Frontend Development and UI/UX, and BCA First Year 9.82 CGPA at IMRD College, Shirpur.',
    breadcrumbs: [
      { name: 'Home', item: `${SITE_URL}/` },
      { name: 'Achievements', item: `${SITE_URL}/achievements` },
    ],
  },
  {
    route: '/playground',
    title: 'Playground | Mrunal Bhavsar',
    description:
      'Interactive browser mini-apps including a color palette generator, word counter, and canvas gradient lab by Mrunal Bhavsar.',
    heading: 'Interactive Playground',
    body: 'Three self-contained browser tools built with React and Canvas: Color Palette Generator, Live Typing & Word Counter, and Canvas Gradient Generator.',
    breadcrumbs: [
      { name: 'Home', item: `${SITE_URL}/` },
      { name: 'Playground', item: `${SITE_URL}/playground` },
    ],
  },
];

const escapeHtml = (str) =>
  str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

for (const page of ROUTES) {
  const canonical = `${SITE_URL}${page.route}`;
  const breadcrumbLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: page.breadcrumbs.map((b, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: b.name,
      item: b.item,
    })),
  });

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(page.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${escapeHtml(page.description)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${canonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeHtml(page.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(page.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${canonical}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`
  );
  html = html.replace(
    '</head>',
    `    <script id="route-json-ld" type="application/ld+json">${breadcrumbLd}</script>\n  </head>`
  );
  html = html.replace(
    /<noscript>[\s\S]*?<\/noscript>/,
    `<noscript><main style="max-width:760px;margin:0 auto;padding:48px 24px;font-family:system-ui,sans-serif;line-height:1.6;color:#1b2234"><h1>${escapeHtml(page.heading)}</h1><p>${escapeHtml(page.body)}</p><p><a href="/">Back to Mrunal Bhavsar Portfolio</a></p></main></noscript>`
  );

  const outDir = path.join(DIST_DIR, page.route.slice(1));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
}

console.log(`Generated ${ROUTES.length} pre-rendered SEO route HTML files.`);
