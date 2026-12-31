'use client';
import Link from 'next/link';
import {AirVent,ArrowRight,BadgeCheck,Clock,CreditCard,Flame,GitCompareArrows,Headphones,Heart,History,Laptop,Pill,Plus,Search,ShieldCheck,Smartphone,Sparkles,Star,Swords,Tag,TrendingDown,Watch,Zap} from './icons';
import {Rating,StoreBrand} from './store-brand';
import {ProductCardView} from './product-card-view';
import {CopyCode} from './copy-code';
import {Countdown,FilterTabs,RecentlyViewed,Tabs} from './home-islands';
import {toSlug} from '../lib/browse.mjs';
import {go,money} from '../lib/sample.mjs';
import {duelSlug} from '../lib/seo.mjs';
import {banks,beautyCategories,faq,popular,techCategories} from './home-config';

// Home page markup. Runs as a client component so the RSC payload carries only the compact model
// built in app/home.js, not a second copy of this HTML (keeps the text-to-HTML ratio healthy).
// Type scale used everywhere: text-xs (caption), text-sm (body), text-lg (heading), text-3xl (display).

function SectionHead({title,sub,href,cta='View all',dark=false}){
 return <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
  <div className="max-w-2xl">
   <h2 className={'text-3xl font-extrabold tracking-tight '+(dark?'text-white':'text-ink')}>{title}</h2>
   {sub&&<p className={'mt-2 text-sm '+(dark?'text-slate-400':'text-slate-500')}>{sub}</p>}
  </div>
  {href&&<Link href={href} className={'group inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-4 py-2 text-sm font-semibold transition '+(dark?'border-white/15 text-white hover:bg-white/10':'border-slate-200 bg-white text-ink hover:border-brand hover:text-brand')}>{cta}<ArrowRight size={15} className="transition group-hover:translate-x-0.5"/></Link>}
 </div>;
}

// "Amazon, Flipkart and Nykaa": only stores that have a price on the site right now.
const storeList=names=>names.length>1?names.slice(0,-1).join(', ')+' and '+names.at(-1):names[0]??'Indian stores';
const Grid=({rows})=><div className="product-grid-v2">{rows.map(row=><ProductCardView key={row[0]} d={row}/>)}</div>;

function Hero({featured,beautyPick,drop,stats,demo,stores}){
 return <section className="hero relative overflow-hidden bg-midnight text-white">
  <div aria-hidden="true" className="hero-glow"/>
  <div className="wrap relative grid items-center gap-12 pb-20 pt-14 lg:grid-cols-[1.15fr_1fr] lg:pb-24 lg:pt-20">
   <div className="min-w-0">
    <h1 className="text-3xl font-extrabold tracking-tight">Compare electronics &amp; beauty prices in India. <span className="text-indigo-300">Never overpay again.</span></h1>
    <p className="mt-5 max-w-xl text-sm text-slate-400">Compare prices on phones, laptops, audio, appliances, makeup and skincare from {stores}, with price history for every product.</p>
    <form action="/search" role="search" className="mt-8 flex max-w-xl flex-col gap-2 rounded-2xl bg-white p-2 shadow-[0_20px_60px_-15px_rgba(99,102,241,.55)] sm:flex-row">
     <label className="flex min-w-0 flex-1 items-center gap-3 px-3">
      <Search size={19} className="shrink-0 text-slate-400"/>
      <input className="w-full min-w-0 bg-transparent py-3 text-sm text-ink outline-none placeholder:text-slate-400" type="search" name="q" aria-label="Search products" placeholder="Try “iPhone 16” or “niacinamide serum”" required/>
     </label>
     <button className="btn-orange rounded-xl px-6 py-3.5">Compare prices <ArrowRight size={16}/></button>
    </form>
    <p className="mt-4 flex max-w-xl flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">Popular:{popular.map(term=><Link key={term} href={'/search?'+new URLSearchParams({q:term})} className="text-slate-300 underline-offset-4 transition hover:text-white hover:underline">{term}</Link>)}</p>
    <dl className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-6">
     {[[stats.stores,'Indian stores'],[money(stats.gap),'Avg. price gap'],['₹0','Cost to you']].map(([value,label])=><div key={label} className="flex flex-col-reverse"><dt className="text-xs text-slate-500">{label}</dt><dd className="num text-lg text-white">{value}</dd></div>)}
    </dl>
   </div>

   {featured&&<div className="relative mx-auto w-full max-w-md lg:max-w-none">
    <div aria-hidden="true" className="absolute -inset-6 rounded-[40px] bg-brand/25 blur-3xl"/>
    <article className="relative rounded-[28px] bg-white p-5 text-ink shadow-2xl sm:p-6">
     <div className="flex items-start gap-4">
      <div className="grid h-24 w-24 shrink-0 place-items-center rounded-2xl bg-slate-50 p-2"><img src={featured.image} alt={featured.title} width="96" height="96" fetchPriority="high" className="max-h-full object-contain"/></div>
      <div className="min-w-0">
       <p className="text-sm font-bold">{featured.title}</p>
       <div className="mt-1.5"><Rating product={featured}/></div>
      </div>
     </div>
     <ul className="mt-5 space-y-2">
      {featured.listings.slice(0,4).map(({store,price},index)=><li key={store} className={'flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm '+(index?'bg-slate-50':'bg-brand-soft ring-1 ring-brand/20')}>
       <StoreBrand store={store}/>{!index&&<span className="text-xs font-semibold text-brand">Lowest</span>}<b className="num ml-auto">{money(price)}</b>
      </li>)}
     </ul>
     <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
      {drop&&<p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700"><TrendingDown size={15}/>Down {money(drop.amount)} recently</p>}
      <Link href={'/compare/'+featured.slug} className="btn-blue ml-auto">Full comparison <ArrowRight size={15}/></Link>
     </div>
    </article>
    {beautyPick&&<Link href={'/compare/'+beautyPick.slug} className="absolute -bottom-24 -right-2 hidden w-56 animate-float items-center gap-3 rounded-2xl bg-white p-3 text-ink shadow-xl sm:flex lg:-right-8">
     <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-slate-50 p-1"><img src={beautyPick.image} alt={beautyPick.title} width="56" height="56" loading="lazy" className="max-h-full object-contain"/></span>
     <span className="min-w-0"><span className="block truncate text-xs">{beautyPick.title}</span><span className="num block text-sm">{money(beautyPick.listings[0].price)}</span></span>
    </Link>}
   </div>}
  </div>
 </section>;
}

function StoreMarquee({stores}){
 const row=[...stores,...stores];
 return <section aria-label="Stores we compare" className="border-b border-slate-200 bg-white">
  <div className="wrap flex items-center gap-6 py-5">
   <div className="marquee-mask relative min-w-0 flex-1 overflow-hidden">
    <ul className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
     {row.map((store,index)=><li key={store+index} aria-hidden={index>=stores.length} className="store-logo"><Link href={'/store/'+toSlug(store)} tabIndex={index>=stores.length?-1:undefined}><StoreBrand store={store}/></Link></li>)}
    </ul>
   </div>
  </div>
 </section>;
}

function DepartmentCard({tone,title,sub,href,items,counts,images,from}){
 const tech=tone==='tech';
 return <article className={'dept-card '+(tech?'dept-tech':'dept-beauty')}>
  <div aria-hidden="true" className="dept-orb"/>
  <div className="relative flex h-full flex-col">
   <h2 className={'max-w-sm text-3xl font-extrabold tracking-tight '+(tech?'text-white':'text-ink')}>{title}</h2>
   <p className={'mt-3 max-w-sm text-sm '+(tech?'text-slate-300':'text-slate-600')}>{sub}</p>
   <ul className="mt-6 flex flex-wrap gap-2">{items.filter(([,,key])=>counts[key]>0).map(([Icon,label,key,link])=>{
    const count=counts[key];
    return <li key={label}><Link href={link} className={'inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition '+(tech?'bg-white/10 text-white ring-1 ring-white/15 hover:bg-white/20':'bg-white text-ink ring-1 ring-slate-200 hover:ring-brand hover:text-brand')}><Icon size={15}/>{label}{count>0&&<span className={'text-xs '+(tech?'text-slate-400':'text-slate-500')}>{count}</span>}</Link></li>;
   })}</ul>
   <div className="mt-auto flex items-end justify-between gap-4 pt-8">
    <div>{from&&<><p className={'text-xs '+(tech?'text-slate-400':'text-slate-500')}>Deals from</p><p className={'num text-lg '+(tech?'text-white':'text-ink')}>{money(from)}</p></>}<Link href={href} className={'mt-3 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition '+(tech?'bg-white text-ink hover:bg-brand-soft':'bg-brand text-white hover:bg-brand-strong')}>Shop {tech?'electronics':'beauty'} <ArrowRight size={15}/></Link></div>
    <div className="dept-stack" aria-hidden="true">{images.map((image,index)=><span key={image} style={{'--i':index}}><img src={image} alt={(tech?'Electronics':'Beauty')+' deal '+(index+1)} width="76" height="76" loading="lazy" decoding="async"/></span>)}</div>
   </div>
  </div>
 </article>;
}

function DealOfDay({product,off,demo}){
 const [best,...rest]=product.listings;
 return <section className="wrap section">
  <div className="deal-day">
   <div aria-hidden="true" className="deal-day-glow"/>
   <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_1.15fr]">
    <div className="relative grid place-items-center">
     <div className="aspect-square w-full max-w-[220px] rounded-[32px] p-6 sm:max-w-sm sm:p-8 bg-white shadow-2xl"><img src={product.image} alt={product.title} width="96" height="96" loading="lazy" decoding="async" className="h-full w-full object-contain"/></div>
    </div>
    <div className="min-w-0">
     <div className="flex flex-wrap items-center justify-between gap-4">
      <p className="text-sm font-semibold text-indigo-300">Deal of the day</p>
      <div className="flex items-center gap-3"><Clock size={16} className="text-white/60"/><Countdown/></div>
     </div>
     <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-white">{product.title}</h2>
     <div className="mt-3"><Rating product={product}/></div>
     <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-2"><strong className="num text-3xl text-white">{money(best.price)}</strong>{product.mrp>best.price&&<s className="num text-sm text-white/40">{money(product.mrp)}</s>}{off&&<span className="text-sm font-semibold text-emerald-300">{off}% off · you save {money(product.mrp-best.price)}</span>}</div>
     <ul className="mt-6 grid gap-2 sm:grid-cols-2">
      {[best,...rest].slice(0,4).map((listing,index)=><li key={listing.store} className={'flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm '+(index?'bg-white/5 text-slate-300':'bg-white text-ink')}><StoreBrand store={listing.store}/><b className="num">{money(listing.price)}</b></li>)}
     </ul>
     <div className="mt-8 flex flex-wrap gap-3">
      <a className="btn-orange px-7 py-3.5" href={go(product.slug,best.store)} target="_blank" rel="sponsored noopener">Grab deal at {best.store} <ArrowRight size={16}/></a>
      <Link className="btn border border-white/20 px-6 py-3.5 text-white hover:bg-white/10" href={'/compare/'+product.slug}>Compare all stores</Link>
     </div>
     {demo&&<p className="mt-4 text-xs text-white/40">Sample catalog · illustrative prices</p>}
    </div>
   </div>
  </div>
 </section>;
}


const budgetPanel=(rows,dept)=><div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">{rows.map(([amount,label,count,image],index)=><Link key={amount} href={'/category/'+(dept==='beauty'?'beauty-care':'electronics')+'?max='+amount} className={'budget-card lift budget-'+index+(dept==='beauty'?' is-beauty':'')}>
 <span className="bc-under">Under</span>
 <span className="bc-amount">{money(amount)}</span>
 <span className="bc-label">{label+' · '+count+' picks'}</span>
 {image&&<img src={image} alt={label+" under "+money(amount)} width="120" height="120" loading="lazy" decoding="async"/>}
</Link>)}</div>;

export function HomeView({m}){
 const {demo,featured,featuredDrop,beautyPick,stats,storeNames,catCount,catMin,deptImages,deptFrom,dealOfDay,dealOff,tabCounts,dealTabs,changes,topTech,beautySteals,budgetData,duels,couponOffers,guideCards,recentPool,budgetLinks,guideLinks,month}=m;
 const liveTech=techCategories.filter(([,,key])=>catCount[key]>0);
 const allCategories=[...techCategories,...beautyCategories].filter(([,,key])=>catCount[key]>0);
 return  <main className="home overflow-x-clip">
  <Hero featured={featured} beautyPick={beautyPick} drop={featuredDrop} stats={stats} demo={demo} stores={storeList(storeNames)}/>
  <StoreMarquee stores={storeNames}/>

  <section className="wrap section grid gap-5 lg:grid-cols-2" aria-label="Departments">
   <DepartmentCard tone="tech" title="Electronics, without the markup." sub={'Phones, laptops, headphones and home appliances, compared across '+storeList(storeNames)+'.'} href="/category/electronics" items={techCategories} counts={catCount} images={deptImages.tech} from={deptFrom.tech}/>
   <DepartmentCard tone="beauty" title="Beauty that’s genuine and cheaper." sub={'Makeup, skincare, grooming and wellness, compared across '+storeList(storeNames)+'.'} href="/category/beauty-care" items={beautyCategories} counts={catCount} images={deptImages.beauty} from={deptFrom.beauty}/>
  </section>

  {dealOfDay&&<DealOfDay product={dealOfDay} off={dealOff} demo={demo}/>}

  <section id="deals" className="wrap section">
   <SectionHead title={demo?'Hot deals people are comparing':'Today’s biggest price drops'} sub="Lowest listed price, compared with every other store." href="/top-drops"/>
   <FilterTabs label="Deal category" tabs={[['all','All deals',tabCounts[0]],['electronics','Electronics',tabCounts[1]],['beauty','Beauty',tabCounts[2]]]}>
    <div className="product-grid-v2">{dealTabs.map(([keys,row])=><div key={row[0]} data-tabs={keys}><ProductCardView d={row}/></div>)}</div>
   </FilterTabs>
  </section>

  {changes.length>0&&<section className="wrap section" aria-labelledby="drops-title">
   <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8">
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><h2 id="drops-title" className="flex items-center gap-2 text-lg font-bold"><span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60"/><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"/></span>Just dropped</h2><Link href="/top-drops" className="text-sm font-semibold text-brand hover:underline">All price drops →</Link></div>
    <ul className="drop-list">{changes.map(({product,amount,price})=><li key={product.slug}><Link href={'/compare/'+product.slug} className="drop-item">
     <span className="drop-img"><img src={product.image} alt={product.title} width="56" height="56" loading="lazy" decoding="async"/></span>
     <span className="drop-text"><span>{product.title}</span><span><b>{money(price)}</b><em><TrendingDown size={12}/>{money(amount)}</em></span></span>
    </Link></li>)}</ul>
   </div>
  </section>}

  {topTech.length>0&&<section className="tech-band section band text-white">
   <div className="wrap">
    <SectionHead dark title="Top-rated tech at the lowest price" sub="Highest-rated phones, laptops and audio, with the store that sells them cheapest." href="/category/electronics" cta="All electronics"/>
    <ul className={'mb-8 grid grid-cols-2 gap-3 '+(liveTech.length>=5?'sm:grid-cols-5':'sm:grid-cols-4')}>{liveTech.map(([Icon,label,key,href])=>{
     return <li key={label}><Link href={href} className="group flex h-full flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-5 text-center transition hover:border-brand/60 hover:bg-white/10">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand/20 text-indigo-300 transition group-hover:scale-110"><Icon size={22}/></span>
      <span className="text-sm font-semibold">{label}</span>
      <span className="text-xs text-slate-400">From <span className="num">{money(catMin[key])}</span></span>
     </Link></li>;
    })}</ul>
    <Grid rows={topTech}/>
   </div>
  </section>}

  {beautySteals.length>0&&<section className="beauty-band band">
   <div className="wrap">
    <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto]">
     <div>
      <h2 className="text-3xl font-extrabold tracking-tight">Beauty steals, genuinely cheaper.</h2>
      <p className="mt-3 max-w-xl text-sm text-slate-600">Makeup, skincare, grooming and wellness, compared across {storeList(storeNames)}.</p>
     </div>
     <Link href="/category/beauty-care" className="btn-blue self-start px-6 py-3 lg:self-end">Shop all beauty <ArrowRight size={15}/></Link>
    </div>
    <ul className="beauty-trust">
     {[[ShieldCheck,'Established retailers','We link only to large Indian stores, never to unknown sellers’ sites.'],[Clock,'Check batch & expiry','Look for the manufacturing date before checkout.'],[Tag,'Compare price per ml','Bigger packs are often cheaper per ml.']].map(([Icon,title,body])=><li key={title}><span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand"><Icon size={17}/></span><span><b className="block text-sm text-ink">{title}</b><span className="text-xs text-slate-500">{body}</span></span></li>)}
    </ul>
    <div className="product-grid-v2 mt-8">{beautySteals.map(row=><ProductCardView key={row[0]} d={row}/>)}</div>
   </div>
  </section>}

  <section className="wrap section">
   <SectionHead title="Great picks at every price" sub="Pick a budget and see everything that fits."/>
   <Tabs variant="segmented" label="Budget department" tabs={[['electronics','Electronics'],['beauty','Beauty']]} panels={{electronics:budgetPanel(budgetData.electronics,'electronics'),beauty:budgetPanel(budgetData.beauty,'beauty')}}/>
  </section>

  {duels.length>0&&<section className="wrap section">
   <SectionHead title="Which one’s the better buy?" sub="Specs, ratings and lowest prices side by side. Tap Compare on any product to build your own." href="/vs" cta="More battles"/>
   <div className="grid gap-5 md:grid-cols-3">{duels.map(([left,right])=>{
    const difference=right.listings[0].price-left.listings[0].price;
    return <Link key={left.slug} href={'/vs/'+duelSlug(left.slug,right.slug)} className="group card lift overflow-hidden">
     <div className="relative grid grid-cols-2 bg-slate-50">
      {[left,right].map(product=><div key={product.slug} className="flex flex-col items-center p-5 text-center"><img src={product.image} alt={product.title} width="160" height="112" loading="lazy" decoding="async" className="h-28 w-full object-contain mix-blend-multiply transition duration-500 group-hover:scale-105"/><p className="mt-3 line-clamp-2 text-xs font-semibold">{product.title}</p><p className="num mt-1 text-sm">{money(product.listings[0].price)}</p></div>)}
      <span className="absolute left-1/2 top-[38%] grid h-11 w-11 -translate-x-1/2 place-items-center rounded-full bg-ink text-xs font-extrabold text-white ring-4 ring-white">VS</span>
     </div>
     <p className="flex items-center justify-between gap-2 border-t border-slate-100 px-5 py-4 text-xs font-semibold text-emerald-700">{difference?(difference>0?left.title.split(' (')[0]:right.title.split(' (')[0])+' is '+money(Math.abs(difference))+' cheaper':'Same lowest price'}<ArrowRight size={15} className="shrink-0 text-ink transition group-hover:translate-x-1"/></p>
    </Link>;
   })}</div>
  </section>}

  {/* Shown only when the CMS has offers that were checked and published. */}
  {couponOffers.length>0&&<section className="wrap section grid gap-5 lg:grid-cols-[1.25fr_1fr]">
   <div className="card p-6 md:p-8">
    <SectionHead title="Coupons that work" href="/deals-and-coupons" cta="All coupons"/>
    <ul className="grid gap-4 sm:grid-cols-2">{couponOffers.map(offer=><li key={offer.store+offer.title} className="coupon-ticket">
     <div className="flex items-center justify-between gap-2"><StoreBrand store={offer.store}/><span className="text-xs text-slate-500">{offer.type==='bank'?'Bank offer':'Coupon'}</span></div>
     <p className="mt-3 text-sm font-bold text-ink">{offer.title}</p>
     {offer.description&&<p className="mt-1 text-xs text-slate-500">{offer.description}</p>}
     <div className="mt-auto pt-4">{offer.code?<CopyCode code={offer.code}/>:<Link href={'/store/'+toSlug(offer.store)} className="text-xs font-semibold text-brand">View store offers →</Link>}</div>
    </li>)}</ul>
   </div>
   <div className="relative overflow-hidden rounded-3xl bg-brand p-6 text-white md:p-8">
    <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10"/>
    <div className="relative">
     <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15"><CreditCard size={22}/></span>
     <h2 className="mt-5 text-lg font-bold">Extra savings with your card</h2>
     <p className="mt-2 text-sm text-white/75">Pick your bank to see instant discounts on electronics and beauty.</p>
     <div className="mt-6 flex flex-wrap gap-2">{banks.map(bank=><Link key={bank} href={'/deals-and-coupons?'+new URLSearchParams({type:'bank',bank})} className="rounded-lg bg-white/15 px-3.5 py-2 text-xs font-semibold transition hover:bg-white hover:text-brand">{bank}</Link>)}</div>
     <Link href="/deals-and-coupons?type=bank" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-brand transition hover:bg-brand-soft">See bank offers <ArrowRight size={15}/></Link>
    </div>
   </div>
  </section>}

  <section className="wrap section">
   <div className="text-center"><h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight">Find the lowest price in three steps</h2></div>
   <ol className="mt-10 grid gap-5 md:grid-cols-3">{[[Search,'Search or browse','Find a product by name, or browse electronics and beauty categories.'],[GitCompareArrows,'Compare stores & products','See every store’s price, or put similar products side by side.'],[Heart,'Buy or save for later','Buy at the lowest price, or save it to your wishlist and check back.']].map(([Icon,title,body],index)=><li key={title} className="relative rounded-3xl border border-slate-200 bg-white p-7">
    <span aria-hidden="true" className="absolute right-6 top-5 text-3xl font-extrabold text-slate-100">0{index+1}</span>
    <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-brand text-white"><Icon size={24}/></span>
    <h3 className="relative mt-5 text-lg font-bold">{title}</h3><p className="relative mt-2 text-sm text-slate-500">{body}</p>
   </li>)}</ol>
   <ul className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">{[[History,'Price history','Every price check is saved'],[Plus,'Compare up to 4','Same-category products side by side'],[ShieldCheck,'Trusted stores','Large Indian retailers only'],[BadgeCheck,'Always free','No extra cost when you buy']].map(([Icon,title,body])=><li key={title} className="flex items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-slate-200"><Icon size={20} className="mt-0.5 shrink-0 text-brand"/><span><b className="block text-sm">{title}</b><span className="text-xs text-slate-500">{body}</span></span></li>)}</ul>
  </section>

  <section className="wrap section">
   <SectionHead title="Shop smarter with expert guides" href="/guides" cta="All guides"/>
   <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{guideCards.map(guide=>{return <Link key={guide.slug} href={'/guides/'+guide.slug} className="group card lift flex flex-col overflow-hidden">
    <div className="aspect-[16/10] overflow-hidden bg-slate-100"><img src={guide.image} alt={guide.title} width="400" height="250" loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-105"/></div>
    <div className="flex flex-1 flex-col p-5"><h3 className="line-clamp-2 text-sm font-bold">{guide.title}</h3><p className="mt-2 line-clamp-2 text-xs text-slate-500">{guide.intro}</p><span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-semibold text-brand">Read guide <ArrowRight size={13}/></span></div>
   </Link>;})}</div>
  </section>

  <RecentlyViewed products={recentPool}/>

  <section className="wrap section" aria-labelledby="guide-title">
   <div className="grid gap-10 rounded-3xl border border-slate-200 bg-white p-6 md:p-10 lg:grid-cols-[1.4fr_1fr]">
    <div className="home-prose">
     <h2 id="guide-title" className="text-3xl font-extrabold tracking-tight">Compare prices online in India before you buy</h2>
     <p>The same phone, laptop or serum is often sold at different prices on {storeList(storeNames)}. PriceVS lists every store’s current price for {stats.products} products across {stats.stores} stores, so you can see the lowest price in one place instead of opening five apps. Across products sold by more than one store, the gap between the cheapest and the costliest listing averages {money(stats.gap)}.</p>
     <h3>Electronics: phones, laptops, audio and appliances</h3>
     <p>For electronics, check the exact variant first: storage, RAM, colour and model year all change the price. Each product page shows the lowest price, the price history, bank offers where a store shares them, and a side-by-side comparison with similar models from the same category.</p>
     <h3>Beauty and personal care</h3>
     <p>For makeup, skincare and grooming, compare the pack size and the price per ml, and buy from brand stores or established beauty retailers. Check the batch date and the return policy on the store page before you pay.</p>
     <h3>Is today’s price a real deal?</h3>
     <p>Sale banners do not always mean a lower price. Open the price history on any product to see whether the current price is close to its lowest recorded price, or save the product to your wishlist and come back later. {'Prices on PriceVS are updated for '+month+'.'}</p>
    </div>
    <nav aria-label="Popular price comparisons" className="space-y-8">
     {allCategories.length>0&&<div><h3 className="text-sm font-bold">Compare by category</h3><ul className="mt-3 flex flex-wrap gap-2">{allCategories.map(([,label,key,href])=><li key={key}><Link href={href} className="inline-flex rounded-lg bg-slate-100 px-3.5 py-2 text-xs font-semibold text-ink transition hover:bg-brand-soft hover:text-brand">{label} price comparison <span className="ml-1.5 text-slate-500">{catCount[key]}</span></Link></li>)}</ul></div>}
     {budgetLinks.length>0&&<div><h3 className="text-sm font-bold">Best by budget</h3><ul className="mt-3 grid gap-2 text-sm">{budgetLinks.map(([slug,title])=><li key={slug}><Link href={'/best/'+slug} className="text-slate-600 transition hover:text-brand">{title}</Link></li>)}</ul></div>}
     {guideLinks.length>0&&<div><h3 className="text-sm font-bold">Buying guides</h3><ul className="mt-3 grid gap-2 text-sm">{guideLinks.map(([slug,title])=><li key={slug}><Link href={'/guides/'+slug} className="text-slate-600 transition hover:text-brand">{title}</Link></li>)}</ul></div>}
    </nav>
   </div>
  </section>

  <section className="wrap section grid gap-10 lg:grid-cols-[1fr_1.5fr]">
   <div>
    <h2 className="text-3xl font-extrabold tracking-tight">Questions shoppers ask</h2>
    <p className="mt-3 text-sm text-slate-500">Can’t find what you’re looking for? <Link href="/faq" className="font-semibold text-brand">Read the full FAQ</Link> or <Link href="/contact" className="font-semibold text-brand">contact us</Link>.</p>
   </div>
   <div className="faq-list">{faq.map(([question,answer],index)=><details key={question} open={index===0}><summary>{question}</summary><p>{answer}</p></details>)}</div>
  </section>

  <section className="wrap section">
   <ul className="grid gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
    {[[Star,'Honest rankings','Stores are always sorted by price, never by commission.'],[ShieldCheck,'Secure checkout','You pay on the store’s own website and app.'],[Clock,'Fresh prices','Every price shows the date it was last checked.'],[Sparkles,'Built for India','Prices in ₹, Indian stores, bank and UPI offers.']].map(([Icon,title,body])=><li key={title} className="bg-white p-6"><Icon size={22} className="text-brand"/><h3 className="mt-3 text-sm font-bold">{title}</h3><p className="mt-1 text-sm text-slate-500">{body}</p></li>)}
   </ul>
  </section>
 </main>;
}
