import {IndexIntro} from '../listing-prose';
import {pageMeta} from '../../lib/seo.mjs';
import Link from 'next/link';
import {ArrowRight,BadgeCheck,Heart,LineChart,Scale,Search,ShieldCheck,Sparkles,Zap} from '../icons';
import {catalog} from '../../lib/catalog';
import {RoutePage} from '../route-ui';

export const metadata=pageMeta({title:'About PriceVS – Independent Price Comparison for India',description:'PriceVS helps shoppers in India compare electronics and beauty prices across stores and buy at the right time.',path:'/about'});
export const revalidate=300;

const values=[
 [Scale,'Price first, always','Stores are ranked by listed price. A store never pays to appear higher on PriceVS.'],
 [ShieldCheck,'Trusted retailers only','We link to established Indian stores and authorised brand stores, so warranty and returns apply.'],
 [LineChart,'Context, not hype','Price history shows whether a “sale” is really a deal before you buy.'],
 [Heart,'Free for shoppers','PriceVS costs you nothing. Some store links earn us a small commission from the store.'],
];
const steps=[
 [Search,'We match products','Same model, variant and pack size, across every store we track.'],
 [Zap,'We compare prices','Listings are refreshed and sorted from lowest to highest price.'],
 [Heart,'You decide when to buy','Buy at the best price now, or save it to your wishlist and check back.'],
];

export default async function Page(){
 const {products}=await catalog();
 const stores=new Set(products.flatMap(product=>product.listings.map(listing=>listing.store))).size;
 const categories=new Set(products.map(product=>product.category)).size;
 return <RoutePage title="About PriceVS" description="We help shoppers in India pay less for electronics and beauty — by comparing every major store in one place and showing how prices change over time.">
  <section className="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
   <div>
    <h2 className="text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">The same phone, serum or headphones can cost thousands more at one store than another.</h2>
    <p className="mt-4 text-base leading-relaxed text-slate-600">PriceVS exists so you never have to open ten tabs to find out. We compare the same product across Amazon, Flipkart and Nykaa, and show you the store with the lowest listed price — plus the price history to judge whether today’s price is a good one.</p>
    <div className="mt-6 flex flex-wrap gap-3"><Link href="/" className="btn-blue">Start comparing <ArrowRight size={15}/></Link><Link href="/affiliate-disclosure" className="btn-outline">How we earn</Link></div>
   </div>
   <dl className="grid grid-cols-2 gap-4">
    {[[stores,'Stores compared'],[products.length,'Products tracked'],[categories,'Categories'],['₹0','Cost to you']].map(([value,label])=><div key={label} className="flex flex-col-reverse rounded-3xl border border-slate-200 bg-white p-6">
     <dt className="mt-1 text-sm font-semibold text-slate-500">{label}</dt>
     <dd className="num text-4xl text-brand">{value}</dd>
    </div>)}
   </dl>
  </section>

  <section className="mt-20">
   <h2 className="text-2xl font-extrabold tracking-tight md:text-3xl">From search to savings in three steps</h2>
   <ol className="mt-8 grid gap-5 md:grid-cols-3">{steps.map(([Icon,title,body],index)=><li key={title} className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-7">
    <span className="absolute right-6 top-4 text-6xl font-black text-slate-100">0{index+1}</span>
    <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-brand text-white"><Icon size={22}/></span>
    <h3 className="relative mt-4 text-lg font-bold">{title}</h3><p className="relative mt-1 text-sm text-slate-500">{body}</p>
   </li>)}</ol>
  </section>

  <section className="mt-20">
   <h2 className="text-2xl font-extrabold tracking-tight md:text-3xl">Our promises to you</h2>
   <ul className="mt-8 grid gap-5 sm:grid-cols-2">{values.map(([Icon,title,body])=><li key={title} className="flex gap-4 rounded-3xl border border-slate-200 bg-white p-6">
    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-indigo-50 text-brand"><Icon size={22}/></span>
    <span><h3 className="font-bold">{title}</h3><p className="mt-1 text-sm leading-relaxed text-slate-500">{body}</p></span>
   </li>)}</ul>
  </section>

  <section className="mt-20 grid gap-5 lg:grid-cols-2">
   <div className="rounded-3xl bg-[#0b1022] p-8 text-white">
    <h2 className="text-2xl font-extrabold">Phones, laptops, audio &amp; appliances</h2>
    <p className="mt-2 text-sm text-slate-300">Big-ticket buys where a few clicks can save thousands. We include bank offers and delivery details where stores share them.</p>
    <Link href="/category/electronics" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-ink hover:text-brand">Shop electronics <ArrowRight size={15}/></Link>
   </div>
   <div className="rounded-3xl bg-white p-8 ring-1 ring-slate-200">
    <h2 className="text-2xl font-extrabold">Makeup, skincare, grooming &amp; wellness</h2>
    <p className="mt-2 text-sm text-slate-600">Everyday essentials where prices swing week to week. We stick to trusted beauty retailers and brand stores.</p>
    <Link href="/category/beauty-care" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-strong">Shop beauty <ArrowRight size={15}/></Link>
   </div>
  </section>

  <section className="mt-20 flex flex-col items-start gap-4 rounded-3xl border border-slate-200 bg-white p-8 md:flex-row md:items-center md:justify-between">
   <div className="flex gap-4"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand"><BadgeCheck size={22}/></span><div><h2 className="text-lg font-bold">How PriceVS earns</h2><p className="mt-1 max-w-2xl text-sm text-slate-500">Some store links are affiliate links. If you buy through them, the store may pay us a small commission — your price stays the same, and it never changes how stores are ranked.</p></div></div>
   <Link href="/affiliate-disclosure" className="btn-outline shrink-0">Read our disclosure</Link>
  </section>
  {(()=>{
   const storeCount=new Set(products.flatMap(product=>product.listings.map(listing=>listing.store))).size;
   const brandCount=new Set(products.map(product=>product.brand).filter(Boolean)).size;
   const multi=products.filter(product=>product.listings.length>1);
   const gap=multi.length?Math.round(multi.reduce((sum,product)=>sum+product.listings.at(-1).price-product.listings[0].price,0)/multi.length):0;
   return products.length>0&&<IndexIntro heading="PriceVS in numbers">
    <p>{'Today PriceVS compares '+products.length+' products from '+brandCount+' brands across '+storeCount+' Indian stores. '+(multi.length?multi.length+' of them are sold by more than one store, and on those the gap between the cheapest and the costliest listing averages ₹'+gap.toLocaleString('en-IN')+'.':'')}</p>
    <p>Every product page shows each store’s current price, the lowest price we have recorded, a price-history chart and similar products you can compare side by side. Read <a href="/how-we-compare">how we compare prices</a> for the details of how listings are matched and sorted.</p>
   </IndexIntro>;
  })()}
 </RoutePage>;
}
