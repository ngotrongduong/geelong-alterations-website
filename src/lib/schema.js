// JSON-LD for search engines and AI assistants.
import business from '../data/business.json' with { type: 'json' };
import prices from '../data/prices.json' with { type: 'json' };
import { DAYS } from './hours.js';
import { priceText } from './price.js';

const b = business;

export const businessLd = (lang, t, site, image) => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: b.name,
  url: site,
  telephone: b.phoneIntl,
  priceRange: '$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: b.street,
    addressLocality: b.suburb,
    addressRegion: b.state,
    postalCode: b.postcode,
    addressCountry: 'AU',
  },
  hasMap: b.googleMapsUrl,
  areaServed: ['Geelong', 'Newtown', 'Geelong West', 'Belmont', 'Highton', 'Waurn Ponds'],
  // Spelled out so search engines and AI assistants know every job the shop takes.
  knowsAbout: [
    'Clothing alterations', 'Pants and jeans hemming', 'Zip replacement', 'Taking in and letting out',
    'Wedding dress alterations', 'Bridesmaid and formal dress alterations', 'Suit alterations',
    'Curtain shortening and hemming', 'Cushion covers', 'Clothing repairs', 'Custom-made clothing',
  ],
  openingHoursSpecification: b.hours
    .map((h, d) => h && { '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS[d], opens: h[0], closes: h[1] })
    .filter(Boolean),
  description: t.home.description,
  image,
  // The whole price list, so search engines and AI assistants can quote real prices.
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: t.footer.prices,
    itemListElement: prices.map((g) => ({
      '@type': 'OfferCatalog',
      name: g.group[lang],
      itemListElement: g.items.map((p) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: p.item[lang] },
        description: priceText(p, t),
        ...(p.quote ? {} : p.from
          ? { priceSpecification: { '@type': 'PriceSpecification', minPrice: p.price, priceCurrency: 'AUD' } }
          : { price: p.price, priceCurrency: 'AUD' }),
      })),
    })),
  },
  geo: { '@type': 'GeoCoordinates', ...b.geo },
});

// questions: [[question, answer], ...] as plain text.
export const faqLd = (questions) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: questions.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});
