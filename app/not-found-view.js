'use client';
import Link from 'next/link';
import {ArrowRight,Search} from './icons';

// Client view: the root layout embeds the 404 tree in every page's RSC payload, so it stays a tiny reference.
export function NotFoundView(){
 return <main className="wrap nf">
  <p className="num text-brand">404</p>
  <h1>This page could not be found</h1>
  <p>The product or page may have moved, or the link may be wrong. Search for a product or start from a category.</p>
  <form action="/search" role="search" className="hsearch nf-search"><Search size={17}/><input type="search" name="q" aria-label="Search products" placeholder="Search iPhone 16, AirPods, niacinamide serum…" required/><button>Compare</button></form>
  <ul className="nf-links">
   <li><Link href="/">Home <ArrowRight size={14}/></Link></li>
   <li><Link href="/category/electronics">Electronics <ArrowRight size={14}/></Link></li>
   <li><Link href="/category/beauty-care">Beauty <ArrowRight size={14}/></Link></li>
   <li><Link href="/top-drops">Today’s price drops <ArrowRight size={14}/></Link></li>
  </ul>
 </main>;
}
