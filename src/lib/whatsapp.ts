import { SITE } from '../data/site';

/** Opens a pre-filled WhatsApp chat with the academy. */
export function openWhatsApp(message = 'READY TO BEGIN'): void {
  const url = `https://wa.me/${SITE.phoneDigits}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}
