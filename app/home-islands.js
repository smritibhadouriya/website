'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {useRecentlyViewed} from './hooks';
import {money} from '../lib/sample.mjs';

export function Countdown(){
 const [left,setLeft]=useState(null);
 useEffect(()=>{
  function tick(){
   const now=new Date();
   const ist=new Date(now.getTime()+(330+now.getTimezoneOffset())*60000);
   const end=new Date(ist);end.setHours(24,0,0,0);
   setLeft(Math.max(0,Math.floor((end-ist)/1000)));
  }
  tick();
  const id=setInterval(tick,1000);
  return ()=>clearInterval(id);
 },[]);
 const parts=left===null?['--','--','--']:[Math.floor(left/3600),Math.floor(left/60)%60,left%60].map(value=>String(value).padStart(2,'0'));
 return <div className="flex items-center gap-1.5" aria-label="Time left in today’s deal" role="timer">
  {parts.map((value,index)=><span key={index} className="flex items-center gap-1.5"><span className="grid h-11 w-11 place-items-center num rounded-xl bg-white/10 text-lg text-white ring-1 ring-white/15">{value}</span>{index<2&&<span className="text-white/50">:</span>}</span>)}
 </div>;
}

/** Tab buttons that switch between panels rendered on the server. */
export function Tabs({tabs,panels,label,variant='pill'}){
 const [active,setActive]=useState(tabs[0][0]);
 return <>
  <div role="tablist" aria-label={label} className={variant==='pill'?'mb-6 flex gap-2 overflow-x-auto pb-1':'mb-6 inline-flex rounded-xl bg-slate-100 p-1'}>
   {tabs.map(([key,text,count])=><button key={key} role="tab" type="button" aria-selected={active===key} onClick={()=>setActive(key)} className={variant==='pill'
    ?'inline-flex shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition '+(active===key?'bg-brand text-white':'bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-brand hover:text-brand')
    :'rounded-lg px-5 py-2 text-sm font-semibold transition '+(active===key?'bg-white text-brand shadow-sm':'text-slate-500')}>
    {text}{count!=null&&<span className={'num text-xs '+(active===key?'text-white/70':'text-slate-400')}>{count}</span>}
   </button>)}
  </div>
  {tabs.map(([key])=><div key={key} role="tabpanel" hidden={active!==key}>{panels[key]}</div>)}
 </>;
}

export function RecentlyViewed({products}){
 const recent=useRecentlyViewed();
 const items=recent.map(slug=>products.find(product=>product.slug===slug)).filter(Boolean).slice(0,6);
 if(!items.length)return null;
 return <section className="wrap section">
  <h2 className="text-3xl font-extrabold tracking-tight text-ink">Recently viewed</h2>
  <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">{items.map(product=><li key={product.slug}><Link href={'/compare/'+product.slug} className="card lift flex h-full flex-col p-3">
   <span className="grid aspect-square place-items-center rounded-xl bg-slate-50 p-3"><img src={product.image} alt={product.title} width="120" height="120" loading="lazy" decoding="async" className="max-h-full object-contain mix-blend-multiply"/></span>
   <span className="mt-3 line-clamp-2 text-sm font-semibold text-ink">{product.title}</span>
   <span className="num mt-auto pt-1 text-sm">{money(product.price)}</span>
  </Link></li>)}</ul>
 </section>;
}

/** Tabs that filter one server-rendered list instead of rendering a copy per tab.
 *  Children carry data-tabs="key1 key2"; CSS hides those without the active key. */
export function FilterTabs({tabs,label,children}){
 const [active,setActive]=useState(tabs[0][0]);
 return <>
  <div role="tablist" aria-label={label} className="mb-6 flex gap-2 overflow-x-auto pb-1">
   {tabs.map(([key,text,count])=><button key={key} role="tab" type="button" aria-selected={active===key} onClick={()=>setActive(key)} className={'inline-flex shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition '+(active===key?'bg-brand text-white':'bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-brand hover:text-brand')}>
    {text}{count!=null&&<span className={'num text-xs '+(active===key?'text-white/70':'text-slate-400')}>{count}</span>}
   </button>)}
  </div>
  <div role="tabpanel" className="filter-tabs" data-active={active}>{children}</div>
 </>;
}
