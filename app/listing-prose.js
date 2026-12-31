import Link from 'next/link';
import {categories,toSlug} from '../lib/browse.mjs';
import {money} from '../lib/sample.mjs';

const list=items=>items.length<2?items.join(''):items.slice(0,-1).join(', ')+' and '+items.at(-1);
const plural=(count,word)=>count+' '+word+(count===1?'':'s');

// Facts-based summary for listing pages (brand, store, sale, budget, index pages). Every sentence
// comes from the catalog, so each page gets its own useful text instead of boilerplate.
export function ListingProse({name,items,kind='generic',heading}){
 if(!items?.length)return null;
 const prices=items.map(item=>item.listings[0].price);
 const cheapest=items[prices.indexOf(Math.min(...prices))];
 const priciest=items[prices.indexOf(Math.max(...prices))];
 const stores=[...new Set(items.flatMap(item=>item.listings.map(listing=>listing.store)))];
 const wins=new Map();
 for(const item of items)wins.set(item.listings[0].store,(wins.get(item.listings[0].store)||0)+1);
 const [topStore,topWins]=[...wins].sort((a,b)=>b[1]-a[1])[0];
 const multi=items.filter(item=>item.listings.length>1).map(item=>({item,gap:item.listings.at(-1).price-item.listings[0].price}));
 const avgGap=multi.length?Math.round(multi.reduce((sum,row)=>sum+row.gap,0)/multi.length):0;
 const biggest=[...multi].sort((a,b)=>b.gap-a.gap)[0];
 const groups=categories.map(([label,key])=>[label,key,items.filter(item=>item.category===key).length]).filter(row=>row[2]>0);
 const brandCounts=new Map();
 for(const item of items)if(item.brand)brandCounts.set(item.brand,(brandCounts.get(item.brand)||0)+1);
 const brands=[...brandCounts].sort((x,y)=>y[1]-x[1]||x[0].localeCompare(y[0])).slice(0,10);
 const short=title=>title.split(' (')[0];
 const tips={
  brand:'Check the exact model and variant before you buy: storage, colour, pack size and model year all change the price, and stores sometimes list older stock under the same name.',
  store:'A store is not always cheapest for everything it sells. Open any product to see whether another store has it for less, and check delivery charges and the return window before you pay.',
  sale:'Sale prices are compared with every store’s current price, not just the store running the sale, so you can see whether the discount is real or the product is cheaper elsewhere.',
  budget:'Products are picked by rating and lowest current price. Prices move often, so open a product to see its price history before you decide.',
  guide:'Use the guide above to decide what matters for you, then open a product to compare every store’s price, check its price history and see similar models side by side.',
  generic:'Prices change often. Open any product to see every store’s current price and its price history before you buy.',
 };
 return <section className="listing-prose" aria-labelledby="listing-prose-title">
  <h2 id="listing-prose-title">{heading||name+' prices in India: quick facts'}</h2>
  <p>{'PriceVS compares '+(kind==='guide'?'these '+plural(items.length,'product'):plural(items.length,'product')+' '+(kind==='store'?'sold by ':kind==='brand'?'from ':'in ')+name)+' across '+plural(stores.length,'store')+': '}{stores.slice(0,6).map((store,index,shown)=><span key={store}>{index?(index===shown.length-1?' and ':', '):''}<Link href={'/store/'+toSlug(store)}>{store}</Link></span>)}{(stores.length>6?' and more':'')+'. '}
   {items.length>1?'Current prices range from '+money(Math.min(...prices))+' for the '+short(cheapest.title)+' to '+money(Math.max(...prices))+' for the '+short(priciest.title)+'.':'The lowest current price is '+money(prices[0])+' at '+cheapest.listings[0].store+'.'}</p>
  {multi.length>0&&<p>{'On '+plural(multi.length,'product')+' listed by more than one store, the gap between the cheapest and the costliest listing averages '+money(avgGap)+'. '}
   {biggest&&biggest.gap>0&&<>{'The biggest gap is on the '}<Link href={'/compare/'+biggest.item.slug}>{short(biggest.item.title)}</Link>{': '+biggest.item.listings[0].store+' is '+money(biggest.gap)+' cheaper than '+biggest.item.listings.at(-1).store+'. '}</>}
   {kind!=='store'&&items.length>1&&topStore+' has the lowest price on '+topWins+' of these '+items.length+' products.'}</p>}
  {kind!=='brand'&&brands.length>1&&<p>{'By brand: '}{brands.map(([brand,count],index)=><span key={brand}>{index?', ':''}<Link href={'/brand/'+toSlug(brand)}>{brand}</Link>{' ('+count+')'}</span>)}{'.'}</p>}
  {groups.length>1&&<p>{'By category: '}{groups.map(([label,key,count],index)=><span key={key}>{index?', ':''}<Link href={'/category/'+toSlug(key)}>{label}</Link>{' ('+count+')'}</span>)}{'.'}</p>}
  <p>{tips[kind]||tips.generic}</p>
 </section>;
}

// Hand-written intro for index pages (category, brand, store and budget directories).
export function IndexIntro({heading,children}){
 return <section className="listing-prose" aria-labelledby="index-intro-title"><h2 id="index-intro-title">{heading}</h2>{children}</section>;
}
