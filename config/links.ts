// Single source of truth for outbound links.
// Store listings — every badge and "Download" button on the site uses these.
export const APP_STORE_URL = 'https://apps.apple.com/lb/app/tamareen-fitness/id6760870297';
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=app.tamareen.tamareen';

export const INSTAGRAM_URL = 'https://www.instagram.com/tamareen.app';
export const SUPPORT_EMAIL = 'support@tamareen.app';
export const WHATSAPP_URL = 'https://wa.me/96176319603';

/** Best store for the current device: iOS → App Store, Android → Play, otherwise null. */
export const detectStore = (): string | null => {
  if (typeof navigator === 'undefined') return null;
  const ua = navigator.userAgent || '';
  if (/android/i.test(ua)) return PLAY_STORE_URL;
  if (/iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && 'ontouchend' in document)) return APP_STORE_URL;
  return null;
};

// Brand assets — self-hosted in /public/brand (from the official logo files).
export const LOGO_FULL_URL = '/brand/tamareen-logo.svg';
export const LOGO_ICON_URL = '/brand/tamareen-icon.svg';
