'use client';
import {toSlug} from '../lib/browse.mjs';
import {useEffect,useState} from 'react';
import dynamic from 'next/dynamic';
import {ArrowRight,BadgeCheck,Check,ExternalLink,Heart,LineChart,Share2,ShieldCheck,Tag,ThumbsUp,Timer,TrendingDown,Truck} from './icons';
import {CheckoutEstimate,CheckoutTerms} from './shopping-tools';
import {CompareToggle} from './compare-tray';
import {Rating,StoreBrand} from './store-brand';
import {rememberView,useWatchlist} from './hooks';
import {go,money,offPercent} from '../lib/sample.mjs';

// Every product is compared on these stores. A store without a checked price gets a search link, never a guessed price.
const storeSearch={Amazon:'https://www.amazon.in/s?k=',Flipkart:'https://www.flipkart.com/search?q=',Nykaa:'https://www.nykaa.com/search/result/?q='};
export function uncheckedStores(product){
 const main=product.category==='Beauty & Grooming'?['Amazon','Flipkart','Nykaa']:['Amazon','Flipkart'];
 return main.filter(store=>!product.listings.some(listing=>listing.store===store)).map(store=>({store,url:storeSearch[store]+encodeURIComponent(product.title)}));
}

// chart.js is only needed for the price-history chart, so it loads after the page.
const Sparkline=dynamic(()=>import('./sparkline'),{ssr:false,loading:()=><div className="chart animate-pulse rounded-xl bg-slate-100"/>});

export function Compare({product,demo,variants=[],offers=[]}){
 const [shareStatus,setShareStatus]=useState('');
 const [range,setRange]=useState(90);
 const [activePhoto,setActivePhoto]=useState(0);
 const {watchlist,toggleWatch}=useWatchlist();
 useEffect(()=>{ if(product) rememberView(product.slug); },[product]);
 if(!product)return null;
 const best=product.listings[0];
 const highest=product.listings.at(-1);
 const off=offPercent(product);
 // What each store costs after its bank/coupon discount and delivery charge, cheapest first.
 const effective=product.listings.map(listing=>({store:listing.store,price:listing.price,pay:listing.price+(listing.shipping||0)-(listing.discount||0)})).sort((a,b)=>a.pay-b.pay)[0];
 const extra=effective&&effective.pay<best.price?best.price-effective.pay:0;
 const saved=watchlist.includes(product.slug);
 const cutoff=new Date(Date.now()-(range-1)*86400000).toISOString().slice(0,10);
 const history=product.history.filter(entry=>entry.day>=cutoff);
 const prices=history.map(entry=>entry.price);
 const low=history.length>=2?Math.min(...prices):null;
 const high=history.length>=2?Math.max(...prices):null;
 const average=history.length>=2?Math.round(prices.reduce((sum,price)=>sum+price,0)/prices.length):null;
 const nearLow=low!==null&&best.price<=low*1.03;
 const photos=[product.image,...(product.images??[])];
 const unchecked=uncheckedStores(product);
 const storeTotal=product.listings.length+unchecked.length;
 async function share(){
  const url=new URL('/compare/'+product.slug,window.location.origin).href;
  const text=product.title+' — '+(demo?'sample price ':'from ')+money(best.price)+' at '+best.store;
  setShareStatus('');
  try{
   if(navigator.share) await navigator.share({title:product.title,text,url});
   else{ await navigator.clipboard.writeText(text+'\n'+url); setShareStatus('Deal link copied.'); }
  }catch(error){
   if(error.name!=='AbortError') setShareStatus('Could not share. Copy the address from your browser.');
  }
 }
 return <article className="pdp">
  <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-12">
   <figure className="pdp-gallery">
    <div className="pdp-stage">
     
     <img src={photos[activePhoto]??photos[0]} alt={product.title} width="480" height="480" fetchPriority="high" decoding="async"/>
    </div>
    {photos.length>1&&<div className="mt-3 flex flex-wrap gap-2" aria-label="Product images">{photos.map((photo,index)=><button key={photo} aria-label={'View product image '+(index+1)} aria-pressed={activePhoto===index} onClick={()=>setActivePhoto(index)} className={'grid h-16 w-16 place-items-center rounded-xl border bg-white p-1.5 transition '+(activePhoto===index?'border-brand ring-2 ring-brand/20':'border-slate-200 hover:border-slate-300')}><img src={photo} alt={product.title+' image '+(index+1)} width="64" height="64" loading="lazy" className="max-h-full object-contain"/></button>)}</div>}
   </figure>

   <div className="min-w-0">
    <p className="text-sm font-semibold text-slate-500">{product.brand?<a href={'/brand/'+toSlug(product.brand)} className="hover:text-brand">{product.brand}</a>:product.category}</p>
    <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-ink">{product.title}</h1>
    <div className="mt-3 flex flex-wrap items-center gap-3"><Rating product={product}/>{product.listings.length>1&&<span className="text-xs text-slate-500">Compared across {product.listings.length} stores</span>}</div>

    <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
     <p className="text-xs text-slate-500">{demo?'Sample lowest price':'Lowest price today'}</p>
     <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <strong className="num text-3xl text-ink">{money(best.price)}</strong>
      {product.mrp>best.price&&<s className="num text-sm text-slate-400">{money(product.mrp)}</s>}
      {off&&<span className="num text-sm text-brand">{off}% off</span>}
     </div>
     <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-600">at <StoreBrand store={best.store}/>{highest.price>best.price&&<span className="text-xs font-semibold text-emerald-700">· {money(highest.price-best.price)} less than {highest.store}</span>}</p>
     <div className="mt-5 flex flex-wrap gap-2">
      <a className="btn-orange w-full py-3.5 sm:w-auto sm:px-8" href={go(product.slug,best.store)} target="_blank" rel="sponsored noopener">Buy at {best.store} <ExternalLink size={16}/></a>
      <button type="button" onClick={()=>toggleWatch(product)} aria-pressed={saved} className={'btn-outline py-3.5 '+(saved?'border-brand bg-brand-soft text-brand':'')}><Heart size={17} fill={saved?'currentColor':'none'}/>{saved?'Saved':'Save'}</button>
      <CompareToggle product={product} variant="button"/>
      <button type="button" onClick={share} className="btn-outline py-3.5"><Share2 size={17}/>Share</button>
     </div>
     {shareStatus&&<span className="mt-2 block text-xs text-slate-500" role="status">{shareStatus}</span>}
    </div>

    {variants.length>1&&<nav className="mt-4 flex flex-wrap gap-2" aria-label="Product variants">{variants.map(variant=><a className={'chip '+(variant.slug===product.slug?'chip-on':'')} key={variant.slug} href={'/compare/'+variant.slug} aria-current={variant.slug===product.slug?'page':undefined}>{variant.variantLabel||variant.title}</a>)}</nav>}

    {(extra>0||offers.length>0)&&<section className="pdp-box pdp-offers" aria-labelledby="top-offers">
     <div className="pdp-box-head"><h2 id="top-offers"><Tag size={16}/>Offers &amp; effective price</h2>{offers.length>0&&<a href="#offers">All offers <ArrowRight size={13}/></a>}</div>
     {extra>0&&<p className="pdp-eff">Pay as low as <b>{money(effective.pay)}</b> at <StoreBrand store={effective.store}/><span>with bank or coupon offer · {money(extra)} less than the listed lowest price</span></p>}
     {offers.length>0&&<ul className="pdp-offer-list">{offers.slice(0,3).map(offer=><li key={offer.store+offer.title}><StoreBrand store={offer.store}/><span><b>{offer.title}</b><small>{offer.type==='bank'?(offer.bank||'Bank offer'):'Coupon'}</small></span>{offer.code&&<code>{offer.code}</code>}</li>)}</ul>}
    </section>}

    {storeTotal>1&&<section className="pdp-box" aria-labelledby="top-stores">
     <div className="pdp-box-head"><h2 id="top-stores">Price at other stores</h2><a href="#prices">All {storeTotal} stores <ArrowRight size={13}/></a></div>
     <ul className="pdp-store-list">
      {product.listings.slice(1,4).map(listing=><li key={listing.store}><StoreBrand store={listing.store}/><b className="num">{money(listing.price)}</b><small className="num">+{money(listing.price-best.price)}</small><a href={go(product.slug,listing.store)} target="_blank" rel="sponsored noopener" aria-label={'Go to '+listing.store}>Go <ExternalLink size={12}/></a></li>)}
      {unchecked.map(({store,url})=><li key={store} className="is-unchecked"><StoreBrand store={store}/><small>Price not checked yet</small><a href={url} target="_blank" rel="nofollow noopener" aria-label={'Search '+product.title+' on '+store}>Search <ExternalLink size={12}/></a></li>)}
     </ul>
    </section>}


    <div className={'mt-4 flex gap-3 rounded-2xl p-4 '+(low===null||!nearLow?'bg-slate-50':'bg-emerald-50')}>
     <span className={'grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white '+(low===null?'bg-slate-400':nearLow?'bg-emerald-600':'bg-brand')}>{nearLow?<ThumbsUp size={19}/>:<Timer size={19}/>}</span>
     <div><p className="text-sm font-bold text-ink">{low===null?'Not enough history yet':nearLow?'Good time to buy':'Consider waiting'}</p>
      <p className="text-sm text-slate-600">{low===null?'Save it to your wishlist and check back soon.':nearLow?'Today’s price is within 3% of the lowest price recorded in the last '+range+' days.':'The recorded '+range+'-day low was '+money(low)+'. Save it to your wishlist and check back.'}</p></div>
    </div>

    {product.highlights?.length>0&&<section className="mt-6"><h2 className="text-sm font-bold text-ink">Key highlights</h2><ul className="mt-2 grid gap-2 sm:grid-cols-2">{product.highlights.map(item=><li key={item} className="flex items-start gap-2 text-sm text-slate-600"><Check size={16} className="mt-1 shrink-0 text-emerald-600"/>{item}</li>)}</ul></section>}

    <ul className="mt-6 grid grid-cols-3 gap-2 text-center text-xs text-slate-600">
     <li className="rounded-xl border border-slate-200 p-3"><ShieldCheck size={18} className="mx-auto mb-1 text-brand"/>Established stores</li>
     <li className="rounded-xl border border-slate-200 p-3"><Truck size={18} className="mx-auto mb-1 text-brand"/>Store delivery &amp; returns</li>
     <li className="rounded-xl border border-slate-200 p-3"><BadgeCheck size={18} className="mx-auto mb-1 text-brand"/>No extra cost to you</li>
    </ul>
   </div>
  </div>

  <section className="mt-16" id="prices">
   <div className="mb-5 flex flex-wrap items-end justify-between gap-2"><div><h2 className="text-lg font-bold tracking-tight">Compare prices across {storeTotal} stores</h2></div><p className="text-xs text-slate-500">{unchecked.length?product.listings.length+' of '+storeTotal+' prices checked · sorted by lowest price':'Sorted by lowest listed price'}</p></div>
   <PriceTable product={product}/>
  </section>

  <section className="card mt-10 p-5 md:p-6">
   <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="flex items-center gap-2 text-lg font-bold"><LineChart size={20} className="text-brand"/>Price history</h2>
    <div className="inline-flex rounded-xl bg-slate-100 p-1" aria-label="Price history range">{[30,90,180].map(days=><button key={days} aria-pressed={range===days} onClick={()=>setRange(days)} className={'rounded-lg px-3.5 py-1 text-xs transition '+(range===days?'bg-white text-brand shadow-sm':'text-slate-500')}>{days} days</button>)}</div>
   </div>
   {low!==null&&<dl className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">{[['Current',best.price,'text-ink'],['Lowest',low,'text-emerald-600'],['Average',average,'text-slate-700'],['Highest',high,'text-rose-600']].map(([label,value,tone])=><div key={label} className="rounded-xl bg-slate-50 px-4 py-3"><dt className="text-xs text-slate-500">{label}</dt><dd className={'num text-sm '+tone}>{money(value)}</dd></div>)}</dl>}
   <div className="mt-5"><Sparkline history={history}/></div>
   <p className="mt-3 text-xs text-slate-500">{history.length} recorded price points in the last {range} days.</p>
  </section>

  <div className="mt-6 grid gap-3">
   <details className="route-panel estimate-panel">
    <summary>Store checkout details and policies</summary>
    <CheckoutTerms listings={product.listings}/>
   </details>
   <CheckoutEstimate listings={product.listings}/>
  </div>
  <p className="mt-4 text-xs text-slate-500">Delivery and returns vary by seller and PIN code. Check the store listing before ordering. <a className="text-brand hover:underline" href={'/contact?product='+encodeURIComponent(product.slug)}>Report wrong price</a></p>

  <div className="pdp-buybar">
   <div className="min-w-0"><p className="truncate text-xs text-slate-500">Lowest at {best.store}</p><p className="num text-lg">{money(best.price)}</p></div>
   <a className="btn-orange ml-auto py-3" href={go(product.slug,best.store)} target="_blank" rel="sponsored noopener">Buy now <ExternalLink size={15}/></a>
  </div>
 </article>;
}

export function PriceTable({product}){
 const listings=product.listings;
 const best=listings[0].price;
 const known=item=>({...item,discount:item.discount>0?item.discount:null,shipping:item.discount>0?item.shipping:null});
 const hasTerms=listings.some(item=>item.discount>0||item.delivery);
 return <ol className="price-list" aria-label="Store prices">
  {listings.map(known).map(({store,price,shipping,discount,delivery},index)=>{
   const effective=shipping==null||discount==null?null:Math.max(0,price+shipping-discount);
   return <li key={store} className={index===0?'is-best':undefined}>
    {index===0&&<span className="price-ribbon">Best price</span>}
    <span className="price-store"><StoreBrand store={store}/></span>
    {hasTerms&&<span className="price-terms">
     <span><small>Delivery</small>{delivery||'Check store'}</span>
     <span><small>Bank / coupon</small>{discount==null?'Check store':'− '+money(discount)}</span>
     <span><small>Effective</small><b className="text-emerald-700">{effective==null?'Check store':money(effective)}</b></span>
    </span>}
    <span className="price-amount"><strong>{money(price)}</strong>{index>0&&<small>+{money(price-best)} more</small>}</span>
    <a className={index===0?'btn-orange':'btn-outline'} href={go(product.slug,store)} target="_blank" rel="sponsored noopener">Go to store <ExternalLink size={14}/></a>
   </li>;
  })}
  {uncheckedStores(product).map(({store,url})=><li key={store} className="is-unchecked">
   <span className="price-store"><StoreBrand store={store}/></span>
   <span className="price-amount"><span className="text-sm font-semibold text-slate-500">Price not checked yet</span><small>We list a price only after checking it</small></span>
   <a className="btn-outline" href={url} target="_blank" rel="nofollow noopener">Search on {store} <ExternalLink size={14}/></a>
  </li>)}
 </ol>;
}
