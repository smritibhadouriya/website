'use client';
import Link from 'next/link';
import {ArrowRight,Trophy} from './icons';
import {Rating,StoreBrand} from './store-brand';
import {CompareToggle} from './compare-tray';
import {money} from '../lib/sample.mjs';

// Ranked product list for best-by-budget pages. Client component so the RSC payload carries compact rows.
// row: [slug,title,image,category,rating,reviews,highlights,stores,save,price,mrp,off,store]
export function RankedList({rows}){
 return <ol className="grid gap-5">{rows.map(([slug,title,image,category,rating,reviews,highlights,stores,save,price,mrp,off,store],index)=>{
  const href='/compare/'+slug;
  const item={rating,reviews};
  return <li key={slug} className="card grid items-center gap-5 p-5 md:grid-cols-[160px_1fr_auto]">
   <Link href={href} className="relative grid aspect-square place-items-center rounded-2xl bg-slate-50 p-3">
    <span className={'absolute left-2 top-2 grid h-8 w-8 place-items-center rounded-full text-xs font-extrabold '+(index===0?'bg-brand text-white':'bg-ink text-white')}>{index===0?<Trophy size={15}/>:index+1}</span>
    <img src={image} alt={title} width="96" height="96" loading={index<2?'eager':'lazy'} className="max-h-full object-contain mix-blend-multiply"/>
   </Link>
   <div className="min-w-0">
        <h2 className="text-lg font-extrabold"><Link href={href} className="hover:text-brand">{title}</Link></h2>
    {rating>0&&<div className="mt-2"><Rating product={item}/></div>}
    {highlights.length>0&&<p className="mt-3 text-xs text-slate-500">{highlights.join(' · ')}</p>}
    <p className="mt-3 text-sm text-slate-500">{'Listed at '+stores+' stores · '+(stores>1?'save '+money(save)+' vs the highest price':'single store listing')+'.'}</p>
   </div>
   <div className="flex flex-col gap-2 md:w-52 md:items-stretch">
    <p className="flex items-baseline gap-2"><strong className="num text-lg">{money(price)}</strong>{mrp>price&&<s className="num text-xs text-slate-400">{money(mrp)}</s>}{off>0&&<span className="num text-xs text-brand">{off+"% off"}</span>}</p>
    <p className="flex items-center gap-1 text-xs text-slate-500">Lowest at <StoreBrand store={store}/></p>
    <Link href={href} className="btn-orange justify-center">Compare prices <ArrowRight size={15}/></Link>
    <CompareToggle product={{slug,title,image,category,listings:[{store,price}]}} variant="button"/>
   </div>
  </li>;
 })}</ol>;
}
