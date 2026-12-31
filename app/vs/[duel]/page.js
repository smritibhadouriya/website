import {emi,unitPrice} from '../../../lib/product-details.mjs';
import {DuelTable} from '../../duel-table';
import {comparable,duelSlug,pageMeta,shortName} from '../../../lib/seo.mjs';
import {notFound} from 'next/navigation';
import {catalog} from '../../../lib/catalog';
import {brandOf,resolveDuel} from '../../../lib/browse.mjs';
import {money} from '../../../lib/sample.mjs';
import {RoutePage} from '../../route-ui';
import {StoreRows} from '../../store-brand';

export async function generateMetadata({params}){
 const {duel}=await params;
 const {products}=await catalog();
 const pair=resolveDuel(duel,products);
 if(!pair)return {};
 const [left,right]=pair;
 const names=pair.map(product=>product.title.split(' (')[0]);
 const shorts=pair.map(shortName);
 const prices=money(left.listings[0].price)+' vs '+money(right.listings[0].price);
 return pageMeta({
  title:[names.join(' vs ')+': Price, Specs & Ratings Compared',names.join(' vs ')+': Price & Specs Compared',shorts.join(' vs ')+': Price & Specs Compared',shorts.join(' vs ')+': Price & Specs',shorts.join(' vs ')],
  description:[
   'Compare '+names.join(' and ')+' side by side: lowest price ('+prices+'), ratings, MRP, key features and store prices in India.',
   'Compare '+shorts.join(' and ')+' side by side: lowest price ('+prices+'), ratings, key specs and store prices in India.',
   shorts.join(' vs ')+': lowest price ('+prices+'), specs and store prices compared side by side.',
  ],
  path:'/vs/'+duelSlug(left.slug,right.slug),
  image:left.image,
  // Pairs built with the comparison tool from unlike products are useful to the visitor
  // but too thin for search: keep them out of the index.
  noindex:!comparable(left,right),
 });
}
export const revalidate=300;
const metrics=[
 ['Brand',product=>brandOf(product)??'Unlisted'],
 ['Category',product=>product.category],
 ['Rating',product=>product.rating?product.rating.toFixed(1)+' ★'+(product.reviews?' ('+product.reviews.toLocaleString('en-IN')+')':''):'—'],
 ['MRP',product=>product.mrp?money(product.mrp):'—'],
 ['Lowest listed price',product=>money(product.listings[0].price)],
 ['Stores compared',product=>product.listings.length],
 ['Highlights',product=>product.highlights?.join(' · ')||'—'],
 ['Price per unit',product=>unitPrice(product)?.label??'—'],
 ['EMI estimate (12 mo, 15% p.a.)',product=>product.listings[0].price>=3000?money(emi(product.listings[0].price))+'/month':'—'],
 ['Recorded 30-day low',product=>product.history.length?money(Math.min(...product.history.map(entry=>entry.price))):'Unavailable'],
];

export default async function Page({params}){
 const {duel}=await params;
 const {products,demo}=await catalog();
 const pair=resolveDuel(duel,products);
 if(!pair)notFound();
 const [left,right]=pair;
 const difference=Math.abs(left.listings[0].price-right.listings[0].price);
 const cheapest=left.listings[0].price<right.listings[0].price?left:right;
 const short=product=>product.title.split(' (')[0];
 const low30=product=>product.history?.length?Math.min(...product.history.map(entry=>entry.price)):null;
 // Extra verdict lines built from the data (ratings, availability, how close each is to its recorded low).
 const verdict=[
  left.rating&&right.rating&&left.rating!==right.rating?(left.rating>right.rating?short(left):short(right))+' is rated higher by buyers ('+Math.max(left.rating,right.rating).toFixed(1)+' vs '+Math.min(left.rating,right.rating).toFixed(1)+' stars).':null,
  short(left)+' is sold by '+left.listings.length+(left.listings.length===1?' store':' stores')+' (cheapest at '+left.listings[0].store+') and '+short(right)+' by '+right.listings.length+(right.listings.length===1?' store':' stores')+' (cheapest at '+right.listings[0].store+').',
  ...pair.map(product=>{const low=low30(product);return low?short(product)+(product.listings[0].price<=low*1.03?' is at or near its lowest recorded price ('+money(low)+').':' is '+money(product.listings[0].price-low)+' above its lowest recorded price ('+money(low)+').'):null;}),
 ].filter(Boolean);
 return <RoutePage title={pair.map(product=>product.title.split(' (')[0]).join(' vs ')} description="Compare listed prices, store availability and recorded lows side by side." demo={demo} section={{label:'Product duels',href:'/vs'}} className="duel-page">
  <div className="duel-grid"><span className="duel-marker" aria-hidden="true">VS</span>{pair.map(product=><article className="route-card" key={product.slug}>
   <img className="route-product-image" src={product.image} alt={product.title} width="240" height="240"/>
   <h2>{product.title}</h2>
   <p className="catalog-price"><strong>{money(product.listings[0].price)}</strong><span>Lowest at {product.listings[0].store}</span></p>
   <StoreRows product={product} limit={3}/>
   <a className="primary" href={'/compare/'+product.slug}>Compare & Buy →</a>
  </article>)}</div>
  <DuelTable heads={pair.map(product=>product.title)} rows={[...metrics.map(([label,value])=>[label,...pair.map(product=>String(value(product)))]),...[...new Set(pair.flatMap(product=>(product.specs??[]).map(([label])=>label)))].map(label=>[label,...pair.map(product=>product.specs?.find(([name])=>name===label)?.[1]??'—')])]}/>
  <section className="page-callout duel-verdict"><div><h2>Price verdict</h2><p>{difference?cheapest.title+' is '+money(difference)+' cheaper at the lowest listed price.':'Both products have the same lowest listed price.'}</p>{verdict.map(line=><p key={line}>{line}</p>)}</div><a className="text-button" href="/vs">Choose another pair →</a></section>
 </RoutePage>;
}
