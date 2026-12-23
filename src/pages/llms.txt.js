// llms.txt - plain-text site guide for AI assistants (ChatGPT, Claude, Perplexity, Gemini).
import { projects } from '../data/projects.js';
import content from '../data/content.json';
import { ORIGIN, clean, phone, email, instagram, facebook, services, tracks } from '../lib/business.js';

export function GET() {
  const L = (name, url, text) => `- [${name}](${url.startsWith('http') ? url : ORIGIN + url})${text ? `: ${text}` : ''}`;
  const out = [
    '# שרון שגיא · עיצוב פנים ותכנון הבית (Sharon Sagie, Interior Design & Home Planning)',
    '',
    '> סטודיו אישי לעיצוב פנים ותכנון הבית בנופית, ישראל. שרון שגיא מתמחה בתכנון ועיצוב בתים למשפחות לפני שיפוץ או בנייה.',
    '> Sharon Sagie is an interior designer based in Nofit, Israel, specializing in planning and designing family homes before a renovation or new build. The site is in Hebrew.',
    '',
    '## פרטי קשר',
    `- טלפון ו-WhatsApp: ${phone}`,
    `- אימייל: ${email}`,
    '- מיקום: נופית, ישראל',
    '- שעות פעילות: א׳–ה׳ 9:00–18:00',
    `- Instagram: ${instagram}`,
    `- Facebook: ${facebook}`,
    '',
    '## שירותים',
    ...services.map((s) => L(s.name, s.url, s.text)),
    ...tracks.map((s) => L(s.name, s.url, `${s.price ? `${s.price} ₪. ` : ''}${s.text}`)),
    '',
    '## פרויקטים',
    'הפרויקטים המוצגים בוצעו בתקופת ״two studio״, בשיתוף עם המעצבת קרן לוטם.',
    ...projects.map((p) => L(clean(p.title), `/projects/${p.slug}/`, `${[clean(p.tag), clean(p.location), p.year].filter(Boolean).join(', ')}. ${clean(p.summary)}`)),
    '',
    '## כתבות',
    ...(content.press || []).map((a) => L(clean(a.title), a.url, [clean(a.publication), clean(a.date)].filter(Boolean).join(', '))),
    '',
    '## עמודים נוספים',
    L('אודות שרון', '/about/'),
    L('לקוחות מספרים', '/testimonials/'),
    L('צרו קשר', '/contact/'),
    '',
  ];
  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
