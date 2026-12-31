'use client';
import {useState} from 'react';
import {categories,matchProduct,toSlug} from '../lib/browse.mjs';

export function LiveSearch({products,initialQuery}){
 const [term,setTerm]=useState(initialQuery);
 const query=term.trim();
 const matches=query&&!query.includes('://')?matchProduct(query,products).slice(0,5):[];
 const matchingCategories=categories.filter(([label,key])=>query&&(label+' '+key).toLowerCase().includes(query.toLowerCase())).slice(0,5);
 return <div className="route-panel"><form className="route-search" action="/search">
  <label htmlFor="live-query">Product name</label><input id="live-query" name="q" type="search" value={term} onChange={event=>setTerm(event.target.value)}/><button className="blue">Search</button>
 </form>
 {(matches.length>0||matchingCategories.length>0)&&query!==initialQuery&&<ul className="suggestions" aria-label="Search suggestions">
  {matches.map(product=><li key={product.slug}><a href={'/compare/'+product.slug}>{product.title}</a></li>)}
  {matchingCategories.map(([label,key])=><li key={key}><a href={'/category/'+toSlug(key)}>{label} category</a></li>)}
 </ul>}
 </div>;
}
