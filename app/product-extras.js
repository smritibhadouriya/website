import {ProductExtrasView} from './product-extras-view';
import {emi,historyStats,unitPrice} from '../lib/product-details.mjs';
import {money} from '../lib/sample.mjs';

const dateLabel=day=>new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',year:'numeric',timeZone:'Asia/Kolkata'}).format(day?new Date(day):new Date());

/** Questions and answers about one product, used for both the visible FAQ and FAQPage data. */
export function productFaq(product){
 const name=product.title.split(' (')[0];
 const [best]=product.listings;
 const highest=product.listings.at(-1);
 const prices=product.history?.map(entry=>entry.price)??[];
 const low=prices.length?Math.min(...prices):null;
 const near=low&&best.price<=low*1.03;
 return [
  ['What is the lowest price of '+name+' in India?','The lowest price of '+product.title+' today is '+money(best.price)+' at '+best.store+'.'+(product.listings.length>1?' That is '+money(highest.price-best.price)+' less than the highest listed price ('+money(highest.price)+' at '+highest.store+').':'')],
  ['Which store sells '+name+' at the cheapest price?',best.store+' currently has the cheapest listed price. We compare '+product.listings.length+' '+(product.listings.length===1?'store':'stores')+': '+product.listings.map(listing=>listing.store+' ('+money(listing.price)+')').join(', ')+'.'],
  ...(low?[['Is this a good time to buy '+name+'?',near?'Yes. Today’s price is within 3% of the lowest price we recorded ('+money(low)+') over the last '+prices.length+' days.':'Today’s price is above the lowest price we recorded ('+money(low)+') over the last '+prices.length+' days. If you can wait, save it to your wishlist and check back.']]:[]),
  ...(product.mrp>best.price?[['How much discount is available on '+name+'?','The MRP of '+name+' is '+money(product.mrp)+'. At '+money(best.price)+' you save '+money(product.mrp-best.price)+' ('+Math.round(100*(product.mrp-best.price)/product.mrp)+'% off). Bank offers and coupons may reduce the price further at checkout.']]:[]),
  ['Are the prices on PriceVS updated?','Yes. Prices are checked regularly, and each product shows the date its price was last checked. Delivery charges, stock and card offers can still change at checkout, so confirm the final price on the store’s website.'],
 ];
}

export function ProductExtras({product,related,budgets,faq,offers=[]}){
 const [best]=product.listings;
 const stats=historyStats(product);
 return <ProductExtrasView
  name={product.title.split(' (')[0]} slug={product.slug} updated={dateLabel(stats?.updated)} stats={stats}
  perUnit={unitPrice(product)} monthly={best.price>=3000?emi(best.price):null}
  listings={product.listings.map(({store,price})=>({store,price}))} mrp={product.mrp||0} specs={product.specs??[]}
  offers={offers.map(({store,title,description,code,type,bank})=>({store,title,type,description:description||'',code:code||'',bank:bank||''}))}
  related={related.map(other=>({slug:other.slug,title:other.title,image:other.image,price:other.listings[0].price}))}
  budgets={budgets.map(page=>({slug:page.slug,title:page.title}))} faq={faq}/>;
}
