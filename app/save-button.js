'use client';
import {Heart} from './icons';
import {useWatchlist} from './hooks';

export function SaveProduct({product}) {
 const {watchlist, toggleWatch}=useWatchlist();
 const saved=watchlist.includes(product.slug);
 return <button type="button" className="icon-button save-deal" aria-pressed={saved} aria-label={(saved?'Remove ':'Save ')+product.title+(saved?' from':' to')+' wishlist'} onClick={()=>toggleWatch({slug:product.slug})}><Heart size={17} fill={saved?'currentColor':'none'}/></button>;
}
