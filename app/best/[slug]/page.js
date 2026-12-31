import {RankedList} from '../../ranked-list';
import {ListingProse} from '../../listing-prose';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {ArrowRight,Trophy} from '../../icons';
import {catalog} from '../../../lib/catalog';
import {budgetPages,findBudgetPage} from '../../../lib/budgets.mjs';
import {liteProduct} from '../../../lib/product-details.mjs';
import {categories,toSlug} from '../../../lib/browse.mjs';
import {money,offPercent} from '../../../lib/sample.mjs';
import {faqLd,itemListLd,monthYear,pageMeta} from '../../../lib/seo.mjs';
import {RoutePage} from '../../route-ui';
import {Rating,StoreBrand} from '../../store-brand';
import {CompareToggle} from '../../compare-tray';
import {JsonLd} from '../../json-ld';

export const revalidate=300;

export async function generateStaticParams(){
 const {products}=await catalog();
 return budgetPages(products).map(({slug})=>({slug}));
}

export async function generateMetadata({params}){
 const {slug}=await params;
 const {products}=await catalog();
 const page=findBudgetPage(products,slug);
 if(!page)return {};
 const [top]=page.items;
 return pageMeta({
  title:page.title+' in India ('+monthYear()+')',
  description:'Top '+page.items.length+' '+page.noun.toLowerCase()+' under ₹'+page.amount.toLocaleString('en-IN')+', ranked by ratings and compared across Indian stores. Best pick: '+top.title+' at '+money(top.listings[0].price)+'.',
  path:'/best/'+slug,
  image:top.image,
 });
}

const today=()=>new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Kolkata'}).format(new Date());

export default async function Page({params}){
 const {slug}=await params;
 const {products,demo}=await catalog();
 const page=findBudgetPage(products,slug);
 if(!page)notFound();
 const {items,noun,amount,key,label}=page;
 const budget='₹'+amount.toLocaleString('en-IN');
 const lower=noun.toLowerCase();
 const [top,second]=items;
 const cheapest=[...items].sort((a,b)=>a.listings[0].price-b.listings[0].price)[0];
 const storeWins=Object.entries(items.reduce((count,item)=>({...count,[item.listings[0].store]:(count[item.listings[0].store]??0)+1}),{})).sort((a,b)=>b[1]-a[1]);
 const siblings=budgetPages(products).filter(other=>other.key===key&&other.slug!==slug);
 const categoryKey=categories.find(row=>row[1]===key)?.[1];
 const faq=[
  ['Which is the best '+lower.replace(/s$/,'')+' under '+budget+' in India?',top.title+' is our top pick'+(top.rating?', rated '+top.rating+'★'+(top.reviews?' by '+top.reviews.toLocaleString('en-IN')+' buyers':''):'')+', and it is listed from '+money(top.listings[0].price)+' at '+top.listings[0].store+'.'+(second?' '+second.title+' is a strong alternative at '+money(second.listings[0].price)+'.':'')],
  ['What is the cheapest '+lower.replace(/s$/,'')+' under '+budget+'?','The most affordable option right now is '+cheapest.title+' at '+money(cheapest.listings[0].price)+' on '+cheapest.listings[0].store+'.'],
  ['Where can I buy '+lower+' under '+budget+' at the lowest price?',storeWins.map(([store,count])=>store+' has the lowest price on '+count+' of these '+lower).join('; ')+'. Prices change often, so check each product page before you buy.'],
  ['How are these '+lower+' ranked?','We rank products by buyer rating and number of reviews, then by price. Stores never pay to be listed higher. Every price is the lowest listed price across the stores we compare.'],
 ];
 return <RoutePage title={page.title} crumb={page.title} section={{label:'Best by budget',href:'/best'}} description={'The best '+lower+' you can buy under '+budget+' in India, ranked by ratings and compared across every major store. Prices updated '+today()+'.'} demo={demo}>
  <section aria-labelledby="glance" className="comparison-table-wrap mb-10 overflow-x-auto">
   <h2 id="glance" className="sr-only">At a glance</h2>
   <table className="comparison-table w-full min-w-[560px] text-left">
    <thead><tr><th scope="col">#</th><th scope="col">{label}</th><th scope="col">Rating</th><th scope="col">Lowest price</th><th scope="col">Store</th></tr></thead>
    <tbody>{items.map((item,index)=><tr key={item.slug}><td className="font-bold">{index+1}</td><td><Link href={'/compare/'+item.slug} className="font-semibold text-ink hover:text-brand">{item.title}</Link></td><td>{item.rating?item.rating.toFixed(1)+' ★':'—'}</td><td className="font-bold">{money(item.listings[0].price)}</td><td>{item.listings[0].store}</td></tr>)}</tbody>
   </table>
  </section>

  <RankedList rows={items.map(item=>[item.slug,item.title,item.image,item.category,item.rating||0,item.reviews||0,item.highlights||[],item.listings.length,item.listings.at(-1).price-item.listings[0].price,item.listings[0].price,item.mrp||0,offPercent(item)||0,item.listings[0].store])}/>

  <section className="route-prose mt-12">
   <h2>How to choose {lower} under {budget}</h2>
   <p>Under {budget}, the {items.length} {lower} on this list are the best-rated options we compare across {new Set(items.flatMap(item=>item.listings.map(listing=>listing.store))).size} Indian stores. Start with the top pick if you want the safest choice, or the cheapest option if price matters most. Open any product to see every store’s price and its price history, so you know whether today’s price is a genuine deal.</p>
   <p>Bank card offers and coupons can lower the price further at checkout. See <Link href="/deals-and-coupons" className="text-brand">today’s coupons and bank offers</Link> before you buy.</p>
  </section>

  <section className="mt-12 max-w-3xl">
   <h2 className="text-lg font-extrabold">Frequently asked questions</h2>
   <div className="faq-list mt-4">{faq.map(([question,answer],index)=><details key={question} open={index===0}><summary>{question}</summary><p>{answer}</p></details>)}</div>
  </section>

  {(siblings.length>0||categoryKey)&&<nav aria-label="More budgets" className="mt-12">
   <h2 className="text-lg font-extrabold">More {lower} by budget</h2>
   <div className="mt-4 flex flex-wrap gap-2">
    {siblings.map(other=><Link key={other.slug} href={'/best/'+other.slug} className="chip hover:border-brand">{other.title}</Link>)}
    {categoryKey&&<Link href={'/category/'+toSlug(categoryKey)} className="chip hover:border-brand">All {label.toLowerCase()} prices</Link>}
   </div>
  </nav>}
  <ListingProse name={page.title} items={items} kind="budget" heading={'About these '+lower+' under '+budget}/>
  <JsonLd data={[itemListLd(items,page.title),faqLd(faq)]}/>
 </RoutePage>;
}
