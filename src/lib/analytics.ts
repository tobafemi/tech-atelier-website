/**
 * Google Analytics 4, loaded only after the visitor accepts analytics cookies (UK GDPR / PECR).
 * Until then no Google script is requested and no cookies are set.
 */

export const GA_ID = 'G-98BJSPJ7VT';
const STORAGE_KEY = 'ta-cookie-consent';
const OPEN_EVENT = 'ta:open-cookie-settings';

export type Consent = 'granted' | 'denied';

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

let loaded = false;

export function getConsent(): Consent | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

export function setConsent(value: Consent) {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // storage blocked: the choice applies to this visit only
  }
  if (value === 'granted') {
    loadGa();
  } else {
    if (window.gtag) window.gtag('consent', 'update', { analytics_storage: 'denied' });
    clearGaCookies();
  }
}

/** Call once on start-up: loads GA only if the visitor has already accepted. */
export function initAnalytics() {
  if (getConsent() === 'granted') loadGa();
}

function loadGa() {
  if (loaded || typeof document === 'undefined') return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js expects the arguments object itself
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { anonymize_ip: true });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

/** Send a GA4 event. Does nothing unless the visitor has accepted analytics cookies. */
export function trackEvent(name: string, params: Record<string, string | number> = {}) {
  if (!loaded || !window.gtag || getConsent() !== 'granted') return;
  window.gtag('event', name, params);
}

/** Remove Google Analytics cookies after a visitor withdraws consent. */
function clearGaCookies() {
  const host = window.location.hostname;
  const domains = ['', host, `.${host}`, `.${host.replace(/^www\./, '')}`];
  document.cookie.split(';').forEach((c) => {
    const name = c.split('=')[0].trim();
    if (name === '_ga' || name.startsWith('_ga_') || name === '_gid') {
      domains.forEach((d) => {
        document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ''}`;
      });
    }
  });
}

/** Reopen the cookie banner, e.g. from a "Cookie settings" link. */
export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenCookieSettings(handler: () => void) {
  window.addEventListener(OPEN_EVENT, handler);
  return () => window.removeEventListener(OPEN_EVENT, handler);
}
