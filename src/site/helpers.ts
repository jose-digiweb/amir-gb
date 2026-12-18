// Dependencies
import { getRelativeLocaleUrl } from "astro:i18n";
import { LANGUAGES, LOCALES } from "../i18n/constants";
import { getPagePath, getTranslations } from "../i18n/helpers";
import { CONTACT, CREATOR, ROUTE, VALUE_LABEL, WHATSAPP_MESSAGE_PARAM } from "./constants";

// Types
import type { Locale, Translations } from "../i18n/types";
import type { LabelledChip, LanguageLink, NavLink, PageLink, ValueChip } from "./types";

/**
 * The {@link getPageLinks} helper
 * @description Labels and addresses for a list of page links in the page's language
 * @param {readonly NavLink[]} links - The links to prepare
 * @param {Locale} locale - The page's language
 * @param {string} pathname - The current URL's pathname
 * @returns {PageLink[]} The links, with the current page marked
 */
export function getPageLinks(
  links: readonly NavLink[],
  locale: Locale,
  pathname: string,
): PageLink[] {
  const t = getTranslations(locale);
  const pagePath = withTrailingSlash(getPagePath(pathname));

  // Each link gets its copy, its address in this language and its current state
  return links.map((link) => ({
    label: t[link.label],
    href: getRelativeLocaleUrl(locale, link.route),
    isCurrent: isWithinPage(pagePath, link.route),
  }));
}

/**
 * The {@link isWithinPage} helper
 * @description Whether a path is a page or one of its own pages, such as the calendar or an event under Events
 * @param {string} pagePath - The current page's path in the default language
 * @param {string} route - The link's path in the default language
 * @returns {boolean} True when the path is the page or lies under it
 */
function isWithinPage(pagePath: string, route: string): boolean {
  // The home page is current only on itself, since every path lies under it
  if (route === ROUTE.HOME) {
    return pagePath === route;
  }
  // Any other page is current on itself and on the pages under it
  return pagePath.startsWith(route);
}

/**
 * The {@link getLanguageLinks} helper
 * @description The current page in each of the site's languages
 * @param {Locale} locale - The page's language
 * @param {string} pathname - The current URL's pathname
 * @returns {LanguageLink[]} One link per language, the current one marked
 */
export function getLanguageLinks(locale: Locale, pathname: string): LanguageLink[] {
  const pagePath = getPagePath(pathname);

  // Each language links to the same page in that language
  return LOCALES.map((language) => ({
    locale: language,
    name: LANGUAGES[language].name,
    code: LANGUAGES[language].code,
    href: getRelativeLocaleUrl(language, pagePath),
    isCurrent: language === locale,
  }));
}

/**
 * The {@link withTrailingSlash} helper
 * @description A path ending in a slash, so it compares with the routes
 * @param {string} path - A pathname
 * @returns {string} The same path with one trailing slash
 */
export function withTrailingSlash(path: string): string {
  // A path that already ends in a slash stays as it is
  if (path.endsWith("/")) {
    return path;
  }

  // Any other path gets one
  return `${path}/`;
}

/**
 * The {@link getValueChips} helper
 * @description Names each value chip of an opening's drawing in the page's language
 * @param {readonly ValueChip[]} chips - The chips, each a value and its point
 * @param {Translations} t - The page's copy
 * @returns {LabelledChip[]} The chips with their labels, ready to render
 */
export function getValueChips(chips: readonly ValueChip[], t: Translations): LabelledChip[] {
  // Each chip at its point, named in the page's language
  return chips.map((chip) => ({
    key: chip.value,
    label: t[VALUE_LABEL[chip.value]],
    x: chip.x,
    y: chip.y,
  }));
}

/**
 * The {@link getWhatsAppHref} helper
 * @description A WhatsApp link to AMIR-GB with a message already typed, so the chat never opens empty
 * @param {string} message - The message the visitor starts with
 * @returns {string} The link
 */
export function getWhatsAppHref(message: string): string {
  return `${CONTACT.WHATSAPP_HREF}?${WHATSAPP_MESSAGE_PARAM}=${encodeURIComponent(message)}`;
}

/**
 * The {@link fillCreditLine} helper
 * @description Puts the maker's name into the footer's credit line
 * @param {string} template - The credit line with its placeholder
 * @returns {string} The line with the name
 */
export function fillCreditLine(template: string): string {
  return template.replace(CREATOR.PLACEHOLDER, CREATOR.NAME);
}
