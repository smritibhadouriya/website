import {IndexIntro} from '../listing-prose';
import {pageMeta} from '../../lib/seo.mjs';
import {ArrowRight,Search} from '../icons';
import {catalog} from '../../lib/catalog';
import {stores} from '../../lib/sample.mjs';
import {toSlug} from '../../lib/browse.mjs';
import {RoutePage} from '../route-ui';
import {StoreBrand} from '../store-brand';

export const metadata=pageMeta({title:'Online Stores – Amazon, Flipkart & Nykaa',description:'Every Indian store PriceVS compares, grouped by what they sell, with live deals and price comparisons.',path:'/stores'});
export const revalidate=300;
const order=['Amazon','Flipkart','Croma','Reliance Digital','Vijay Sales','Nykaa','Purplle','Tata CLiQ','Myntra','Ajio'];
const groups=[
 ['Electronics & Gadgets',['Mobiles','Laptops','Audio','Eyewear & Watches']],
 ['Home Appliances',['Home Appliances']],
 ['Beauty & Personal Care',['Beauty & Grooming','Fitness & Nutrition']],
];

export default async function Page({searchParams}){
 const params=await searchParams;
 const q=typeof params.q==='string'?params.q.trim():'';
 const category=groups.find(([name])=>params.category===name);
 const {products,demo,offers=[]}=await catalog();
 const filtered=order.map(name=>({name,products:products.filter(product=>product.listings.some(listing=>listing.store===name))})).filter(store=>store.products.length>0&&store.name.toLowerCase().includes(q.toLowerCase())&&(!category||store.products.some(product=>category[1].includes(product.category))));
 function categoryLink(name){
  const query=new URLSearchParams();
  if(q)query.set('q',q);
  if(name)query.set('category',name);
  return '/stores'+(query.size?'?'+query:'');
 }
 return <RoutePage title="Stores Directory & Partner Deals" description="Compare prices, available coupons, and bank card offers across Indian shopping stores." section={{label:'Stores Directory & Partner Deals'}} className="zip-stores">
  <form className="relative mt-5 flex flex-wrap gap-2" action="/stores">
   {category&&<input type="hidden" name="category" value={category[0]}/>}
   <div className="relative min-w-0 flex-1"><Search size={16} className="absolute left-3 top-3.5 text-slate-400"/><input className="input py-3 pl-10" type="search" name="q" aria-label="Search stores" placeholder="Search stores (e.g. Amazon, Flipkart, Nykaa)…" defaultValue={q}/></div>
   <button className="btn-blue">Search</button>
  </form>
  <div className="card mt-4 flex flex-wrap gap-x-8 gap-y-1 bg-slate-50 px-4 py-3 text-sm font-semibold"><span>{Object.keys(stores).length} Supported Stores</span><span>{offers.length} Verified Offers</span><span>{demo?'Sample Catalog':'Catalog Price Comparison'}</span></div>
  <nav className="my-4 flex flex-wrap gap-2" aria-label="Store categories">{['',...groups.map(([name])=>name)].map(name=><a key={name} href={categoryLink(name)} aria-current={(category?.[0]??'')===name?'page':undefined} className={'chip '+((category?.[0]??'')===name?'chip-on':'')}>{name||'All Stores'}</a>)}</nav>
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
   {filtered.map(({name,products:items})=><article key={name} className="card flex flex-col p-4">
    <h2 className="zip-store-name font-bold"><StoreBrand store={name}/></h2>
    <p className="mt-3 border-b border-slate-200 pb-3 text-xs">{items.length} Products · {offers.filter(offer=>offer.store===name).length} Verified Offers</p>
    <p className="my-3 text-xs"><b>Top Deal:</b> {items.find(product=>product.listings[0].store===name)?.title??items[0]?.title??'Browse store listings'}</p>
    <a href={'/store/'+toSlug(name)} className="btn-blue mt-auto">View {name} Deals <ArrowRight size={14}/></a>
   </article>)}
  </div>
  {!filtered.length&&<p className="card p-8 text-center text-sm">No store found.</p>}
  {(()=>{
   // Which store has the lowest price most often, from today's catalog.
   const wins=new Map(),carried=new Map();
   for(const product of products){wins.set(product.listings[0].store,(wins.get(product.listings[0].store)||0)+1);for(const listing of product.listings)carried.set(listing.store,(carried.get(listing.store)||0)+1);}
   const ranked=[...carried].map(([name,count])=>[name,count,wins.get(name)||0]).sort((x,y)=>y[2]-x[2]||y[1]-x[1]);
   return ranked.length>1&&<IndexIntro heading="Which store is cheapest most often?">
    <p>{'Across the '+products.length+' products we compare today, '+ranked[0][0]+' has the lowest price on '+ranked[0][2]+(ranked[1]?', followed by '+ranked[1][0]+' ('+ranked[1][2]+')':'')+(ranked[2]?' and '+ranked[2][0]+' ('+ranked[2][2]+')':'')+'. No single store is cheapest for everything, so check the product page before you buy.'}</p>
    <ul>{ranked.map(([name,count,won])=><li key={name}><a href={'/store/'+toSlug(name)}>{name}</a>{': lowest price on '+won+' of the '+count+' products it lists'}</li>)}</ul>
   </IndexIntro>;
  })()}
  <IndexIntro heading="Why compare stores before you buy">
   <p>The same product is often listed at different prices on different stores, and the cheapest store changes from day to day. Each store page shows every product that store sells at its listed price, the coupons and bank offers it currently runs, and which other store is cheaper for the same item.</p>
   <p>Store links are affiliate links: PriceVS may earn a small commission when you buy, at no extra cost to you, and stores never pay to rank higher. Always check the seller, delivery charges and return policy on the store’s page before you pay.</p>
  </IndexIntro>
 </RoutePage>;
}
