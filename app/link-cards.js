'use client';
import Link from 'next/link';

// Index-page building blocks as client components: the RSC payload carries only [href,title,sub,image]
// rows instead of a second copy of every card's markup.
export function LinkCards({items,level=2}){
 const Heading=level===3?'h3':'h2';
 return <ul className="lcards">{items.map(([href,title,sub,image])=><li key={href}><Link href={href} className="lcard">
  {image&&<span className="lcard-img"><img src={image} alt={title} width="80" height="80" loading="lazy"/></span>}
  <span><Heading>{title}</Heading><span>{sub}</span></span>
 </Link></li>)}</ul>;
}

export function PriceRows({items}){
 return <ul className="price-rows">{items.map(([href,title,price])=><li key={href}><Link href={href}><span>{title+' price'}</span><strong>{price}</strong></Link></li>)}</ul>;
}
