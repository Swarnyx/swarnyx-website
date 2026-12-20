import { useEffect } from 'react'
import { site, isSet } from '../config/site'
import { useLang } from './i18n'

// Tab titles in Hindi (meta descriptions stay English for search engines).
const hiTitles = {
  'About Us': 'हमारे बारे में',
  'Our Services': 'हमारी सर्विसेज़',
  'Industries We Serve': 'हम किन इंडस्ट्रीज़ में काम करते हैं',
  'Why Choose Us': 'हमें क्यों चुनें',
  Careers: 'करियर',
  'Contact Us': 'संपर्क करें',
  'Frequently Asked Questions': 'अक्सर पूछे जाने वाले सवाल',
  'Page not found': 'पेज नहीं मिला',
}

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/** Sets the page title, meta description and social tags for each route. */
export default function useSeo({ title: titleEn, description, path = '' }) {
  const { lang } = useLang()
  const title = lang === 'hi' && titleEn ? hiTitles[titleEn] || titleEn : titleEn
  useEffect(() => {
    const full = title ? `${title} | ${site.name}` : `${site.name} | ${site.tagline}`
    document.title = full
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', full)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', 'website')
    if (isSet(site.domain)) {
      let link = document.head.querySelector('link[rel="canonical"]')
      if (!link) {
        link = document.createElement('link')
        link.rel = 'canonical'
        document.head.appendChild(link)
      }
      link.href = site.domain.replace(/\/$/, '') + path.replace(/\/?$/, '/')
      setMeta('property', 'og:image', site.domain.replace(/\/$/, '') + '/brand/swarnyx-logo-full.png')
    }
  }, [title, description, path])
}
