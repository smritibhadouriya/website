'use client';
import Link from 'next/link';
import {ArrowRight,TrendingDown} from './icons';
import {Rating,StoreBrand} from './store-brand';
import {SaveProduct} from './save-button';
import {CompareToggle} from './compare-tray';
import {money} from '../lib/sample.mjs';

// Card markup lives in a client component so the page's RSC payload carries only the small `d`
// object below instead of a second copy of every card's HTML (keeps text-to-HTML ratio healthy).
// d: [slug,title,image,category,label,tone,badge,price,mrp,sub,store,stores,save,note,rating,reviews,tags,level,second]
// second=1 means a second photo exists at <image>-b.jpg (shown through the hover "portal").
export function ProductCardView({d}){
 const [slug,title,image,category,label,tone,badge,price,mrp,sub,store,stores,save,note,rating,reviews,tags,level,second]=d;
 const thumb=/\/products\/[^/]+\.jpg$/.test(image);
 const src=thumb?image.replace(/\.jpg$/,'-600.jpg'):image;
 const Heading=level===2?'h2':'h3';
 const href='/compare/'+slug;
 const lite={slug,title,image,category,listings:[{store,price}]};
 return <article className={'product-card reveal tone-'+tone}>
  <div className="product-media">
   <div className="product-save"><SaveProduct product={lite}/></div>
   <Link href={href} tabIndex={-1} aria-hidden="true" className={'pc-img'+(second&&thumb?' has-portal':'')}><img src={src} alt={title} width="240" height="240" loading="lazy"/>{second&&thumb?<span className="pc-portal" style={{'--portal':'url('+image.replace(/\.jpg$/,'-b-600.jpg')+')'}}/>:null}</Link>
  </div>
  <div className="pc-body">
   <p className="pc-brand">{label}</p>
   <Heading className="pc-title"><Link href={href}>{title}</Link></Heading>
   <div className="pc-rating"><Rating product={{rating,reviews}}/></div>
   {tags?.length>0&&<p className="pc-tags">{tags.join(' · ')}</p>}
   <div className="pc-foot">
    <p className="pc-price"><strong className="num">{money(price)}</strong>{mrp>price&&<s className="num">{money(mrp)}</s>}{badge&&<span className="pc-off">{badge}</span>}</p>
    <p className="pc-sub">{sub}</p>
    {note?<p className="pc-save">{note}</p>:save>0&&<p className="pc-save"><TrendingDown size={13}/>{'Save '+money(save)}<span className="pc-vs"> vs highest</span></p>}
    <div className="pc-store"><StoreBrand store={store}/>{stores>1&&<span className="pc-count">{stores+' stores'}</span>}</div>
   </div>
  </div>
  <div className="product-actions">
   <CompareToggle product={lite}/>
   <Link href={href} className="product-cta" tabIndex={-1} aria-hidden="true">View prices <ArrowRight size={14}/></Link>
  </div>
 </article>;
}
