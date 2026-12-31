import {pageMeta} from '../../lib/seo.mjs';
import {catalog} from '../../lib/catalog';
import {RoutePage} from '../route-ui';
import {SavedProducts} from '../route-controls';
export const metadata=pageMeta({title:'Your Watchlist: Saved Products & Price Drops',description:'Products you saved on PriceVS, with the lowest current price, the store selling it cheapest and recent price drops.',path:'/watchlist',noindex:true});
export const revalidate=300;
export default async function Page(){const {products,demo}=await catalog();return <RoutePage title="Price Drop Tracker & Watchlist" description="Review your saved products, price targets and shopping list." section={{label:'Watchlist'}} actions={<a className="primary" href="#watchlist-add">+ Add Item to Watchlist</a>} demo={demo} className="watchlist-page"><SavedProducts products={products.map(({slug,title,image,category,listings})=>({slug,title,image,category,listings}))} demo={demo}/></RoutePage>;}
