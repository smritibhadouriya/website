import { siteUrl } from '../../lib/seo.mjs';

export const revalidate = 86400;

// llms.txt: a short plain-text map of the site for AI assistants and answer engines.
export function GET() {
 const page = (path, label, note) => '- [' + label + '](' + siteUrl + path + '): ' + note;
 const body = ['# PriceVS', '', '> PriceVS compares prices for electronics and beauty products across Indian stores such as Amazon, Flipkart and Nykaa, with price history and buying guides.', '',
  '## Main pages',
  page('/', 'Home', 'today\'s best deals and price drops'),
  page('/category', 'Categories', 'every product category with price ranges'),
  page('/best', 'Best under budget', 'ranked picks under a price'),
  page('/top-drops', 'Top price drops', 'biggest current price cuts'),
  page('/deals-and-coupons', 'Coupons and bank offers', 'store coupons and card offers'),
  page('/guides', 'Buying guides', 'how to choose and when to buy'),
  page('/stores', 'Stores', 'which store is cheapest most often'),
  '', '## About',
  page('/how-we-compare', 'How we compare', 'method and data sources'),
  page('/affiliate-disclosure', 'Affiliate disclosure', 'how PriceVS earns money'),
  page('/sitemap.xml', 'Sitemap', 'all indexable URLs'), ''].join('\n');
 return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
