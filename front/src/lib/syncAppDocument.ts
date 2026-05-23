import { APP_DESCRIPTION, APP_TITLE } from '../config/app';

function setMetaContent(selector: string, content: string) {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) el.content = content;
}

/** Applies `APP_TITLE` to the document title and shared meta tags. */
export function syncAppDocumentBranding() {
  document.title = APP_TITLE;

  setMetaContent('meta[name="description"]', APP_DESCRIPTION);
  setMetaContent('meta[name="author"]', APP_TITLE);
  setMetaContent('meta[name="application-name"]', APP_TITLE);
  setMetaContent('meta[property="og:site_name"]', APP_TITLE);
  setMetaContent('meta[property="og:title"]', APP_TITLE);
  setMetaContent('meta[property="og:description"]', APP_DESCRIPTION);
  setMetaContent('meta[property="og:image:alt"]', `${APP_TITLE} logo`);
  setMetaContent('meta[name="twitter:title"]', APP_TITLE);
  setMetaContent('meta[name="twitter:description"]', APP_DESCRIPTION);
}
