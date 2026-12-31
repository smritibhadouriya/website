import {ProductCardView} from './product-card-view';
import {departmentOf} from '../lib/browse.mjs';
import {money,offPercent} from '../lib/sample.mjs';
import {emi,unitPrice} from '../lib/product-details.mjs';

/** Compact row for ProductCardView (field order documented there). */
export function cardRow(product,{priceFor,note,showHighlights=false,headingLevel=3}={}){
 const [best,...others]=product.listings;
 const price=priceFor?priceFor(product):best.price;
 const off=offPercent(product);
 const highest=others.at(-1);
 const badge=off?'-'+off+'%':product.dropPercent?'↓ '+product.dropPercent+'%':'';
 const sub=unitPrice(product,price)?.label??'';
 const save=highest&&highest.price>best.price?highest.price-best.price:0;
 const tags=showHighlights&&product.highlights?.length?product.highlights.slice(0,2):0;
 return [product.slug,product.title,product.image,product.category,product.brand||product.category,departmentOf(product)==='beauty'?'beauty':'tech',badge,price,product.mrp||0,sub,best.store,product.listings.length,save,note||'',product.rating||0,product.reviews||0,tags,headingLevel===2?2:3,product.images?.[0]===product.image.replace(/\.jpg$/,'-b.jpg')?1:0];
}

/** Shared product tile for catalog listings. */
export function ProductCard({product,...options}){
 return <ProductCardView d={cardRow(product,options)}/>;
}
