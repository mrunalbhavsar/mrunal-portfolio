export const SITE_URL = 'https://mrunalbhavsar.vercel.app';
export const DEFAULT_TITLE = 'Mrunal Bhavsar — Frontend Developer & UI Designer';
export const DEFAULT_DESCRIPTION =
  'Official portfolio of Mrunal Bhavsar — Frontend developer and UI designer building clean, responsive, and interactive web experiences with React, modern CSS, motion, and WebGL.';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

function setMetaTag(attr, key, value) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

function setCanonical(url) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function setRouteJsonLd(data) {
  const existing = document.getElementById('route-json-ld');
  if (!data) {
    existing?.remove();
    return;
  }
  const script = existing || document.createElement('script');
  script.id = 'route-json-ld';
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  if (!existing) document.head.appendChild(script);
}

/**
 * Updates document title, description, robots directive, canonical URL,
 * Open Graph / Twitter Card metadata, and optional route-scoped JSON-LD.
 */
export function applyRouteSeo({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  path = '/',
  robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  ogType = 'website',
  image = DEFAULT_OG_IMAGE,
  breadcrumbs = [],
  jsonLd = null,
} = {}) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = normalizedPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalizedPath}`;

  document.title = title;
  setMetaTag('name', 'description', description);
  setMetaTag('name', 'robots', robots);
  setCanonical(canonicalUrl);

  setMetaTag('property', 'og:type', ogType);
  setMetaTag('property', 'og:site_name', 'Mrunal Bhavsar');
  setMetaTag('property', 'og:title', title);
  setMetaTag('property', 'og:description', description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:image', image);
  setMetaTag('property', 'og:image:alt', 'Mrunal Bhavsar — Frontend Developer & UI Designer');

  setMetaTag('name', 'twitter:card', 'summary_large_image');
  setMetaTag('name', 'twitter:title', title);
  setMetaTag('name', 'twitter:description', description);
  setMetaTag('name', 'twitter:image', image);

  let routeSchema = jsonLd;
  if (!routeSchema && breadcrumbs.length > 0 && normalizedPath !== '/') {
    routeSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.label,
        ...(crumb.to
          ? { item: crumb.to === '/' ? `${SITE_URL}/` : `${SITE_URL}${crumb.to}` }
          : { item: canonicalUrl }),
      })),
    };
  }
  setRouteJsonLd(routeSchema);
}
