import {ListingProse} from '../../listing-prose';
import {notFound} from 'next/navigation';
import {catalog} from '../../../lib/catalog';
import {categories,departments,subcategories,toSlug} from '../../../lib/browse.mjs';
import {CatalogResults,RoutePage} from '../../route-ui';
import {JsonLd} from '../../json-ld';
import {money} from '../../../lib/sample.mjs';
import {itemListLd,monthYear,pageMeta} from '../../../lib/seo.mjs';
import {budgetPages} from '../../../lib/budgets.mjs';
export const revalidate=300;
const aliases={smartphones:'mobiles',beauty:'beauty-grooming',wellness:'fitness-nutrition',watches:'eyewear-watches',appliances:'home-appliances'};
const deptPages={
 electronics:['electronics','Electronics','Phones, laptops, audio, smartwatches and home appliances — compared across every major Indian store.'],
 'beauty-care':['beauty','Beauty & Personal Care','Makeup, skincare, grooming and wellness at the lowest listed price.'],
};
const findCategory=slug=>categories.find(([,key])=>toSlug(key)===(Object.hasOwn(aliases,slug)?aliases[slug]:slug));
export function generateStaticParams(){return [...categories.map(([,key])=>({slug:toSlug(key)})),...Object.keys(aliases).map(slug=>({slug})),...Object.keys(deptPages).map(slug=>({slug}))];}
export async function generateMetadata({params}){
 const {slug}=await params;
 const dept=deptPages[slug];
 const category=findCategory(slug);
 if(!dept&&!category)return {};
 const name=dept?dept[1]:category[0];
 const canonical=dept?slug:toSlug(category[1]);
 const {products}=await catalog();
 const keys=dept?departments[dept[0]].keys:[category[1]];
 const count=products.filter(product=>keys.includes(product.category)).length;
 return pageMeta({
  noindex:count===0,
  title:name+' Price Comparison in India ('+monthYear()+')',
  description:dept?dept[2]+' Check price history and buy at the lowest price.':'Compare '+name.toLowerCase()+' prices across Amazon, Flipkart and Nykaa. Filter by brand, store and budget, and check price history before you buy.',
  path:'/category/'+canonical,
 });
}
export default async function Page({params,searchParams}){
 const {slug}=await params;
 const dept=deptPages[slug];
 const category=findCategory(slug);
 if(!dept&&!category)notFound();
 const {products,demo}=await catalog();
 const keys=dept?departments[dept[0]].keys:[category[1]];
 const items=products.filter(product=>keys.includes(product.category));
 const merchants=new Set(items.flatMap(product=>product.listings.map(listing=>listing.store)));
 const title=dept?dept[1]:category[0];
 const description=(dept?dept[2]+' ':'')+items.length+' products · '+merchants.size+' stores compared';
 const cheapest=[...items].sort((a,b)=>a.listings[0].price-b.listings[0].price)[0];
 const storeNames=[...merchants].slice(0,5).join(', ');
 return <RoutePage title={title+' Price Comparison'} section={{label:dept?'Departments':'Categories',href:'/category'}} description={description} className="category-page" demo={demo}>
  {dept&&<nav className="filter-chips mb-6" aria-label={title+' categories'}>{categories.filter(row=>row[3]===dept[0]&&products.some(product=>product.category===row[1])).map(([label,key])=><a key={key} href={'/category/'+toSlug(key)}>{label} ({products.filter(product=>product.category===key).length})</a>)}</nav>}
  {!dept&&(()=>{const subs=(subcategories[category[1]]??[]).map(([label,key])=>[label,key,items.filter(product=>product.subcategory===key).length]).filter(row=>row[2]>0);return subs.length>0&&<nav className="filter-chips mb-6" aria-label={title+' types'}>{subs.map(([label,key,count])=><a key={key} href={'/category/'+toSlug(category[1])+'/'+key}>{label} ({count})</a>)}</nav>;})()}
  {(()=>{const lists=budgetPages(products).filter(page=>keys.includes(page.key));return lists.length>0&&<nav className="mb-6 flex flex-wrap items-center gap-2" aria-label="Best by budget"><span className="text-xs font-bold uppercase tracking-wider text-slate-400">Best by budget</span>{lists.map(page=><a key={page.slug} href={'/best/'+page.slug} className="chip">{page.title.replace(/^Best /,'')}</a>)}</nav>;})()}
  <CatalogResults products={items} query={await searchParams} action={'/category/'+slug} showSearch={false}/>
  {items.length>0&&<section className="route-prose mt-12">
   <h2>Buying {title.toLowerCase()} online in India</h2>
   <p>PriceVS compares {items.length} {title.toLowerCase()} products across {merchants.size} stores including {storeNames}. Every product page lists each store’s current price, the lowest recorded price and its price history, so you can see whether a sale is a real deal.{cheapest&&<> Right now the most affordable pick is {cheapest.title} at {money(cheapest.listings[0].price)} on {cheapest.listings[0].store}.</>}</p>
   <p>Prices change often during sales. Use the filters to narrow by brand, store or budget, tap Compare on two to four products to see them side by side, and save products to your wishlist to check back later.</p>
  </section>}
  {items.length>1&&<ListingProse name={title} items={items} heading={title+' prices: quick facts'}/>}
  {items.length>0&&<JsonLd data={itemListLd(items.slice(0,30),title+' price comparison')}/>}
 </RoutePage>;
}
