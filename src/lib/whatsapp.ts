import { SITE } from '../data/site';

/** Opens a pre-filled WhatsApp chat with the academy. */
export function openWhatsApp(
  message = 'As salaamu aleikum wa rahmatullahi wa barakatuh AL QURAN HUB.\n\nI want to connect with you, my name is...'
): void {
  const url = `https://wa.me/${SITE.phoneDigits}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}
