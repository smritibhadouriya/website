import {ListingProse} from '../../../listing-prose';
import {notFound} from 'next/navigation';
import {catalog} from '../../../../lib/catalog';
import {categories,subcategories,toSlug} from '../../../../lib/browse.mjs';
import {CatalogResults,RoutePage} from '../../../route-ui';
import {JsonLd} from '../../../json-ld';
import {money} from '../../../../lib/sample.mjs';
import {itemListLd,monthYear,pageMeta} from '../../../../lib/seo.mjs';
export const revalidate=300;

const find=(slug,sub)=>{
 const category=categories.find(([,key])=>toSlug(key)===slug);
 const row=category&&(subcategories[category[1]]??[]).find(([,key])=>key===sub);
 return row?{category,label:row[0],key:row[1]}:null;
};
export function generateStaticParams(){
 return categories.flatMap(([,key])=>(subcategories[key]??[]).map(([,sub])=>({slug:toSlug(key),sub})));
}
export async function generateMetadata({params}){
 const {slug,sub}=await params;
 const found=find(slug,sub);
 if(!found)return {};
 const {products}=await catalog();
 const count=products.filter(product=>product.category===found.category[1]&&product.subcategory===found.key).length;
 return pageMeta({
  noindex:count===0,
  title:found.label+' Price Comparison in India ('+monthYear()+')',
  description:'Compare '+count+' '+found.label.toLowerCase()+' across Amazon, Flipkart and Nykaa. See every store’s price, the date it was last checked and price history before you buy.',
  path:'/category/'+slug+'/'+sub,
 });
}
export default async function Page({params,searchParams}){
 const {slug,sub}=await params;
 const found=find(slug,sub);
 if(!found)notFound();
 const {products,demo}=await catalog();
 const items=products.filter(product=>product.category===found.category[1]&&product.subcategory===found.key);
 const merchants=new Set(items.flatMap(product=>product.listings.map(listing=>listing.store)));
 const siblings=(subcategories[found.category[1]]??[]).filter(([,key])=>key!==found.key&&products.some(product=>product.category===found.category[1]&&product.subcategory===key));
 const cheapest=[...items].sort((a,b)=>a.listings[0].price-b.listings[0].price)[0];
 const priciest=[...items].sort((a,b)=>b.listings[0].price-a.listings[0].price)[0];
 const brands=[...new Set(items.map(product=>product.brand).filter(Boolean))];
 const name=found.label.toLowerCase();
 return <RoutePage title={found.label+' Price Comparison'} section={{label:found.category[0],href:'/category/'+slug}} description={items.length+' products · '+merchants.size+' stores compared'} className="category-page" demo={demo}>
  {siblings.length>0&&<nav className="filter-chips mb-6" aria-label={'More in '+found.category[0]}>
   <a href={'/category/'+slug}>All {found.category[0]}</a>
   {siblings.map(([label,key])=><a key={key} href={'/category/'+slug+'/'+key}>{label}</a>)}
  </nav>}
  <CatalogResults products={items} query={await searchParams} action={'/category/'+slug+'/'+sub} showSearch={false}/>
  {items.length>0&&<section className="route-prose mt-12">
   <h2>Buying {name} online in India</h2>
   <p>PriceVS lists {items.length} {name} from {brands.length} brand{brands.length===1?'':'s'}{brands.length>0&&<> including {brands.slice(0,5).join(', ')}</>}, with prices from {merchants.size} store{merchants.size===1?'':'s'}. Every product page shows each store’s current price, the date it was last checked and how the price has moved over time.{cheapest&&<> The most affordable pick right now is {cheapest.title} at {money(cheapest.listings[0].price)} on {cheapest.listings[0].store}{priciest&&priciest!==cheapest&&<>, and the top-end option is {priciest.title} at {money(priciest.listings[0].price)}</>}.</>}</p>
   <p>Compare specifications side by side by tapping Compare on two to four products, and confirm the final price, delivery charges and card offers on the store’s page before you pay.</p>
  </section>}
  {items.length>1&&<ListingProse name={found.label} items={items} heading={found.label+' prices: quick facts'}/>}
  {items.length>0&&<JsonLd data={itemListLd(items.slice(0,30),found.label+' price comparison')}/>}
 </RoutePage>;
}
