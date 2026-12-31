'use client';
import Link from 'next/link';
import {AtSign,BadgeCheck,Chrome,Facebook,Instagram,LineChart,Linkedin,Mail,MessageCircle,Pin,Send,ShieldCheck,Youtube} from './icons';
import {Brand} from './site-nav';
import {Form} from './email-form';

const columns=[
 ['Electronics',[['Smartphones','/category/mobiles'],['Laptops','/category/laptops'],['Audio & Wearables','/category/audio'],['Home Appliances','/category/home-appliances'],['All electronics','/category/electronics']]],
 ['Beauty',[['Makeup & Skincare','/category/beauty-grooming'],['Grooming','/search?q=trimmer'],['Health & Wellness','/category/fitness-nutrition'],['All beauty deals','/category/beauty-care']]],
 ['Shop smarter',[['Today’s price drops','/top-drops'],['Best by budget','/best'],['Coupons & bank offers','/deals-and-coupons'],['VS battles','/vs'],['Compare products','/compare-products'],['Buying guides','/guides'],['All products','/all-products']]],
 ['Company',[['About Us','/about'],['How we compare','/how-we-compare'],['Stores','/stores'],['Brands','/brand'],['FAQ','/faq'],['Contact Us','/contact']]],
];
const icons={instagram:Instagram,youtube:Youtube,facebook:Facebook,telegram:Send,whatsapp:MessageCircle,linkedin:Linkedin,pinterest:Pin,threads:AtSign};
const XLogo=()=><svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="currentColor"><path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z"/></svg>;

// Footer markup as a client component: the RSC payload then carries only these props, not a copy of the footer HTML.
export function FooterView({popular,budgets,social=[],tagline,contactEmail,extension,year}){
 return <footer className="site-footer">
  <div className="footer-cta-band"><div className="wrap">
   <div className="f-cta">
    <div className="f-cta-grid">
     <div><h2>The best tech &amp; beauty price drops, in your inbox.</h2><p>One email a week. No spam, unsubscribe anytime.</p></div>
     <div className="footer-signup"><Form/></div>
    </div>
   </div>
  </div></div>
  <div className="footer-body"><div className="wrap f-grid">
   <div className="f-brand">
    <Brand light/>
    <p className="f-about">{tagline||'India’s price comparison platform for electronics and beauty. Compare store prices, check price history and buy at the right time.'}</p>
    {social.length>0&&<ul className="f-social" aria-label="PriceVS on social media">{social.map(([key,label,href])=>{const Icon=icons[key];return <li key={key}><a href={href} target="_blank" rel="noopener me" aria-label={label} title={label} className={'f-soc f-soc-'+key}>{Icon?<Icon size={16}/>:<XLogo/>}</a></li>;})}</ul>}
    <p className="f-mail"><Mail size={15}/>{contactEmail
     ?<a href={'mailto:'+contactEmail} className="f-strong">{contactEmail}</a>
     :<Link href="/contact" className="f-strong">Contact us</Link>}</p>
    {extension&&<p className="f-pills"><a className="f-pill" href={extension} target="_blank" rel="noopener"><Chrome size={14}/>Chrome extension</a></p>}
   </div>
   {columns.map(([heading,items])=><nav key={heading} aria-label={heading}><h2 className="f-h">{heading}</h2><ul className="f-list">{items.map(([label,href])=><li key={href}><Link href={href}>{label}</Link></li>)}</ul></nav>)}
  </div>
  <div className="wrap"><ul className="f-trust">
   <li><ShieldCheck size={16}/>Only authorised Indian retailers</li>
   <li><LineChart size={16}/>Price history on every product</li>
   <li><BadgeCheck size={16}/>Free for shoppers, always</li>
  </ul></div>
  {(popular.length>0||budgets.length>0)&&<div className="f-row"><div className="wrap f-links2">
   {popular.length>0&&<div><h2 className="f-h2">Popular price checks</h2><ul className="f-chips">{popular.map(([slug,name])=><li key={slug}><Link href={'/compare/'+slug}>{name+' price'}</Link></li>)}</ul></div>}
   {budgets.length>0&&<div><h2 className="f-h2">Best by budget</h2><ul className="f-chips">{budgets.map(([slug,title])=><li key={slug}><Link href={'/best/'+slug}>{title}</Link></li>)}</ul></div>}
  </div></div>}
  <div className="f-row">
   <div className="wrap f-bottom">
    <p><Link href="/affiliate-disclosure" className="f-strong">Affiliate disclosure:</Link> PriceVS may earn a commission when you buy through links on this site, at no extra cost to you. Prices and availability change often, so check the store before you buy.</p>
    <p className="f-legal"><Link href="/privacy-policy">Privacy</Link><Link href="/affiliate-disclosure">Affiliate Disclosure</Link><Link href="/terms">Terms</Link><Link href="/contact">Contact</Link><span>{'© '+year+' PriceVS'}</span></p>
   </div>
  </div></div>
 </footer>;
}
