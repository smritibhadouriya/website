import {articleLd,pageMeta} from '../../../lib/seo.mjs';
import {JsonLd} from '../../json-ld';
import {notFound} from 'next/navigation';
import {catalog} from '../../../lib/catalog';
import {ProductGrid,RoutePage} from '../../route-ui';
import {ListingProse} from '../../listing-prose';

// Products a guide is about: words from its title and category matched against product names and
// categories (e.g. "Air Fryers" → Digital Air Fryer); generic guides fall back to today's price drops.
const stop=new Set(['best','under','with','from','your','what','that','this','price','prices','compare','comparison','india','indian','online','guide','buying','real','cost','worth','where','less','how','top','for','and','the','vs']);
const words=text=>(text||'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(word=>word.length>2&&!stop.has(word)).map(word=>word.replace(/(es|s)$/,''));
function guideProducts(guide,products){
 // Title words count double; when any product matches the title, category-only matches are dropped
 // (an earbuds guide filed under 'Mobiles & Tech' should not list phones).
 const titleTerms=[...new Set(words(guide.title))],categoryTerms=words(guide.category).filter(term=>!titleTerms.includes(term));
 const hits=(terms,hay)=>terms.filter(term=>hay.some(word=>word===term||(term.length>3&&word.length>3&&(word.startsWith(term)||term.startsWith(word))))).length;
 let scored=products.map(product=>{const hay=words(product.title+' '+product.category+' '+(product.brand||''));const t=hits(titleTerms,hay);return [product,t*2+hits(categoryTerms,hay),t];}).filter(([,score])=>score>0);
 // Without a title match, only an exact category match counts; a broad label such as 'Mobiles & Tech'
 // on an earbuds guide would otherwise list phones.
 scored=scored.some(([,,t])=>t>0)?scored.filter(([,,t])=>t>0):scored.filter(([product])=>product.category===guide.category);
 scored.sort((a,b)=>b[1]-a[1]);
 const picks=scored.slice(0,4).map(([product])=>product);
 if(picks.length)return [picks,false];
 // Generic guides: a stable, guide-specific mix (so two generic guides do not repeat the same block).
 const hash=text=>[...text].reduce((value,char)=>(value*31+char.charCodeAt(0))>>>0,7);
 const pool=[...products].sort((a,b)=>hash(guide.title+a.slug)-hash(guide.title+b.slug));
 return [pool.slice(0,4),true];
}
export const revalidate=300;
export async function generateStaticParams(){const {guides={}}=await catalog();return Object.keys(guides).map(slug=>({slug}));}
export async function generateMetadata({params}){const slug=(await params).slug;const {guides={}}=await catalog();const guide=guides[slug];if(!guide)return {};const covers=(guide.steps??[]).slice(0,3).map(step=>(Array.isArray(step)?step[0]:step?.heading)).filter(Boolean);
 return pageMeta({title:[guide.seoTitle,guide.title+' – Buying Guide',guide.title.split(': ')[0]+' – Buying Guide',guide.title+' (Guide)',guide.title.replace(/^How to /i,'').replace(/ During /i,' in ')+' – Guide',guide.title].filter(Boolean),description:guide.seoDescription||[guide.intro,covers.length?guide.intro+' Covers: '+covers.join(', ')+'.':null,guide.intro+' A practical price-comparison guide from PriceVS.'],path:'/guides/'+slug,image:guide.image,type:'article'});}
export default async function Page({params}){const slug=(await params).slug;const {guides={},products=[]}=await catalog();const guide=guides[slug];if(!guide||!Object.hasOwn(guide,'steps'))notFound();const [picks,fallback]=guideProducts(guide,products);return <RoutePage title={guide.title} description={guide.intro} section={{label:'Buying guides',href:'/guides'}}><JsonLd data={articleLd({title:guide.title,description:guide.intro,path:'/guides/'+slug,image:guide.image,published:guide.publishedAt,modified:guide.updatedAt})}/><article className="route-prose">{guide.steps.map(([heading,body])=><section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}</article>{picks.length>0&&<section className="guide-products" aria-labelledby="guide-products-title"><h2 id="guide-products-title" className="route-subheading">{fallback?'Products to try this on':'Compare prices on products in this guide'}</h2><ProductGrid products={picks} headingLevel={3}/></section>}{picks.length>1&&<ListingProse name="this guide" kind="guide" items={picks} heading="Price facts for these products"/>}{(()=>{const others=Object.entries(guides).filter(([key,item])=>key!==slug&&Array.isArray(item.steps));const all=Object.entries(guides).filter(([,item])=>Array.isArray(item.steps));const at=all.findIndex(([key])=>key===slug);const ring=[all[(at+1)%all.length],all[(at+2)%all.length]].filter(entry=>entry&&entry[0]!==slug);const related=[...new Map([...others.filter(([,item])=>item.category===guide.category),...ring,...others].map(entry=>[entry[0],entry])).values()].slice(0,3);if(ring[0]&&!related.some(([key])=>key===ring[0][0]))related[2]=ring[0];return related.length>0&&<nav className="listing-prose" aria-labelledby="more-guides"><h2 id="more-guides">More buying guides</h2><ul>{related.map(([key,item])=><li key={key}><a href={'/guides/'+key}>{item.title}</a>{item.intro?' – '+item.intro:''}</li>)}</ul></nav>;})()}<a className="text-button" href="/guides">Back to buying guides</a></RoutePage>;}
