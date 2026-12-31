'use client';

import {useState} from 'react';
import {useWatchlist} from './hooks';
import {CartOptimizer, LocalTarget} from './shopping-tools';
import {money} from '../lib/sample.mjs';

export function SavedProducts({products,demo}) {
 const {watchlist,watchStatus,toggleWatch}=useWatchlist();
 const saved=products.filter(product=>watchlist.includes(product.slug));
 const options=products.filter(product=>!watchlist.includes(product.slug));
 const examples=[
  ['iphone-16',65000],['samsung-galaxy-s24-ultra',105000],['maybelline-fit-me',499],
  ['sony-wh-1000xm5',22500],['philips-bt3211-trimmer',1199],['minimalist-niacinamide',499],
 ];
 const [category,setCategory]=useState('');
 const [order,setOrder]=useState('');
 const preview=demo&&saved.length===0;
 const tracked=preview?examples.flatMap(([slug])=>products.filter(product=>product.slug===slug)):saved;
 const categories=[...new Set(tracked.map(product=>product.category))];
 const selectedCategory=categories.includes(category)?category:'';
 const filtered=tracked.filter(product=>!selectedCategory||selectedCategory===product.category);
 if(order==='price')filtered.sort((a,b)=>b.listings[0].price-a.listings[0].price);
 const total=tracked.reduce((sum,product)=>sum+product.listings[0].price,0);
 const budget=preview?examples.reduce((sum,[,target])=>sum+target,0):null;
 const savings=tracked.reduce((sum,product)=>sum+product.listings.at(-1).price-product.listings[0].price,0);
 return <>
  <span className="sr-only" role="status">{watchStatus}</span>
  <div className="watchlist-summary">
   <div className="route-card"><span>Tracked Products</span><strong>{tracked.length} Products</strong><small>{categories.join(' · ')||'Save a product to start tracking'}</small></div>
   <div className="route-card"><span>Stores Compared</span><strong>{new Set(tracked.flatMap(product=>product.listings.map(listing=>listing.store))).size} Stores</strong><small>Across tracked product listings</small></div>
   <div className="route-card"><span>Estimated Price Difference</span><strong>{money(savings)}</strong><small>Lowest compared with highest listed prices</small></div>
  </div>
  {tracked.length>0&&<section className="route-card watch-budget"><h2>Multi-Item Shopping List & Budget Tracker</h2><div><span>Lowest combined price</span><strong>{money(total)}</strong></div>{budget&&<div className="watch-budget-bar"><meter min="0" max={Math.max(budget,total)} value={Math.min(budget,total)} aria-label="Example budget and listed price"/><small>Example target budget {money(budget)}</small></div>}<details id="watch-cart"><summary className="blue">Analyze Best Store Splits</summary><CartOptimizer saved={tracked}/></details></section>}
  {tracked.length>0&&<div className="watch-toolbar"><nav className="filter-chips" aria-label="Watchlist categories">{['',...categories].map(name=><button key={name} aria-pressed={name===selectedCategory} onClick={()=>setCategory(name)}>{name||'All Tracked'} ({tracked.filter(product=>!name||product.category===name).length})</button>)}</nav><select aria-label="Sort watchlist" value={order} onChange={event=>setOrder(event.target.value)}><option value="">Default order</option><option value="price">Highest listed price</option></select></div>}
  {preview&&<p className="result-count">Example watchlist · Save an item to start your own list.</p>}
  {filtered.length>0?<ul className="watchlist-grid">{filtered.map(product=>{
   const best=product.listings[0];
   const target=examples.find(([slug])=>slug===product.slug)?.[1];
   return <li key={product.slug}>
    <a className="watch-product" href={'/compare/'+product.slug}><img src={product.image} alt={product.title} width="70" height="70"/><span><strong>{product.title}</strong><small>Lowest listed price</small><b>{money(best.price)} at {best.store}</b></span></a>
    {preview?<div className="watch-demo-target"><small>Example target price</small><strong>{money(target)}</strong><small>{best.price<=target?'Target hit':money(best.price-target)+' above target'}</small></div>:<LocalTarget product={product} demo={demo}/>}
    <div className="watch-actions"><a className="blue" href={'/compare/'+product.slug}>Compare Prices</a><button className="text-button" aria-label={(preview?'Track ':'Remove ')+product.title} onClick={()=>toggleWatch(product)}>{preview?'Track this item':'Stop tracking'}</button></div>
   </li>;
  })}</ul>:<div className="empty">Your watchlist is empty. <a className="text-button" href="/search">Browse products</a> to save a comparison.</div>}
  {options.length>0&&<form id="watchlist-add" className="page-callout watch-add" onSubmit={event=>{
   event.preventDefault();
   const form=event.currentTarget;
   const selected=options.find(product=>product.slug===new FormData(form).get('product'));
   if(selected){toggleWatch(selected);form.reset();}
  }}>
   <label htmlFor="watch-add-product">Add an item to your watchlist</label>
   <div className="inline-form"><select id="watch-add-product" name="product" defaultValue="" required>
    <option value="" disabled>Select a catalog product</option>
    {options.map(product=><option value={product.slug} key={product.slug}>{product.title}</option>)}
   </select><button className="primary">Track price</button></div>
  </form>}
 </>;
}

export function DuelPicker({products,initial}) {
 const [left,setLeft]=useState(initial?.[0]??products[0]?.slug??'');
 const [right,setRight]=useState(initial?.[1]??products[1]?.slug??'');
 if(products.length<2)return <div className="empty">Two catalog products are needed to create a duel.</div>;
 const pick=[[left,setLeft,'duel-left','First product'],[right,setRight,'duel-right','Second product']];
 return <div className="relative grid gap-4 md:grid-cols-2">
  {pick.map(([value,setValue,id,label])=>{
   const product=products.find(item=>item.slug===value);
   return <div key={id} className="card p-5">
    <label htmlFor={id} className="text-xs font-semibold text-slate-500">{label}</label>
    <select id={id} className="input mt-2" value={value} onChange={event=>setValue(event.target.value)}>{products.map(item=><option key={item.slug} value={item.slug}>{item.title}</option>)}</select>
    {product&&<div className="mt-4 flex items-center gap-4 rounded-2xl bg-brand-soft p-4">
     <img src={product.image} alt={product.title} width="96" height="96" className="h-24 w-24 shrink-0 object-contain mix-blend-multiply"/>
     <div className="min-w-0"><p className="line-clamp-2 text-sm font-semibold">{product.title}</p><p className="mt-1 text-xl font-extrabold">{money(product.listings[0].price)}</p><p className="text-xs text-slate-500">Lowest at {product.listings[0].store}</p></div>
    </div>}
   </div>;
  })}
  <span aria-hidden="true" className="absolute left-1/2 top-1/2 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink text-sm font-black text-white ring-4 ring-white md:grid">VS</span>
  <div className="md:col-span-2">{left===right?<p className="text-sm font-semibold text-rose-600">Choose two different products.</p>:<a className="btn-orange px-8 py-3.5 text-base" href={'/vs/'+left+'-vs-'+right}>Compare side by side →</a>}</div>
 </div>;
}
