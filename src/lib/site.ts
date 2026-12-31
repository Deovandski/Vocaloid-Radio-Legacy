// Shared helpers for pages and components.
import config from '../../site.config.json' with { type: 'json' };

export const site = config;

// One source for what the site says about itself. Pages, the layout and the app manifest read these; don't type them
// again anywhere (see "One source" in CLAUDE.md). `npm run init -- <repo> --name "…"` fills in SITE_NAME.
/** The site's name: header, home page, browser tab and installed app. */
export const SITE_NAME = 'Vocaloid Radio Legacy';
/** One or two sentences: the home page's description for search engines and link previews, and the app's. */
export const SITE_DESCRIPTION =
  'The open source code of the Vocaloid Radio apps for Windows Phone, Windows, Android and the Windows 7 desktop, made by Deovandski in 2013 and 2014, with the apps rebuilt on the page so you can still listen.';
/** What a shared link shows (LinkedIn, WhatsApp, Discord…): a 1200 × 630 picture in public/, made from
 *  tools/link-preview.html, and its description. */
export const LINK_PREVIEW = { src: 'link-preview.jpg', alt: SITE_NAME };
/** Browser bar and app colour: the icon's background. CSS can't import this, so --night in site.css repeats it. */
export const THEME_COLOR = '#07090a';
/** localStorage key for Settings. Base.astro puts it on <html data-store>, where its inline script and
 *  src/scripts/settings.ts both read it. */
export const STORAGE_KEY = 'Vocaloid-Radio-Legacy-site';

/** The base path without a trailing slash: "/Vocaloid-Radio-Legacy", or "" at a domain root. */
export const BASE = (config.base || '').replace(/\/$/, '');

/** A link inside the site: url('notes/') -> "/Vocaloid-Radio-Legacy/notes/". tools/i18n.ts moves these into each language. */
export function url(path = ''): string {
  return `${BASE}/${path.replace(/^\//, '')}`;
}

/** The repository on GitHub, for "source" and "issues" links. */
export const REPO_URL = 'https://github.com/Deovandski/Vocaloid-Radio-Legacy';

/** The header menu (NavMenu in Base.astro): a row of links on wide screens, a drop-down on phones. Add a page by adding
 *  a file under src/pages/ and, if it belongs in the menu, a line here. An empty list shows no menu at all. */
export const NAV: { href: string; label: string }[] = [
  { href: url('radio/'), label: 'Radio' },
  { href: url('#listen'), label: 'The 2014 players' },
  { href: url('#apps'), label: 'The apps' },
  { href: url('#source'), label: 'Source code' },
  { href: url('privacy/'), label: 'Privacy' },
  { href: REPO_URL, label: 'GitHub' },
];

/** Is this menu link the page you're on? A link to a page matches that page and the pages under it (Notes is current
 *  on /notes/first-note/); the home link only matches the home page. Links to a #section or another site never do. */
export function isCurrent(href: string, pathname: string): boolean {
  if (href.includes('#') || /^[a-z]+:/i.test(href)) return false;
  const path = (p: string) => p.replace(/\/?$/, '/');
  return path(href) === url() ? path(pathname) === url() : path(pathname).startsWith(path(href));
}

/** The radio the apps were made for, as it is today (checked 2026-11-30). The station is run by its own team, not by
 *  this site. `stream` is what the players on the home page play; `status` is the host's public Icecast status file
 *  (song title and listeners). Both are only contacted after a visitor presses Play (see PRIVACY.md). */
export const RADIO = {
  name: 'Vocaloid Radio',
  website: 'https://vocaloidradio.com/',
  stream: 'https://vocaloid.radioca.st/stream',
  status: 'https://vocaloid.radioca.st/status-json.xsl',
  donate: 'https://ko-fi.com/vocaloidradio',
};

/** A file or folder of the original source code on GitHub: legacy('Android') -> …/tree/main/Legacy/Android. */
export function legacy(path = ''): string {
  return `${REPO_URL}/tree/main/Legacy/${path.split('/').map(encodeURIComponent).join('/')}`.replace(/\/$/, '');
}
