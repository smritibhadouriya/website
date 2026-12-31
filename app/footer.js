import {FooterView} from './footer-view';
import {catalog} from '../lib/catalog';
import {budgetPages} from '../lib/budgets.mjs';
import {contactEmail} from '../lib/site-info.mjs';

// Order and labels of the social icons; the links themselves are edited in the CMS (Settings & social).
const networks=[['instagram','Instagram'],['youtube','YouTube'],['x','X'],['facebook','Facebook'],['telegram','Telegram'],['whatsapp','WhatsApp'],['linkedin','LinkedIn'],['pinterest','Pinterest'],['threads','Threads']];

export async function Footer(){
 // Sitewide links to the most popular product and budget pages.
 const {products,settings={}}=await catalog().catch(()=>({products:[]}));
 const popular=[...products].sort((a,b)=>(b.reviews??0)-(a.reviews??0)).slice(0,8).map(product=>[product.slug,product.title.split(' (')[0]]);
 const budgets=budgetPages(products).slice(0,8).map(page=>[page.slug,page.title]);
 const links={telegram:process.env.NEXT_PUBLIC_PRICEVS_TELEGRAM_URL||'',...settings.social};
 const social=networks.filter(([key])=>links[key]).map(([key,label])=>[key,label,links[key]]);
 return <FooterView popular={popular} budgets={budgets} social={social} tagline={settings.tagline||''}
  contactEmail={settings.contactEmail||contactEmail||''} extension={settings.extension||process.env.NEXT_PUBLIC_CHROME_EXTENSION_URL||''} year={new Date().getFullYear()}/>;
}
