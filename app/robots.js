import {absolute} from '../lib/seo.mjs';

export default function robots(){
 return {
  rules:[{userAgent:'*',allow:'/',disallow:['/api/','/search','/watchlist','/compare-products']}],
  sitemap:absolute('/sitemap.xml'),
 };
}
