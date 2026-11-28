// Single source of truth for outbound links.
// Paste the real store listing URLs here — every badge and "Download" button on the site uses them.
export const APP_STORE_URL = 'https://apps.apple.com/app/tamareen/idXXXXXXXXXX'; // TODO: replace with real App Store link
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=XXXXXXXX'; // TODO: replace with real Play Store link

export const INSTAGRAM_URL = 'https://www.instagram.com/tamareen.app';
export const SUPPORT_EMAIL = 'support@tamareen.app';
export const WHATSAPP_URL = 'https://wa.me/96176514046';

/** Best store for the current device: iOS → App Store, Android → Play, otherwise null. */
export const detectStore = (): string | null => {
  if (typeof navigator === 'undefined') return null;
  const ua = navigator.userAgent || '';
  if (/android/i.test(ua)) return PLAY_STORE_URL;
  if (/iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && 'ontouchend' in document)) return APP_STORE_URL;
  return null;
};

// Brand assets — swap these for self-hosted files (e.g. '/brand/logo.png') once added to /public.
export const LOGO_FULL_URL = 'https://i.imgur.com/PkLebdo.png';
export const LOGO_ICON_URL = 'https://i.imgur.com/BaP54Ru.png';
