'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {Check,GitCompareArrows,Plus,X} from './icons';

const key='pricevs:compare';
const changeEvent='pricevs:compare-change';
export const compareLimit=4;

function read(){
 try{
  const saved=JSON.parse(localStorage.getItem(key)??'[]');
  return Array.isArray(saved)?saved.filter(item=>item&&typeof item.slug==='string'):[];
 }catch{return [];}
}
function write(items,notice=''){
 try{localStorage.setItem(key,JSON.stringify(items));}catch{}
 window.dispatchEvent(new CustomEvent(changeEvent,{detail:notice}));
}

/** Products picked for side-by-side comparison; all share one category. */
export function useCompareList(){
 const [items,setItems]=useState([]);
 const [notice,setNotice]=useState('');
 useEffect(()=>{
  const sync=event=>{setItems(read());if(event?.detail!==undefined)setNotice(event.detail||'');};
  sync();
  window.addEventListener(changeEvent,sync);
  window.addEventListener('storage',sync);
  return ()=>{window.removeEventListener(changeEvent,sync);window.removeEventListener('storage',sync);};
 },[]);
 function toggle(product){
  const current=read();
  if(current.some(item=>item.slug===product.slug))return write(current.filter(item=>item.slug!==product.slug));
  const entry={slug:product.slug,title:product.title,image:product.image,category:product.category,price:product.listings?.[0]?.price};
  if(current.length&&current[0].category!==product.category)return write([entry],'New comparison started — only '+product.category+' products can be compared together.');
  if(current.length>=compareLimit)return write(current,'You can compare up to '+compareLimit+' products at a time.');
  write([...current,entry]);
 }
 function remove(slug){write(read().filter(item=>item.slug!==slug));}
 function clear(){write([]);}
 return {items,notice,toggle,remove,clear,dismiss:()=>setNotice('')};
}

export function CompareToggle({product,variant='card'}){
 const {items,toggle}=useCompareList();
 const selected=items.some(item=>item.slug===product.slug);
 if(variant==='button')return <button type="button" onClick={()=>toggle(product)} aria-pressed={selected} className={'btn-outline py-3.5 '+(selected?'border-indigo-300 bg-indigo-50 text-brand':'')}>{selected?<Check size={17}/>:<GitCompareArrows size={17}/>}{selected?'Added to compare':'Compare'}</button>;
 return <button type="button" onClick={()=>toggle(product)} aria-pressed={selected} aria-label={(selected?'Remove ':'Add ')+product.title+(selected?' from':' to')+' comparison'} title={selected?'Remove from compare':'Add to compare'} className={'compare-toggle '+(selected?'is-on':'')}>
  <span className="compare-box">{selected?<Check size={12} strokeWidth={3}/>:<Plus size={12} strokeWidth={3}/>}</span><span className="ct-label">{selected?'Added':'Compare'}</span>
 </button>;
}

export function CompareTray(){
 const path=usePathname();
 const {items,notice,remove,clear,dismiss}=useCompareList();
 useEffect(()=>{if(!notice)return;const id=setTimeout(dismiss,4500);return ()=>clearTimeout(id);},[notice]);
 if(!items.length||path==='/compare-products')return null;
 const href='/compare-products?'+new URLSearchParams({items:items.map(item=>item.slug).join(',')});
 return <div className="compare-tray" role="region" aria-label="Products to compare">
  {notice&&<p className="mb-2 rounded-xl bg-brand-soft px-3 py-2 text-xs font-semibold text-brand-strong" role="status">{notice}</p>}
  <div className="flex items-center gap-3">
   <div className="hidden shrink-0 sm:block"><p className="text-xs font-semibold text-slate-500">Compare</p><p className="max-w-[9rem] truncate text-sm font-bold text-ink">{items[0].category}</p></div>
   <ul className="flex min-w-0 flex-1 gap-2">
    {Array.from({length:compareLimit},(_,index)=>{
     const item=items[index];
     return <li key={item?.slug??'empty'+index} className={'relative '+(item||index===items.length?'grid':'hidden sm:grid')+' h-12 w-12 shrink-0 place-items-center rounded-xl border sm:h-16 sm:w-16 '+(item?'border-slate-200 bg-white':'border-dashed border-slate-300 bg-slate-50 text-slate-300')}>
      {item?<><img src={item.image} alt={item.title} title={item.title} width="48" height="48" className="max-h-full p-1.5 object-contain"/><button type="button" onClick={()=>remove(item.slug)} aria-label={'Remove '+item.title} className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-ink text-white"><X size={11}/></button></>:<Plus size={16}/>}
     </li>;
    })}
   </ul>
   <div className="flex shrink-0 flex-col items-end gap-1 sm:flex-row sm:items-center sm:gap-2">
    <button type="button" onClick={clear} className="text-xs font-semibold text-slate-500 hover:text-ink">Clear</button>
    {items.length>1?<Link href={href} className="btn-orange px-5">Compare {items.length}<span className="hidden sm:inline"> now</span></Link>:<span className="rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-500">Add 1 more</span>}
   </div>
  </div>
 </div>;
}

/** Keeps the saved compare list in step with the products shown on the comparison page. */
export function CompareSync({products}){
 const slugs=products.map(product=>product.slug).join(',');
 useEffect(()=>{
  write(products.map(product=>({slug:product.slug,title:product.title,image:product.image,category:product.category,price:product.listings?.[0]?.price})));
 // eslint-disable-next-line react-hooks/exhaustive-deps
 },[slugs]);
 return null;
}
