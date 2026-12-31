import {pageMeta} from '../../lib/seo.mjs';
import {catalog} from '../../lib/catalog';
import {LiveSearch} from '../search-suggestions';
import {matchProduct} from '../../lib/browse.mjs';
import {CatalogResults,RoutePage} from '../route-ui';
export const metadata=pageMeta({title:'Search Products',description:'Search phones, laptops, audio, appliances, makeup and skincare by name or brand.',path:'/search',noindex:true});
export default async function Page({searchParams}){
 const query=await searchParams;
 const {products,demo}=await catalog();
 const term=typeof query.q==='string'?query.q.trim():'';
 return <RoutePage title={term?'Search results for '+term:'Search products'} description="Search phones, laptops, audio, appliances, makeup and skincare by name or brand." demo={demo}><LiveSearch products={products.map(({slug,title,category})=>({slug,title,category}))} initialQuery={term}/><CatalogResults products={term?matchProduct(term,products):products} query={query} action="/search" searchField="hidden"/></RoutePage>;
}
