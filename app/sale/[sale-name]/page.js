import {ListingProse} from '../../listing-prose';
import {pageMeta} from '../../../lib/seo.mjs';
import {notFound} from 'next/navigation';
import {catalog} from '../../../lib/catalog';
import {toSlug} from '../../../lib/browse.mjs';
import {OfferGrid} from '../../offer-grid';
import {ProductGrid,RoutePage} from '../../route-ui';

export const revalidate=60;
export async function generateStaticParams(){const {sales={}}=await catalog();return Object.keys(sales).map(slug=>({'sale-name':slug}));}
function findSale(offers,slug){return offers.find(offer=>offer.type==='sale'&&toSlug(offer.store+' '+offer.title)===slug);}
export async function generateMetadata({params}){
 const slug=(await params)['sale-name'];
 const {sales={}}=await catalog();
 if(Object.hasOwn(sales,slug))return pageMeta({title:[sales[slug].title+' – Compare Sale Prices',sales[slug].title],description:[sales[slug].description,sales[slug].description+' Compare prices across Amazon, Flipkart and Nykaa before you buy.'],path:'/sale/'+slug});
 const {offers=[]}=await catalog();
 const sale=findSale(offers,slug);
 return sale?pageMeta({title:sale.title,description:'Sale details from '+sale.store+'. Check the offer conditions and compare prices on eligible items.',path:'/sale/'+slug,noindex:true}):{};
}
export default async function Page({params}){
 const slug=(await params)['sale-name'];
 const {products,demo,offers=[],sales={}}=await catalog();
 if(Object.hasOwn(sales,slug)){
  const collection=sales[slug];
  return <RoutePage title={collection.title} description={collection.description} demo={demo}><ProductGrid products={products.filter(product=>collection.categories.includes(product.category))}/><ListingProse name={collection.title} items={products.filter(product=>collection.categories.includes(product.category))} kind="sale"/></RoutePage>;
 }
 const sale=findSale(offers,slug);
 if(!sale)notFound();
 return <RoutePage title={sale.title} description={'Sale details from '+sale.store+'. Check the offer conditions for eligible items.'} demo={demo}>
  <OfferGrid offers={[sale]} linkSales={false}/>
  <h2 className="route-subheading">Compare items listed at {sale.store}</h2>
  <ProductGrid products={products.filter(product=>product.listings.some(listing=>listing.store===sale.store))}/>
 </RoutePage>;
}
