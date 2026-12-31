import {IndexIntro} from '../listing-prose';
import {pageMeta} from '../../lib/seo.mjs';
import {catalog} from '../../lib/catalog';
import {brandOf,toSlug} from '../../lib/browse.mjs';
import {RoutePage} from '../route-ui';
export const metadata=pageMeta({title:'Shop by Brand – Apple, Samsung, Sony & More Prices',description:'Browse every electronics and beauty brand on PriceVS and compare their products across Indian stores.',path:'/brand'});
export const revalidate=300;
export default async function Page(){const {products,demo}=await catalog();const brands=[...new Set(products.map(brandOf).filter(Boolean))].sort();return <RoutePage title="Browse by brand" demo={demo}><div className="route-grid">{brands.map(brand=><a className="route-card" key={brand} href={'/brand/'+toSlug(brand)}><h2>{brand}</h2><p>See price comparisons</p></a>)}</div><IndexIntro heading="Compare prices by brand"><p>Each brand page lists every product we track from that brand, the number of stores that sell it and its lowest current price, so you can see which store is cheapest for Apple, Samsung, Sony, Maybelline and more. Filter a brand by category or search within it, then open a product for its price history and full store-by-store comparison.</p><p>Official brand stores and authorised retailers are included where they list the product. Check the seller and warranty terms on the store page before you buy, especially for electronics.</p></IndexIntro></RoutePage>;}
