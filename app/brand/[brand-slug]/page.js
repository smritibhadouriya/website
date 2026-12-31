import {ListingProse} from '../../listing-prose';
import {monthYear,pageMeta} from '../../../lib/seo.mjs';
import {notFound} from 'next/navigation';
import {catalog} from '../../../lib/catalog';
import {brandOf,categories,toSlug} from '../../../lib/browse.mjs';
import {money} from '../../../lib/sample.mjs';
import {ProductGrid,RoutePage} from '../../route-ui';

export const revalidate=300;
export async function generateMetadata({params}){
 const slug=(await params)['brand-slug'];
 const {products}=await catalog();
 const brand=products.map(brandOf).find(name=>name&&toSlug(name)===slug);
 if(!brand)return {};
 const count=products.filter(product=>brandOf(product)===brand).length;
 return pageMeta({title:brand+' Price List in India ('+monthYear()+')',description:'Compare prices on '+count+' '+brand+' products across Amazon, Flipkart and Nykaa. See the lowest price and price history before you buy.',path:'/brand/'+slug});
}

export default async function Page({params,searchParams}){
 const slug=(await params)['brand-slug'];
 const query=await searchParams;
 const {products,demo}=await catalog();
 const items=products.filter(product=>toSlug(brandOf(product)??'')===slug);
 if(!items.length)notFound();
 const brand=brandOf(items[0]);
 const action='/brand/'+slug;
 const term=typeof query.q==='string'?query.q.trim():'';
 const sort=query.sort==='price'?'price':'';
 const groups=categories.filter(([,key])=>items.some(item=>item.category===key));
 const category=groups.find(([,key])=>toSlug(key)===query.category)?.[1]??'';
 const visible=items.filter(item=>(!category||item.category===category)&&item.title.toLowerCase().includes(term.toLowerCase()));
 if(sort)visible.sort((a,b)=>a.listings[0].price-b.listings[0].price);
 const merchants=new Set(items.flatMap(product=>product.listings.map(listing=>listing.store)));
 const lowest=Math.min(...items.map(item=>item.listings[0].price));
 function filterLink(key){
  const params=new URLSearchParams();
  if(term)params.set('q',term);
  if(sort)params.set('sort',sort);
  if(key)params.set('category',toSlug(key));
  return action+(params.size?'?'+params:'');
 }

 return <RoutePage section={{label:'Brands',href:'/brand'}} className="brand-hub">
  <section className="brand-overview route-card">
   <div className="brand-identity"><div className="brand-monogram" aria-hidden="true">{brand.slice(0,1)}</div><div><h1>{brand}</h1><p>Price Comparison Hub</p></div></div>
   <div className="brand-summary">
    <p>Compare {brand} products across Indian stores.</p>
    <dl><div><dt>Catalog products</dt><dd>{items.length}</dd></div><div><dt>Stores compared</dt><dd>{merchants.size}</dd></div><div><dt>Prices from</dt><dd>{money(lowest)}</dd></div></dl>
    {demo&&<small>Sample catalog and prices</small>}
   </div>
  </section>
  <section className="route-card brand-filters">
   <form className="inline-form" action={action}>
    {category&&<input type="hidden" name="category" value={toSlug(category)}/>}
    <input name="q" type="search" aria-label={'Search '+brand+' products'} placeholder={'Search '+brand+' products'} defaultValue={term}/>
    <select name="sort" aria-label="Sort products" defaultValue={sort}><option value="">Recommended</option><option value="price">Lowest price</option></select>
    <button className="blue">Apply</button>
   </form>
   <nav className="filter-chips" aria-label="Brand categories"><a aria-current={!category?'page':undefined} href={filterLink('')}>All {brand} products</a>{groups.map(([label,key])=><a key={key} aria-current={category===key?'page':undefined} href={filterLink(key)}>{label}</a>)}</nav>
  </section>
  <p className="result-count">{visible.length} {visible.length===1?'product':'products'} found</p>
  <ProductGrid products={visible}/>
  <ListingProse name={brand} items={items} kind="brand"/>
 </RoutePage>;
}
