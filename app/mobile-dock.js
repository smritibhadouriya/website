'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {ArrowUp,Flame,Heart,Home,LayoutGrid,Tag} from './icons';

const items=[[Home,'Home','/'],[LayoutGrid,'Categories','/category'],[Flame,'Deals','/top-drops'],[Tag,'Coupons','/deals-and-coupons'],[Heart,'Wishlist','/watchlist']];

/** Bottom navigation on phones plus a back-to-top button on every screen size. */
export function MobileDock(){
 const path=usePathname();
 const [showTop,setShowTop]=useState(false);
 useEffect(()=>{
  const onScroll=()=>setShowTop(window.scrollY>900);
  window.addEventListener('scroll',onScroll,{passive:true});
  return ()=>window.removeEventListener('scroll',onScroll);
 },[]);
 return <>
  <button type="button" aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} className={'to-top'+(showTop?' is-on':'')}><ArrowUp size={18}/></button>
  <nav aria-label="Quick navigation" className="dock">
   <ul>{items.map(([Icon,label,href])=>{
    const active=href==='/'?path==='/':path?.startsWith(href);
    return <li key={href}><Link href={href} aria-current={active?'page':undefined} ><Icon size={20} strokeWidth={active?2.4:1.8}/>{label}</Link></li>;
   })}</ul>
  </nav>
 </>;
}
