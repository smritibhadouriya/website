import {PriceRows} from '../link-cards';
import {IndexIntro} from '../listing-prose';
import Link from 'next/link';
import {catalog} from '../../lib/catalog';
import {categories,toSlug} from '../../lib/browse.mjs';
import {money} from '../../lib/sample.mjs';
import {pageMeta} from '../../lib/seo.mjs';
import {RoutePage} from '../route-ui';

export const revalidate=300;
export const metadata=pageMeta({
 title:'All Products – Price List A to Z',
 description:'Every product PriceVS compares, grouped by category with today’s lowest price in India.',
 path:'/all-products',
});

export default async function Page(){
 const {products,demo}=await catalog();
 const known=categories.filter(([,key])=>products.some(product=>product.category===key));
 const other=[...new Set(products.map(product=>product.category))].filter(key=>!categories.some(row=>row[1]===key));
 const groups=[...known.map(([label,key])=>[label,key,'/category/'+toSlug(key)]),...other.map(key=>[key,key,null])];
 return <RoutePage title="All products" description={products.length+' products compared across Indian stores, with today’s lowest listed price.'} demo={demo}>
  <nav aria-label="Jump to category" className="mb-8 flex flex-wrap gap-2">{groups.map(([label,key])=><a key={key} href={'#'+toSlug(key)} className="chip">{label}</a>)}</nav>
  <div className="grid gap-10">{groups.map(([label,key,href])=>{
   const items=products.filter(product=>product.category===key).sort((a,b)=>a.title.localeCompare(b.title));
   return <section key={key} id={toSlug(key)} className="scroll-mt-40">
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"><h2 className="text-lg font-extrabold">{label} price list</h2>{href&&<Link href={href} className="text-sm font-semibold text-brand">Compare all {label.toLowerCase()} →</Link>}</div>
    <PriceRows items={items.map(product=>['/compare/'+product.slug,product.title,money(product.listings[0].price)])}/>
   </section>;
  })}</div>
  <IndexIntro heading="About this product list">
   <p>This page lists every product PriceVS compares, grouped by category and sorted by name, with today’s lowest listed price. Open any product to see the price at each store, its price history, specifications, bank offers where a store shares them, and similar products you can compare it with.</p>
   <p>Looking for something specific? Search by product name, or browse by brand and budget. New products are added as stores list them.</p>
  </IndexIntro>
 </RoutePage>;
}
