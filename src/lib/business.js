// Business facts for structured data (JSON-LD) and llms.txt. Contact details and
// services are read from site.json, so CMS edits carry over. Address and social
// links mirror Footer.astro - change them in both places.
import site from '../data/site.json';

export const ORIGIN = 'https://sharonsagie.design';
export const clean = (t) => String(t || '').replace(/\s+/g, ' ').trim();

const methods = site.contact?.methods || [];
const hrefOf = (s) => methods.find((m) => (m.href || '').includes(s))?.href || '';
const waDigits = hrefOf('wa.me').replace(/\D/g, '');

export const phone = waDigits ? `+${waDigits}` : '';
export const email = hrefOf('mailto:').replace('mailto:', '');
export const instagram = 'https://www.instagram.com/sharonsa.design_';
export const facebook = 'https://www.facebook.com/profile.php?id=100076946022571';

export const services = (site.services?.modes || []).map((m) => ({ name: clean(m.t), text: clean(m.p), url: '/services/' }));
export const tracks = (site.services?.tracks || []).map((t) => ({
  name: clean(t.name).replace(/^-\s*/, ''),
  text: clean(t.body),
  price: String(t.price || '').replace(/[^\d.]/g, ''),
  url: t.url ? `${t.url.replace(/\/$/, '')}/` : '/services/',
}));

const id = `${ORIGIN}/#business`;

export const businessLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': id,
      name: 'שרון שגיא · עיצוב פנים ותכנון הבית',
      alternateName: ['שרון שגיא', 'Sharon Sagie', 'Sharon Sagie Interior Design & Home Planning'],
      description: 'סטודיו אישי לעיצוב פנים ותכנון הבית בנופית.',
      url: `${ORIGIN}/`,
      logo: `${ORIGIN}/assets/logo.png`,
      image: `${ORIGIN}/assets/og-sharon.jpg`,
      ...(phone && { telephone: phone }),
      ...(email && { email }),
      address: { '@type': 'PostalAddress', addressLocality: 'נופית', addressCountry: 'IL' },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
        opens: '09:00',
        closes: '18:00',
      },
      founder: { '@id': `${ORIGIN}/#sharon` },
      sameAs: [instagram, facebook],
      makesOffer: [...services, ...tracks].map((s) => ({
        '@type': 'Offer',
        ...(s.price && { price: s.price, priceCurrency: 'ILS' }),
        itemOffered: { '@type': 'Service', name: s.name, description: s.text, url: ORIGIN + s.url, provider: { '@id': id } },
      })),
    },
    {
      '@type': 'Person',
      '@id': `${ORIGIN}/#sharon`,
      name: 'שרון שגיא',
      alternateName: 'Sharon Sagie',
      jobTitle: 'מעצבת פנים',
      image: `${ORIGIN}/assets/profile.jpg`,
      url: `${ORIGIN}/about/`,
      worksFor: { '@id': id },
    },
    { '@type': 'WebSite', '@id': `${ORIGIN}/#website`, url: `${ORIGIN}/`, name: 'שרון שגיא', inLanguage: 'he', publisher: { '@id': id } },
  ],
};

export const faqLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

export const projectLd = (p) => ({
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  name: clean(p.title),
  description: clean(p.summary),
  url: `${ORIGIN}/projects/${p.slug}/`,
  inLanguage: 'he',
  ...(p.location && { contentLocation: { '@type': 'Place', name: clean(p.location) } }),
  ...(p.year && { dateCreated: String(p.year) }),
  image: (p.images || []).filter((s) => !/\.mp4$/i.test(s)).slice(0, 10).map((s) => ORIGIN + s),
});
