'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {AirVent,ArrowRight,ChevronDown,Flame,Headphones,GitCompareArrows,Heart,Laptop,Menu,Pill,Scissors,Search,Smartphone,Sparkles,Swords,Tag,TrendingDown,X} from './icons';
import {useWatchlist} from './hooks';
import {LocaleSwitch} from './locale';

export const departmentsNav=[
 {key:'electronics',label:'Electronics',href:'/category/electronics',tone:'tech',items:[
  [Smartphone,'Smartphones','/category/mobiles','iPhone, Galaxy, OnePlus'],
  [Laptop,'Laptops','/category/laptops','Gaming, thin & light'],
  [Headphones,'Audio & Wearables','/category/audio','Headphones, earbuds, speakers'],
  // Smartwatches (/category/eyewear-watches) returns here once the CMS has products in it.
  [AirVent,'Home Appliances','/category/home-appliances','ACs, washers, air fryers'],
 ]},
 {key:'beauty',label:'Beauty',href:'/category/beauty-care',tone:'beauty',items:[
  [Sparkles,'Makeup & Skincare','/category/beauty-grooming','Foundation, serums, lipstick'],
  [Scissors,'Grooming','/search?q=trimmer','Trimmers & shavers'],
  [Pill,'Health & Wellness','/category/fitness-nutrition','Supplements & gummies'],
 ]},
];
const links=[
 [Flame,'Today’s Deals','/top-drops'],[Tag,'Coupons','/deals-and-coupons'],[Swords,'VS Battles','/vs'],
 [GitCompareArrows,'Compare','/compare-products'],[null,'Buying Guides','/guides'],[null,'Stores','/stores'],
];

export function Brand({light=false}){
 return <Link href="/" translate="no" className={'logo'+(light?' is-light':'')} aria-label="PriceVS home">
  <span className="logo-mark">VS</span>
  <span>Price<span className="logo-vs">VS</span></span>
 </Link>;
}

function HeaderSearch({className=''}){ // one form: full-width second row on mobile, inline on desktop
 return <form action="/search" role="search" className={'hsearch '+className}>
  <Search size={17}/>
  <input type="search" name="q" aria-label="Search products" placeholder="Search iPhone 16, AirPods, niacinamide serum…" required/>
  <button>Compare</button>
 </form>;
}

export function SiteNav(){
 const path=usePathname();
 const {watchlist}=useWatchlist();
 const [open,setOpen]=useState(false);
 const [scrolled,setScrolled]=useState(false);
 useEffect(()=>setOpen(false),[path]);
 useEffect(()=>{
  const onScroll=()=>setScrolled(window.scrollY>8);
  onScroll();
  window.addEventListener('scroll',onScroll,{passive:true});
  return ()=>window.removeEventListener('scroll',onScroll);
 },[]);
 const isActive=href=>path===href||path?.startsWith(href+'/');

 return <>
  <div className="topbar">
   <div className="wrap">
    <p><span className="live-dot"/><span>Live price comparison for <b>electronics</b> &amp; <b>beauty</b> across India’s top stores</span></p>
    <nav aria-label="Utility">
     <Link href="/compare-products">Compare products</Link>
     <Link href="/deals-and-coupons?type=bank">Bank offers</Link>
     <Link href="/affiliate-disclosure">How we earn</Link>
    </nav>
   </div>
  </div>
  <header className={'hdr'+(scrolled?' is-scrolled':'')}>
   <div className="wrap hdr-row">
    <button type="button" className="hdr-ic hdr-menu" aria-label="Open menu" aria-expanded={open} onClick={()=>setOpen(true)}><Menu size={22}/></button>
    <Brand/>
    <HeaderSearch/>
    <div className="hdr-actions">
     <LocaleSwitch/>
     <Link href="/top-drops" className="hdr-drops"><TrendingDown size={17}/>Price drops</Link>
     <Link href="/watchlist" className="hdr-ic">
      <Heart size={20}/><span className="sr-only">{'Wishlist, '+watchlist.length+' saved'}</span>{watchlist.length>0&&<span className="hdr-count">{watchlist.length}</span>}
     </Link>
     <Link href="/compare-products" className="btn-dark hdr-compare"><GitCompareArrows size={15}/>Compare</Link>
    </div>
   </div>
   <nav className="mainnav" aria-label="Main navigation">
    <ul className="wrap">
     {departmentsNav.map(dept=><li key={dept.key} className="group relative">
      <Link href={dept.href} aria-current={isActive(dept.href)?'page':undefined} className={'nav-dept is-'+dept.tone}>
       <span className="nav-dot"/>{dept.label}<ChevronDown size={14} className="nav-chev"/>
      </Link>
      <div className="mm-panel">
       <div className="mm-grid">
        <ul className={'mm-list is-'+dept.tone}>{dept.items.map(([Icon,label,href,sub])=><li key={href}><Link href={href}>
         <span className="mm-ic"><Icon size={19}/></span>
         <span><b>{label}</b><small>{sub}</small></span>
        </Link></li>)}</ul>
        <Link href={dept.href} className="mm-promo">
         <b>{dept.tone==='tech'?'Compare phones, laptops & audio prices':'Genuine beauty at the lowest listed price'}</b>
         <span>Shop all <ArrowRight size={15}/></span>
        </Link>
       </div>
      </div>
     </li>)}
     <li aria-hidden="true" className="nav-sep"/>
     {links.map(([Icon,label,href])=><li key={href}><Link href={href} aria-current={isActive(href)?'page':undefined} className="nav-link">{Icon&&<Icon size={15}/>}{label}</Link></li>)}
    </ul>
   </nav>
  </header>

  {open&&<div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
   <button type="button" aria-label="Close menu" className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm" onClick={()=>setOpen(false)}/>
   <div className="absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col overflow-y-auto bg-white shadow-2xl">
    <div className="flex items-center justify-between border-b border-slate-100 p-4"><Brand/><button type="button" aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-xl hover:bg-slate-100" onClick={()=>setOpen(false)}><X size={20}/></button></div>
    {departmentsNav.map(dept=><div key={dept.key} className="border-b border-slate-100 p-4">
     <Link href={dept.href} className="inline-flex items-center gap-1 text-sm font-bold text-brand">{dept.label} <ArrowRight size={13}/></Link>
     <ul className="mt-3 grid gap-1">{dept.items.map(([Icon,label,href])=><li key={href}><Link href={href} className="flex items-center gap-3 rounded-xl p-2 text-sm font-semibold hover:bg-slate-50"><Icon size={18} className="text-slate-500"/>{label}</Link></li>)}</ul>
    </div>)}
    <ul className="grid gap-1 p-4">{links.map(([Icon,label,href])=><li key={href}><Link href={href} className="flex items-center gap-3 rounded-xl p-2 text-sm font-semibold hover:bg-slate-50">{Icon?<Icon size={18} className="text-slate-500"/>:<span className="w-[18px]"/>}{label}</Link></li>)}</ul>
   </div>
  </div>}
 </>;
}
