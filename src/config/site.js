/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIGURATION — edit this file to update company details.
 *  Any value left as an empty string ('') is shown on the website
 *  as a clearly marked "to be added" placeholder, never invented.
 * ─────────────────────────────────────────────────────────────
 */
export const site = {
  brand: 'Swarnyx Technologies', // used inside paragraphs / descriptions
  name: 'Swarnyx Technologies', // GST-registered name: used in the logo, big headings and page titles
  legalName: 'Swarnyx Technologies Private Limited',
  tagline: 'Manpower & Workforce Solutions',
  domain: 'https://www.swarnyx.com', // used for SEO tags (canonical links, sitemap)

  contact: {
    email: 'contactus@swarnyx.com',
    careersEmail: '', // falls back to `email` when empty
    phone: '', // display format, e.g. '+91 98xxx xxxxx'
    phoneDial: '', // digits only for click-to-call, e.g. '+9198xxxxxxxx'
    whatsapp: '', // digits only with country code, no '+', e.g. '9198xxxxxxxx'
    whatsappMessage: 'Hello Swarnyx Technologies, I would like to discuss our manpower requirements.',
    address: {
      // Only the city is shown publicly. Fill line1/line2/pin to show a full address.
      line1: '',
      line2: '',
      city: 'New Delhi',
      state: '',
      pin: '',
      country: 'India',
    },
    /**
     * GOOGLE MAP on the Contact page.
     * Easiest: set mapQuery to your exact office address (or business name as it
     * appears on Google Maps) and the map + "Get directions" button follow it.
     * For a pin-perfect map, paste the src from Google Maps → Share → Embed a map
     * into mapEmbedUrl; it then takes priority over mapQuery.
     */
    mapQuery: 'New Delhi, India',
    mapZoom: 11, // 11 = whole city; use 15–16 for an exact office pin
    mapEmbedUrl: '',
    mapLink: '', // optional: your Google Maps place link (maps.app.goo.gl/...)
    // Business hours. Rows without a time are hidden. Example:
    // { days: 'Monday – Saturday', time: '9:30 AM – 6:30 PM' }, { days: 'Sunday', time: 'Closed' }
    hours: [],
  },

  social: {
    linkedin: '',
    facebook: '',
    instagram: '',
  },

  /**
   * FORMS — where submissions are sent.
   * Uses FormSubmit (formsubmit.co): free, no account. Every enquiry and job
   * application (with the resume attached) arrives as an email at the address below.
   * ONE-TIME STEP: after the very first submission, FormSubmit sends an
   * "Activate Form" email to this inbox. Click Activate once; after that every
   * submission is delivered. Until then visitors see an error with an email fallback.
   * To use another service (Formspree, Web3Forms, your own API), put its URL here.
   */
  forms: {
    contactEndpoint: 'https://formsubmit.co/ajax/contactus@swarnyx.com',
    careersEndpoint: 'https://formsubmit.co/ajax/contactus@swarnyx.com',
    maxResumeMB: 5,
  },

  /**
   * COMPANY VIDEO — leave src empty to show the designed placeholder.
   * type: 'file'    → src: '/video/company-intro.mp4' (file in /public/video)
   * type: 'youtube' → src: the YouTube video ID, e.g. 'dQw4w9WgXcQ'
   */
  video: {
    type: 'file',
    src: '/video/company-intro.mp4',
    poster: '/images/video-poster.jpg', // cover image shown before play
    duration: '0:30', // optional label
  },

  /**
   * KEY FACTS — optional strip on the homepage. Only switch on with
   * verified figures. Example: { value: '1,000+', label: 'Associates deployed' }
   */
  facts: {
    show: false,
    items: [],
  },
}

export const isSet = (v) => typeof v === 'string' && v.trim().length > 0

export const fullAddress = () => {
  const a = site.contact.address
  return [a.line1, a.line2, [a.city, [a.state, a.pin].filter(isSet).join(' ')].filter(isSet).join(', '), a.country].filter(isSet).join(', ')
}

export const whatsappHref = () =>
  isSet(site.contact.whatsapp)
    ? `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(site.contact.whatsappMessage)}`
    : null

export const mapEmbedSrc = () =>
  isSet(site.contact.mapEmbedUrl)
    ? site.contact.mapEmbedUrl
    : `https://maps.google.com/maps?q=${encodeURIComponent(site.contact.mapQuery || fullAddress())}&z=${site.contact.mapZoom || 15}&output=embed`

export const mapDirectionsHref = () =>
  isSet(site.contact.mapLink)
    ? site.contact.mapLink
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.contact.mapQuery || fullAddress())}`

/** Address split into display lines, e.g. for the Contact page. */
export const addressLines = () => {
  const a = site.contact.address
  if (!isSet(a.line1) && !isSet(a.line2)) return [fullAddress()]
  return [a.line1, a.line2, [a.city, [a.state, a.pin].filter(isSet).join(' ')].filter(isSet).join(', ')].filter(isSet)
}
