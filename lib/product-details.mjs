// Derived price details shown on product, compare and listing pages.
import {money} from './sample.mjs';

const unitCategories=['Beauty & Grooming','Fitness & Nutrition'];
const units={ml:['ml',10,'10 ml'],l:['ml',1000,null],g:['g',10,'10 g'],gm:['g',10,'10 g'],kg:['g',1000,null],count:['unit',1,'unit'],pcs:['unit',1,'unit'],tablets:['unit',1,'unit'],capsules:['unit',1,'unit']};

/** Pack size parsed from the specs or title, e.g. "30 ml" or "60 count". */
export function packSize(product){
 const text=[product.title,...(product.specs??[]).filter(([label])=>/size|pack|quantity/i.test(label)).map(([,value])=>value)].join(' ');
 const match=text.match(/(\d+(?:\.\d+)?)\s?(ml|l|g|gm|kg|count|pcs|tablets|capsules)\b/i);
 if(!match)return null;
 const [base,factor]=units[match[2].toLowerCase()];
 return {amount:Number(match[1])*factor,base};
}

/** Price per 10 ml, per 10 g or per unit, for beauty and wellness products. */
export function unitPrice(product,price=product.listings[0]?.price){
 if(!unitCategories.includes(product.category))return null;
 const pack=packSize(product);
 if(!pack||!pack.amount)return null;
 const per=pack.base==='unit'?1:10;
 const value=price/pack.amount*per;
 return {value,label:(value<10?'₹'+value.toFixed(2):money(Math.round(value)))+' per '+(pack.base==='unit'?'unit':per+' '+pack.base)};
}

/** Standard reducing-balance EMI. */
export function emi(price,months=12,annualRate=15){
 const rate=annualRate/1200;
 return Math.round(price*rate*(1+rate)**months/((1+rate)**months-1));
}

const dayLabel=day=>new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',timeZone:'Asia/Kolkata'}).format(new Date(day));

/** Trend, recorded range and today's position within it. */
export function historyStats(product){
 const history=product.history??[];
 const current=product.listings[0]?.price;
 if(history.length<2||!current)return null;
 const at=daysAgo=>history[Math.max(0,history.length-1-daysAgo)]?.price;
 const change=daysAgo=>{const past=at(daysAgo);return past?{amount:current-past,percent:Math.round(1000*(current-past)/past)/10}:null;};
 const low=history.reduce((best,entry)=>entry.price<best.price?entry:best);
 const high=history.reduce((best,entry)=>entry.price>best.price?entry:best);
 const span=high.price-low.price;
 return {
  days:history.length,
  week:change(7),month:change(Math.min(30,history.length-1)),monthLabel:history.length>=30?'Last 30 days':'Last '+(history.length-1)+' days',
  low:{price:low.price,day:dayLabel(low.day)},high:{price:high.price,day:dayLabel(high.day)},
  position:span>0?Math.min(100,Math.max(0,Math.round(100*(current-low.price)/span))):0,
  updated:history.at(-1).day,
 };
}

const techWords=/mobile|smartphone|phone|electronic|laptop|appliance|\btv|headphone|speaker|tablet|audio/i;
const beautyWords=/makeup|skincare|beauty|grooming|cosmetic|fragrance|wellness/i;
const beautyCategories=['Beauty & Grooming','Fitness & Nutrition'];

/** Smallest order value an offer mentions, e.g. "Min. purchase ₹5,000". */
const minimumSpend=offer=>{const match=(offer.description??'').match(/(?:min\.?(?:imum)?\s*(?:purchase|spend|order)|orders? over)\s*₹\s?([\d,]+)/i);return match?Number(match[1].replace(/,/g,'')):0;};

/** Offers at stores selling this product, skipping ones aimed at the other department
 *  and bank offers whose minimum purchase is above the product's price there. */
export function offersFor(product,offers){
 const prices=new Map(product.listings.map(listing=>[listing.store,listing.price]));
 const beauty=beautyCategories.includes(product.category);
 return offers.filter(offer=>{
  if(offer.type==='sale'||!prices.has(offer.store))return false;
  const text=offer.title+' '+(offer.description??'');
  const tech=techWords.test(text),forBeauty=beautyWords.test(text);
  if(beauty&&tech&&!forBeauty)return false;
  if(!beauty&&forBeauty&&!tech)return false;
  if(offer.type==='bank'&&minimumSpend(offer)>prices.get(offer.store))return false;
  return true;
 }).slice(0,4);
}

/** The few fields the save and compare buttons need. Passing whole products to client
 *  components would copy their price history into every page's HTML. */
export const liteProduct=({slug,title,image,category,listings})=>({slug,title,image,category,listings:listings.slice(0,1).map(({store,price})=>({store,price}))});
