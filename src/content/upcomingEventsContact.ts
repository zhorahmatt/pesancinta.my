import { createWhatsAppUrl } from '../lib/whatsapp';

// Enquiries about upcoming events go straight to Zai on WhatsApp (the same
// contact listed for events on the home page). The greeting reads naturally
// in both Bahasa Melayu and Bahasa Indonesia.
const upcomingEventsPhone = '+60133097710';
const upcomingEventsMessage = 'Assalamualaikum Zai, saya ingin tahu tentang acara Pesan Cinta yang akan datang.';

export const upcomingEventsWhatsAppUrl = createWhatsAppUrl(upcomingEventsPhone, upcomingEventsMessage);
