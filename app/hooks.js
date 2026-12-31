'use client';
import {useEffect,useState} from 'react';

const watchlistKey='pricevs:watchlist';
const recentKey='pricevs:recent';

export function readList(key){
 try{
  const saved=JSON.parse(localStorage.getItem(key)??'[]');
  return Array.isArray(saved)?saved.filter(slug=>typeof slug==='string'):[];
 }catch{return [];}
}

export function rememberView(slug){
 try{localStorage.setItem(recentKey,JSON.stringify([slug,...readList(recentKey).filter(item=>item!==slug)].slice(0,12)));}catch{}
}

export function useRecentlyViewed(){
 const [recent,setRecent]=useState([]);
 useEffect(()=>setRecent(readList(recentKey)),[]);
 return recent;
}

export function useWatchlist(){
 const [watchlist,setWatchlist]=useState([]);
 const [watchStatus,setWatchStatus]=useState('');
 useEffect(()=>{
  const read=()=>setWatchlist(readList(watchlistKey));
  read();
  window.addEventListener('pricevs:watchlist-change',read);
  window.addEventListener('storage',read);
  return ()=>{
   window.removeEventListener('pricevs:watchlist-change',read);
   window.removeEventListener('storage',read);
  };
 },[]);
 function toggleWatch(product){
  const current=readList(watchlistKey);
  const saved=current.includes(product.slug);
  const next=saved?current.filter(slug=>slug!==product.slug):[...current,product.slug];
  setWatchlist(next);
  try{
   localStorage.setItem(watchlistKey,JSON.stringify(next));
   window.dispatchEvent(new Event('pricevs:watchlist-change'));
   setWatchStatus(saved?'Removed from wishlist.':'Saved to your wishlist.');
  }catch{
   setWatchStatus('Wishlist changes are available until you reload this page.');
  }
 }
 return {watchlist,watchStatus,toggleWatch};
}
