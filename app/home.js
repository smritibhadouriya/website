import {SiteNav} from './site-nav';
import {Footer} from './footer';
import {HomeView} from './home-view';
import {cardRow} from './product-card';
import {beautyCategories,budgets,duelSlugs,techCategories} from './home-config';
import {departmentOf,departments,recentDrops} from '../lib/browse.mjs';
import {offPercent} from '../lib/sample.mjs';
import {monthYear} from '../lib/seo.mjs';
import {budgetPages} from '../lib/budgets.mjs';

export {faq} from './home-config';

// Server side of the home page: picks what to show and sends HomeView only that compact model.
const slim=(product,stores=4)=>product&&({slug:product.slug,title:product.title,image:product.image,rating:product.rating||0,reviews:product.reviews||0,mrp:product.mrp||0,listings:product.listings.slice(0,stores).map(({store,price})=>({store,price}))});

export default function Home({products,offers=[],demo,guides={}}){
 const bySlug=new Map(products.map(product=>[product.slug,product]));
 const changes=recentDrops(products);
 const featured=bySlug.get('iphone-16')??products.find(product=>product.listings.length>2)??products[0];
 const featuredDrop=changes.find(entry=>entry.product.slug===featured?.slug);
 const inDept=key=>product=>departmentOf(product)===key;
 const beautyProducts=products.filter(inDept('beauty'));
 const techProducts=products.filter(inDept('electronics'));
 const beautyPick=bySlug.get('minimalist-niacinamide')??beautyProducts[0];
 const multiStore=products.filter(product=>product.listings.length>1);
 const dealOfDay=[...multiStore].sort((a,b)=>(offPercent(b)??b.dropPercent??0)-(offPercent(a)??a.dropPercent??0))[0];
 const ranked=[...changes.map(({product})=>product),...products.filter(item=>!changes.some(({product})=>product.slug===item.slug))];
 const queues=[ranked.filter(inDept('electronics')),ranked.filter(inDept('beauty'))];
 const mixed=[];
 while(queues.some(queue=>queue.length))for(const queue of queues)if(queue.length)mixed.push(queue.shift());
 const topTech=[...techProducts].sort((a,b)=>(b.rating??0)-(a.rating??0)||(b.reviews??0)-(a.reviews??0)).slice(0,4);
 const beautySteals=[...beautyProducts].sort((a,b)=>a.listings[0].price-b.listings[0].price).slice(0,4);
 const duels=duelSlugs.map(pair=>pair.map(slug=>bySlug.get(slug))).filter(pair=>pair.every(Boolean));
 const storeNames=[...new Set(products.flatMap(item=>item.listings.map(listing=>listing.store)))];
 const gaps=multiStore.map(product=>product.listings.at(-1).price-product.listings[0].price);
 const stats={stores:storeNames.length,products:products.length,gap:gaps.length?Math.round(gaps.reduce((sum,value)=>sum+value,0)/gaps.length):0};
 const deptStores=new Set(storeNames);
 // Each product once, tagged with the tabs it appears in (see FilterTabs).
 const dealTabs=(()=>{
  const lists={all:mixed.slice(0,8),electronics:ranked.filter(inDept('electronics')).slice(0,8),beauty:ranked.filter(inDept('beauty')).slice(0,8)};
  const rows=new Map();
  for(const [key,list] of Object.entries(lists))for(const product of list){if(!rows.has(product.slug))rows.set(product.slug,{product,keys:[]});rows.get(product.slug).keys.push(key);}
  return [...rows.values()].map(({product,keys})=>[keys.join(' '),cardRow(product)]);
 })();
 const catCount={},catMin={};
 for(const product of products){catCount[product.category]=(catCount[product.category]||0)+1;catMin[product.category]=Math.min(catMin[product.category]??Infinity,product.listings[0].price);}
 const deptPool=items=>products.filter(product=>items.some(([,,key])=>key===product.category));
 const deptInfo=items=>{const pool=deptPool(items);return [pool.filter(product=>product.image).slice(0,3).map(product=>product.image),pool.length?Math.min(...pool.map(product=>product.listings[0].price)):null];};
 const [techImages,techFrom]=deptInfo(techCategories),[beautyImages,beautyFrom]=deptInfo(beautyCategories);
 // Each budget card shows a different product, preferring clean cut-out photos; empty tiers are dropped.
 const budgetData=Object.fromEntries(Object.entries(budgets).map(([dept,rows])=>{const used=new Set();return [dept,rows.map(([amount,label,show=[]])=>{
  const pool=products.filter(product=>departments[dept].keys.includes(product.category)&&product.listings[0].price<=amount);
  // The card's own categories first, then clean cut-out photos, then the priciest product that fits.
  const ranked=[...pool].filter(product=>product.image).sort((a,b)=>(show.includes(b.category)?1:0)-(show.includes(a.category)?1:0)||(b.photo?1:0)-(a.photo?1:0)||b.listings[0].price-a.listings[0].price);
  const sample=ranked.find(product=>!used.has(product.image))??ranked[0];
  if(sample)used.add(sample.image);
  return [amount,label,pool.length,sample?.image||''];
 }).filter(row=>row[2]>0)];}));
 const model={
  demo:!!demo,featured:slim(featured),featuredDrop:featuredDrop?{amount:featuredDrop.amount}:null,beautyPick:slim(beautyPick,1),stats,storeNames,
  catCount,catMin,deptImages:{tech:techImages,beauty:beautyImages},deptFrom:{tech:techFrom,beauty:beautyFrom},
  dealOfDay:slim(dealOfDay),dealOff:dealOfDay?offPercent(dealOfDay):null,
  tabCounts:[products.length,techProducts.length,beautyProducts.length],dealTabs,
  changes:changes.slice(0,8).map(({product,amount,price})=>({product:{slug:product.slug,title:product.title,image:product.image},amount,price})),
  topTech:topTech.map(product=>cardRow(product,{showHighlights:true})),beautySteals:beautySteals.map(product=>cardRow(product)),
  budgetData,duels:duels.map(pair=>pair.map(product=>slim(product,1))),
  couponOffers:offers.filter(offer=>offer.type!=='sale'&&deptStores.has(offer.store)).slice(0,4).map(({store,title,description,code,type})=>({store,title,description:description||'',code:code||'',type})),
  guideCards:Object.keys(guides).filter(slug=>guides[slug].image).slice(0,4).map(slug=>({slug,image:guides[slug].image,category:guides[slug].category,title:guides[slug].title,intro:guides[slug].intro})),
  recentPool:products.map(({slug,title,image,listings})=>({slug,title,image,price:listings[0].price})),
  budgetLinks:budgetPages(products).slice(0,8).map(page=>[page.slug,page.title]),
  guideLinks:Object.keys(guides).slice(0,4).map(slug=>[slug,guides[slug].title]),
  month:monthYear(),
 };
 return <>
  <SiteNav/>
  <HomeView m={model}/>
  <Footer/>
 </>;
}
