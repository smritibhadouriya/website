import {ListingProse} from '../../listing-prose';
import {monthYear,pageMeta} from '../../../lib/seo.mjs';
import {notFound} from 'next/navigation';
import {catalog} from '../../../lib/catalog';
import {toSlug} from '../../../lib/browse.mjs';
import {stores} from '../../../lib/sample.mjs';
import {OfferGrid} from '../../offer-grid';
import {ProductGrid,RoutePage} from '../../route-ui';

export const revalidate=60;
function merchant(slug){return Object.entries(stores).find(([name])=>toSlug(name)===slug);}
export function generateStaticParams(){return Object.keys(stores).map(store=>({'store-slug':toSlug(store)}));}
export async function generateMetadata({params}){const slug=(await params)['store-slug'];const entry=merchant(slug);if(!entry)return {};const {products}=await catalog();
 // A store with no listed products is a thin page: keep it out of the index (and the sitemap) until it has some.
 const listedCount=products.filter(product=>product.listings.some(listing=>listing.store===entry[0])).length;
 return pageMeta({noindex:listedCount===0,title:entry[0]+' Prices, Deals & Coupons ('+monthYear()+')',description:'Compare '+entry[0]+' prices with other Indian stores, and find the latest '+entry[0]+' coupons, bank offers and sales.',path:'/store/'+slug});}
export default async function Page({params}){
 const entry=merchant((await params)['store-slug']);
 if(!entry)notFound();
 const [name,url]=entry;
 const {products,demo,offers=[]}=await catalog();
 const offer=product=>product.listings.find(listing=>listing.store===name);
 const listed=products.filter(offer).sort((a,b)=>offer(a).price-offer(b).price);
 return <RoutePage title={name+' price comparisons'} description="Browse this store’s catalog listings, sorted by listed price." demo={demo}>
  <section className="route-prose"><div><h2>Delivery and returns</h2><p>Check the listing for the delivery estimate to your PIN code and the seller’s return window.</p></div><a className="text-button" href={new URL(url).origin} target="_blank" rel="sponsored nofollow noopener">Visit {name}</a><a className="text-button" href="/deals-and-coupons">Browse verified offers</a></section>
  <h2 className="route-subheading">Verified store offers</h2><OfferGrid offers={offers.filter(offer=>offer.store===name)}/>
  <h2 className="route-subheading">Catalog prices</h2><ProductGrid products={listed} priceFor={product=>offer(product).price} noteFor={()=>'Listed at '+name} headingLevel={3}/>
  <ListingProse name={name} items={listed} kind="store" heading={name+' prices compared with other stores'}/>
 </RoutePage>;
}
