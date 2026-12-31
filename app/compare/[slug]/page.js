import {notFound} from 'next/navigation';
import {catalog} from '../../../lib/catalog';
import {Compare} from '../../ui';
import {ProductGrid, RoutePage} from '../../route-ui';
import {JsonLd} from '../../json-ld';
import {categories,toSlug,subcategoryOf} from '../../../lib/browse.mjs';
import {money} from '../../../lib/sample.mjs';
import {faqLd,monthYear,pageMeta,productLd,comparable,shortName} from '../../../lib/seo.mjs';
import {budgetPages} from '../../../lib/budgets.mjs';
import {offersFor} from '../../../lib/product-details.mjs';
import {ProductExtras,productFaq} from '../../product-extras';
export const revalidate=300;
const phoneAliases=['apple-iphone-16-128gb-teal','apple-iphone-16'];
const findProduct=(products,slug)=>products.find(product=>product.slug===slug)??(phoneAliases.includes(slug)?products.find(product=>product.slug==='iphone-16'):undefined);
export async function generateStaticParams(){
 const {products,demo}=await catalog();
 const paths=products.map(({slug})=>({slug}));
 if(demo)paths.push(...phoneAliases.map(slug=>({slug})));
 return paths;
}
export async function generateMetadata({params}){
 const {slug}=await params;
 const {products}=await catalog();
 const product=findProduct(products,slug);
 if(!product)return {};
 const best=product.listings[0];
 const storesList=product.listings.map(listing=>listing.store);
 const short=shortName(product);
 return pageMeta({
  title:product.seoTitle||[
   product.title+' Price in India ('+monthYear()+') – Lowest '+money(best.price),
   product.title+' Price in India – Lowest '+money(best.price),
   short+' Price in India ('+monthYear()+') – Lowest '+money(best.price),
   short+' Price in India – Lowest '+money(best.price),
   short+' Price – Lowest '+money(best.price),
   short+' Price in India',
  ],
  description:product.seoDescription||[
   'Lowest price of '+product.title+' is '+money(best.price)+' at '+best.store+'. Compare '+storesList.length+' stores ('+storesList.slice(0,4).join(', ')+'), check price history and offers before you buy.',
   'Lowest price of '+product.title+' is '+money(best.price)+' at '+best.store+'. Compare '+storesList.length+' stores, price history and offers before you buy.',
   short+' lowest price is '+money(best.price)+' at '+best.store+'. Compare '+storesList.length+' stores, price history and offers before you buy.',
  ],
  path:'/compare/'+product.slug,
  image:product.image,
 });
}
// Only the fields the client price panel (Compare in app/ui.js) reads: specs and the rest stay on the server.
const compareFields=({slug,title,image,category,brand,highlights,history,mrp,rating,reviews,listings})=>({slug,title,image,category,brand,highlights,history,mrp,rating,reviews,listings});
export default async function Page({params}){
 const {slug}=await params;
 const {products,demo,offers=[]}=await catalog(180);
 const product=findProduct(products,slug);
 if(!product) notFound();
 const variants=product.variantGroup?products.filter(item=>item.variantGroup===product.variantGroup):[];
 const sameCategory=products.filter(item=>item.slug!==product.slug&&item.category===product.category);
 const related=sameCategory.slice(0,3);
 // Side-by-side links only to products of the same kind (see comparable in lib/seo.mjs).
 const rivals=sameCategory.filter(item=>comparable(product,item)).sort((a,b)=>Math.abs(a.listings[0].price-product.listings[0].price)-Math.abs(b.listings[0].price-product.listings[0].price)).slice(0,4);
 const budgets=budgetPages(products).filter(page=>page.items.some(item=>item.slug===product.slug)).slice(0,4);
 const faq=productFaq(product);
 const productOffers=offersFor(product,offers);
 const categoryKey=categories.find(([,key])=>key===product.category)?.[1];
 return <RoutePage section={subcategoryOf(product)&&categoryKey?{label:subcategoryOf(product)[0],href:'/category/'+toSlug(categoryKey)+'/'+product.subcategory}:{label:product.category,href:categoryKey&&'/category/'+toSlug(categoryKey)}} crumb={product.title} className="detail"><JsonLd data={[productLd(product,'/compare/'+product.slug),faqLd(faq)]}/><Compare product={compareFields(product)} demo={demo} variants={variants} offers={productOffers.map(({store,title,type,bank,code})=>({store,title,type,bank:bank||'',code:code||''}))}/><ProductExtras product={product} related={rivals} budgets={budgets} faq={faq} offers={productOffers}/>{related.length>0&&<section className="compare-related"><h2 className="route-subheading">Similar Products</h2><ProductGrid products={related} headingLevel={3}/></section>}</RoutePage>;
}
