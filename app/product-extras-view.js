'use client';
import Link from 'next/link';
import {ArrowRight,Minus,TrendingDown,TrendingUp} from './icons';
import {StoreBrand} from './store-brand';
import {CopyCode} from './copy-code';
import {money} from '../lib/sample.mjs';
import {duelSlug} from '../lib/seo.mjs';

// Product page sections below the price table. Client component so the RSC payload carries the small
// model from ProductExtras (app/product-extras.js) instead of a second copy of this HTML.
const Change=({label,change})=>{
 if(!change)return null;
 const down=change.amount<0,flat=change.amount===0;
 return <div className="rounded-2xl border border-slate-200 bg-white p-4">
  <p className="text-xs text-slate-500">{label}</p>
  <p className={'mt-1 flex items-center gap-1.5 text-lg font-extrabold '+(flat?'text-slate-700':down?'text-emerald-600':'text-rose-600')}>{flat?<Minus size={18}/>:down?<TrendingDown size={18}/>:<TrendingUp size={18}/>}{flat?'No change':(down?'−':'+')+money(Math.abs(change.amount))}</p>
  <p className="text-xs text-slate-500">{flat?'Same as before':(down?'Down ':'Up ')+Math.abs(change.percent)+'%'}</p>
 </div>;
};


export function ProductExtrasView({name,slug,updated,stats,perUnit,monthly,listings,mrp,specs,offers,related,budgets,faq}){
 const [best]=listings;
 const highest=listings.at(-1);
 return <div className="mt-12 grid min-w-0 grid-cols-1 gap-12">
  <section aria-labelledby="price-insights">
   <div className="flex flex-wrap items-baseline justify-between gap-2"><h2 id="price-insights" className="text-lg font-extrabold">{name} price insights</h2><p className="text-xs text-slate-500">{'Last updated '+updated}</p></div>
   <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
    <Change label="Last 7 days" change={stats?.week}/>
    <Change label={stats?.monthLabel??'Last 30 days'} change={stats?.month}/>
    {stats&&<div className="rounded-2xl border border-slate-200 bg-white p-4"><p className="text-xs text-slate-500">Lowest recorded</p><p className="mt-1 text-lg font-extrabold text-emerald-600">{money(stats.low.price)}</p><p className="text-xs text-slate-500">on {stats.low.day}</p></div>}
    {mrp>best.price?<div className="rounded-2xl border border-slate-200 bg-white p-4"><p className="text-xs text-slate-500">Saving on MRP</p><p className="mt-1 text-lg font-extrabold text-ink">{money(mrp-best.price)}</p><p className="text-xs text-slate-500">MRP {money(mrp)} · {Math.round(100*(mrp-best.price)/mrp)}% off</p></div>
     :<div className="rounded-2xl border border-slate-200 bg-white p-4"><p className="text-xs text-slate-500">Stores compared</p><p className="mt-1 text-lg font-extrabold text-ink">{listings.length}</p><p className="text-xs text-slate-500">Lowest at {best.store}</p></div>}
   </div>

   {stats&&<div className="mt-3 rounded-2xl border border-slate-200 bg-white p-5">
    <p className="text-sm font-bold text-ink">Where today’s price sits</p>
    <div className="relative mt-6 h-2 rounded-full bg-gradient-to-r from-emerald-400 via-amber-300 to-rose-400" role="img" aria-label={'Today’s price is at '+stats.position+'% of the recorded range, where 0% is the lowest price'}>
     <span className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white bg-ink shadow" style={{left:stats.position+'%'}}/>
     <span className="absolute -top-6 -translate-x-1/2 whitespace-nowrap text-xs font-bold text-ink" style={{left:Math.min(88,Math.max(12,stats.position))+'%'}}>Today {money(best.price)}</span>
    </div>
    <div className="mt-3 flex justify-between text-xs text-slate-500"><span>Low {money(stats.low.price)}</span><span>High {money(stats.high.price)}</span></div>
    <p className="mt-3 text-sm text-slate-600">{stats.position<=20?'Today’s price is close to the lowest we have recorded in the last '+stats.days+' days.':stats.position>=70?'Today’s price is near the top of its recent range. Waiting for a sale may save money.':'Today’s price is in the middle of its recent range.'}</p>
   </div>}

   <div className="mt-3 grid gap-3 md:grid-cols-2">
    {listings.length>1&&<div className="rounded-2xl border border-slate-200 bg-white p-5">
     <p className="text-sm font-bold text-ink">Price gap between stores</p>
     <ul className="mt-4 grid gap-3">{listings.map(listing=>{
      const extra=listing.price-best.price;
      const width=highest.price>best.price?18+82*extra/(highest.price-best.price):18;
      return <li key={listing.store} className="grid grid-cols-[7.5rem_1fr] items-center gap-3 text-xs">
       <StoreBrand store={listing.store}/>
       <span className="flex items-center gap-2"><span className={'h-2 rounded-full '+(extra===0?'bg-emerald-500':'bg-slate-300')} style={{width:width+'%'}}/><span className="shrink-0 font-semibold text-ink">{extra===0?money(listing.price)+' · lowest':'+'+money(extra)}</span></span>
      </li>;
     })}</ul>
    </div>}
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
     <p className="text-sm font-bold text-ink">More ways to look at the price</p>
     <dl className="mt-3 grid gap-3 text-sm">
      {perUnit&&<div className="flex justify-between gap-4"><dt className="text-slate-500">Price per unit</dt><dd className="font-bold text-ink">{perUnit.label}</dd></div>}
      {monthly&&<div className="flex justify-between gap-4"><dt className="text-slate-500">EMI estimate (12 months, 15% p.a.)</dt><dd className="font-bold text-ink">{money(monthly)}/month</dd></div>}
      {monthly&&<div className="flex justify-between gap-4"><dt className="text-slate-500">No‑cost EMI, if offered (6 months)</dt><dd className="font-bold text-ink">{money(Math.round(best.price/6))}/month</dd></div>}
      {listings.length>1&&<div className="flex justify-between gap-4"><dt className="text-slate-500">Average store price</dt><dd className="font-bold text-ink">{money(Math.round(listings.reduce((sum,listing)=>sum+listing.price,0)/listings.length))}</dd></div>}
      {stats&&<div className="flex justify-between gap-4"><dt className="text-slate-500">Highest recorded</dt><dd className="font-bold text-ink">{money(stats.high.price)} on {stats.high.day}</dd></div>}
     </dl>
     {monthly&&<p className="mt-3 text-xs text-slate-500">EMI figures are estimates. Interest, tenure and no‑cost EMI depend on your bank and the store.</p>}
    </div>
   </div>
  </section>

  {offers.length>0&&<section aria-labelledby="offers">
   <h2 id="offers" className="text-lg font-extrabold">Offers that may apply</h2>
   <p className="mt-1 text-sm text-slate-500">Bank and coupon offers at stores selling {name}. Check eligibility at checkout.</p>
   <ul className="mt-4 grid gap-3 md:grid-cols-2">{offers.map(offer=><li key={offer.store+offer.title} className="coupon-ticket flex flex-col gap-2 p-4">
    <div className="flex items-center justify-between gap-3"><StoreBrand store={offer.store}/><span className="chip">{offer.type==='bank'?(offer.bank||'Bank offer'):'Coupon'}</span></div>
    <p className="text-sm font-bold text-ink">{offer.title}</p>
    {offer.description&&<p className="text-xs text-slate-500">{offer.description}</p>}
    {offer.code&&<CopyCode code={offer.code}/>}
   </li>)}</ul>
  </section>}

  {specs.length>0&&<section aria-labelledby="specs">
   <h2 id="specs" className="text-lg font-extrabold">{name} specifications</h2>
   <div className="comparison-table-wrap mt-4 overflow-hidden"><table className="comparison-table w-full text-left"><tbody>{specs.map(([label,value])=><tr key={label}><th scope="row" className="w-2/5 font-semibold text-slate-500">{label}</th><td className="font-semibold text-ink">{value}</td></tr>)}</tbody></table></div>
  </section>}

  {related.length>0&&<section aria-labelledby="compare-with">
   <h2 id="compare-with" className="text-lg font-extrabold">Compare {name} with</h2>
   <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">{related.map(other=><li key={other.slug}><Link href={'/vs/'+duelSlug(slug,other.slug)} className="card lift flex h-full items-center gap-3 p-4">
    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-slate-50 p-1"><img src={other.image} alt={other.title} width="48" height="48" loading="lazy" className="max-h-full object-contain mix-blend-multiply"/></span>
    <span className="min-w-0"><span className="block text-xs font-bold uppercase tracking-wider text-brand">VS</span><span className="block truncate text-sm font-bold text-ink">{other.title.split(' (')[0]}</span><span className="text-xs text-slate-500">{money(other.price)}</span></span>
   </Link></li>)}</ul>
  </section>}

  {budgets.length>0&&<section aria-labelledby="budget-lists">
   <h2 id="budget-lists" className="text-lg font-extrabold">Featured in</h2>
   <div className="mt-4 flex flex-wrap gap-2">{budgets.map(page=><Link key={page.slug} href={'/best/'+page.slug} className="chip">{page.title} <ArrowRight size={13}/></Link>)}</div>
  </section>}

  <section aria-labelledby="product-faq" className="max-w-3xl">
   <h2 id="product-faq" className="text-lg font-extrabold">{name}: frequently asked questions</h2>
   <div className="faq-list mt-4">{faq.map(([question,answer],index)=><details key={question} open={index===0}><summary>{question}</summary><p>{answer}</p></details>)}</div>
  </section>
 </div>;
}
