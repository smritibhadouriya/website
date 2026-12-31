import {ListingProse} from '../listing-prose';
import {pageMeta} from '../../lib/seo.mjs';
import {catalog} from '../../lib/catalog';
import {recentDrops} from '../../lib/browse.mjs';
import {money} from '../../lib/sample.mjs';
import {ProductGrid,RoutePage} from '../route-ui';
export const metadata=pageMeta({title:'Top Price Drops Today',description:'Products whose prices dropped most recently across Indian stores — phones, laptops, audio, appliances and beauty.',path:'/top-drops'});
export const revalidate=300;
export default async function Page(){
 const {products,demo,sales={}}=await catalog();
 const drops=recentDrops(products);
 const bySlug=new Map(drops.map(drop=>[drop.product.slug,drop]));
 return <RoutePage title="Top price drops" description="Ranked by the price decrease between each product’s two latest recorded snapshots." demo={demo}><ProductGrid products={drops.map(drop=>drop.product)} priceFor={product=>bySlug.get(product.slug).price} noteFor={product=>{const drop=bySlug.get(product.slug);return 'Down '+money(drop.amount)+' · '+drop.day;}}/><ListingProse name="today’s price drops" items={drops.map(drop=>drop.product)} heading="About today’s price drops"/>{Object.keys(sales).length>0&&<nav className="listing-prose" aria-labelledby="sale-links"><h2 id="sale-links">Seasonal sales</h2><ul>{Object.entries(sales).map(([slug,sale])=><li key={slug}><a href={'/sale/'+slug}>{sale.title}</a>{sale.description?' – '+sale.description:''}</li>)}</ul></nav>}</RoutePage>;
}
