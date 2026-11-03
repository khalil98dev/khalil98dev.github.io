import { useEffect } from 'react';

const SITE_NAME = 'Khalil Bachir';
const SITE_URL = 'https://khalil98dev.github.io';

export interface DocumentMeta {
  title: string;
  description: string;
  /** Path relative to the site root, e.g. "/certifications". */
  path?: string;
  /** Absolute or root-relative preview image. */
  image?: string;
}

function setTag(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
}

/**
 * Keeps <title>, the description, the canonical URL and the social preview
 * tags in sync with the current route. Without this a single-page app ships
 * one static title for every page, which hurts search results and link previews.
 */
export function useDocumentMeta({ title, description, path = '/', image }: DocumentMeta) {
  useEffect(() => {
    const full = title.includes(SITE_NAME) ? title : `${title} — ${SITE_NAME}`;
    const url = `${SITE_URL}${path}`;
    const preview = image ? (image.startsWith('http') ? image : `${SITE_URL}${image}`) : `${SITE_URL}/content/profile/profile.png`;

    document.title = full;
    setTag('meta[name="description"]', 'name', 'description', description);
    setTag('meta[property="og:title"]', 'property', 'og:title', full);
    setTag('meta[property="og:description"]', 'property', 'og:description', description);
    setTag('meta[property="og:url"]', 'property', 'og:url', url);
    setTag('meta[property="og:image"]', 'property', 'og:image', preview);
    setTag('meta[name="twitter:title"]', 'name', 'twitter:title', full);
    setTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setTag('meta[name="twitter:image"]', 'name', 'twitter:image', preview);
    setLink('canonical', url);
  }, [title, description, path, image]);
}
