import {emi,historyStats,unitPrice} from '../../lib/product-details.mjs';
import {pageMeta} from '../../lib/seo.mjs';
import Link from 'next/link';
import {ArrowRight,Award,BadgePercent,Check,ExternalLink,Plus,Star,TrendingDown,X} from '../icons';
import {catalog} from '../../lib/catalog';
import {brandOf,toSlug} from '../../lib/browse.mjs';
import {compact,go,money,offPercent} from '../../lib/sample.mjs';
import {RoutePage} from '../route-ui';
import {StoreBrand} from '../store-brand';
import {CompareSync} from '../compare-tray';

const compareLimit=4;

export const metadata=pageMeta({title:'Compare Products Side by Side',description:'Compare up to four products from the same category on price, rating, discount and store availability.',path:'/compare-products',noindex:true});

const low30=product=>product.history?.length?Math.min(...product.history.map(entry=>entry.price)):null;

export default async function Page({searchParams}){
 const query=await searchParams;
 const {products,demo}=await catalog();
 const wanted=(typeof query.items==='string'?query.items:'').split(',').map(slug=>slug.trim()).filter(Boolean);
 const found=[...new Set(wanted)].map(slug=>products.find(product=>product.slug===slug)).filter(Boolean);
 const category=found[0]?.category;
 const items=found.filter(product=>product.category===category).slice(0,compareLimit);
 const link=slugs=>'/compare-products?'+new URLSearchParams({items:slugs.join(',')});
 const slugs=items.map(product=>product.slug);
 const suggestions=category?products.filter(product=>product.category===category&&!slugs.includes(product.slug)):[];

 if(items.length<2){
  return <RoutePage title="Compare products side by side" description="Tap “Compare” on any two to four products from the same category, then open the comparison." demo={demo}>
   <CompareSync products={items}/>
   <div className="empty">
    <p className="text-base font-semibold text-ink">{items.length?'Add one more '+category+' product to compare.':'No products selected yet.'}</p>
    <p className="mt-1">Look for the <b>Compare</b> button on product cards in any category.</p>
    <div className="mt-5 flex flex-wrap justify-center gap-2"><Link href="/category/electronics" className="btn-dark">Browse electronics</Link><Link href="/category/beauty-care" className="btn-outline">Browse beauty</Link></div>
   </div>
   {suggestions.length>0&&<Suggestions category={category} items={suggestions} slugs={slugs} link={link}/>}
  </RoutePage>;
 }

 const prices=items.map(product=>product.listings[0].price);
 const cheapest=Math.min(...prices);
 const ratings=items.map(product=>product.rating??0);
 const topRating=Math.max(...ratings);
 const offs=items.map(product=>offPercent(product)??0);
 const topOff=Math.max(...offs);
 const stores=[...new Set(items.flatMap(product=>product.listings.map(listing=>listing.store)))];
 const winner=(label,value,pick)=>{const product=items.find(pick);return product&&{label,value,product};};
 const highlights=[
  winner('Lowest price',money(cheapest),product=>product.listings[0].price===cheapest),
  topRating>0&&winner('Top rated',topRating.toFixed(1)+' ★',product=>product.rating===topRating),
  topOff>0&&winner('Biggest discount',topOff+'% off',product=>offPercent(product)===topOff),
 ].filter(Boolean);
 const specLabels=[...new Set(items.flatMap(product=>(product.specs??[]).map(([label])=>label)))];
 let cellKey=0;
 const cell=(content,best)=><td key={cellKey++} className={best?'is-best':undefined}>{content}</td>;

 return <RoutePage title={'Compare '+items.length+' '+String(category).toLowerCase()} description="Prices, discounts, ratings and every store’s price side by side. The best value in each row is highlighted." section={{label:'Compare products'}} demo={demo} className="compare-products">
  <CompareSync products={items}/>
  <ul className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">{highlights.map(({label,value,product})=>{
   const Icon=label==='Lowest price'?TrendingDown:label==='Top rated'?Award:BadgePercent;
   return <li key={label} className="card flex min-w-0 items-center gap-3 p-4">
    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-emerald-50 text-emerald-600"><Icon size={20}/></span>
    <span className="min-w-0"><span className="block text-xs font-semibold text-slate-500">{label}</span><span className="block truncate text-sm font-bold">{product.title}</span><span className="text-sm font-extrabold text-emerald-700">{value}</span></span>
   </li>;
  })}</ul>

  <div className="compare-matrix" tabIndex={0} role="region" aria-label="Product comparison table">
   <table>
    <thead><tr>
     <th scope="col" className="sr-only">Feature</th>
     {items.map(product=><th scope="col" key={product.slug}>
      <div className="relative">
       <Link href={link(slugs.filter(slug=>slug!==product.slug))} aria-label={'Remove '+product.title} className="absolute right-0 top-0 grid h-7 w-7 place-items-center rounded-full bg-slate-100 text-slate-500 hover:bg-ink hover:text-white"><X size={14}/></Link>
       <div className="compare-photo"><img src={product.image} alt={product.title} width="110" height="110"/></div>
       <p className="mt-3 text-xs font-semibold text-slate-500">{brandOf(product)??product.category}</p>
       <Link href={'/compare/'+product.slug} className="mt-1 line-clamp-2 block min-h-[2.5rem] text-sm font-bold leading-5 text-ink hover:text-brand">{product.title}</Link>
       <a className="btn-orange mt-3 w-full" href={go(product.slug,product.listings[0].store)} target="_blank" rel="sponsored noopener">Buy at {product.listings[0].store} <ExternalLink size={14}/></a>
      </div>
     </th>)}
     {items.length<compareLimit&&suggestions.length>0&&<th scope="col" className="compare-add"><a href="#add-more" className="flex h-full min-h-[220px] flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-200 text-sm font-semibold text-slate-500 hover:border-brand hover:text-brand"><Plus size={22}/>Add product</a></th>}
    </tr></thead>
    <tbody>
     <tr className="group-row"><th colSpan={items.length+2}>Price</th></tr>
     <tr><th scope="row">Lowest price</th>{items.map(product=>cell(<><strong className="text-lg">{money(product.listings[0].price)}</strong>{product.listings[0].price===cheapest&&<span className="win-tag">Cheapest</span>}</>,product.listings[0].price===cheapest))}</tr>
     <tr><th scope="row">MRP</th>{items.map(product=>cell(product.mrp?<span className="text-slate-500 line-through">{money(product.mrp)}</span>:'—'))}</tr>
     <tr><th scope="row">Discount</th>{items.map(product=>cell(offPercent(product)?<b className="text-emerald-700">{offPercent(product)}% off</b>:'—',topOff>0&&offPercent(product)===topOff))}</tr>
     <tr><th scope="row">30-day low</th>{items.map(product=>{const low=low30(product);return cell(low?<>{money(low)}<small className={'block text-xs '+(product.listings[0].price<=low*1.03?'text-emerald-700':'text-amber-600')}>{product.listings[0].price<=low*1.03?'Near the low — good time to buy':'Above the recorded low'}</small></>:'—');})}</tr>
     {items.some(product=>unitPrice(product))&&(()=>{const values=items.map(product=>unitPrice(product)?.value);const bestUnit=Math.min(...values.filter(Boolean));return <tr><th scope="row">Price per unit</th>{items.map((product,index)=>cell(unitPrice(product)?.label??'—',values[index]===bestUnit&&values.filter(Boolean).length>1))}</tr>;})()}
     {items.some(product=>product.listings[0].price>=3000)&&<tr><th scope="row">EMI estimate<small className="block text-xs font-medium">12 months, 15% p.a.</small></th>{items.map(product=>cell(product.listings[0].price>=3000?money(emi(product.listings[0].price))+'/mo':'—'))}</tr>}
     <tr><th scope="row">7-day trend</th>{items.map(product=>{const change=historyStats(product)?.week;return cell(change?<span className={'font-semibold '+(change.amount<0?'text-emerald-700':change.amount>0?'text-rose-600':'text-slate-500')}>{change.amount===0?'No change':(change.amount<0?'↓ ':'↑ ')+money(Math.abs(change.amount))+' ('+Math.abs(change.percent)+'%)'}</span>:'—');})}</tr>
     <tr><th scope="row">Price gap across stores</th>{items.map(product=>cell(product.listings.length>1?money(product.listings.at(-1).price-product.listings[0].price):'—'))}</tr>

     <tr className="group-row"><th colSpan={items.length+2}>Ratings &amp; details</th></tr>
     <tr><th scope="row">Rating</th>{items.map(product=>cell(product.rating?<span className="inline-flex items-center gap-1 font-bold"><Star size={14} className="text-brand" fill="currentColor" strokeWidth={0}/>{product.rating.toFixed(1)}{product.reviews?<small className="font-medium text-slate-500">({compact(product.reviews)})</small>:null}</span>:'—',topRating>0&&product.rating===topRating))}</tr>
     <tr><th scope="row">Brand</th>{items.map(product=>cell(brandOf(product)??'—'))}</tr>
     <tr><th scope="row">Key highlights</th>{items.map(product=>cell(product.highlights?.length?<ul className="space-y-1.5 text-left">{product.highlights.map(item=><li key={item} className="flex gap-1.5 text-xs"><Check size={14} className="mt-px shrink-0 text-emerald-600"/>{item}</li>)}</ul>:'—'))}</tr>

     {specLabels.length>0&&<><tr className="group-row"><th colSpan={items.length+2}>Specifications</th></tr>
     {specLabels.map(label=><tr key={label}><th scope="row">{label}</th>{items.map(product=>cell(product.specs?.find(([name])=>name===label)?.[1]??<span className="text-slate-300">—</span>))}</tr>)}</>}

     <tr className="group-row"><th colSpan={items.length+2}>Store prices</th></tr>
     {stores.map(store=>{
      const row=items.map(product=>product.listings.find(listing=>listing.store===store)?.price);
      const best=Math.min(...row.filter(Boolean));
      return <tr key={store}><th scope="row"><StoreBrand store={store}/></th>{items.map((product,index)=>cell(row[index]?<a href={go(product.slug,store)} target="_blank" rel="sponsored noopener" className="font-semibold hover:text-brand">{money(row[index])}</a>:<span className="text-slate-300">Not listed</span>,row[index]===best&&row.filter(Boolean).length>1))}</tr>;
     })}
     <tr><th scope="row">Stores compared</th>{items.map(product=>cell(product.listings.length))}</tr>
    </tbody>
   </table>
  </div>

  {suggestions.length>0&&items.length<compareLimit&&<Suggestions category={category} items={suggestions} slugs={slugs} link={link}/>}
 </RoutePage>;
}

function Suggestions({category,items,slugs,link}){
 return <section id="add-more" className="mt-10">
  <h2 className="route-subheading mt-0">Add more {category}</h2>
  <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">{items.slice(0,8).map(product=><li key={product.slug}><Link href={link([...slugs,product.slug])} className="card lift flex items-center gap-3 p-3">
   <img src={product.image} alt={product.title} width="56" height="56" loading="lazy" className="h-14 w-14 shrink-0 object-contain mix-blend-multiply"/>
   <span className="min-w-0"><span className="line-clamp-2 text-xs font-semibold">{product.title}</span><span className="mt-0.5 flex items-center gap-1 text-xs font-bold text-brand"><Plus size={12}/>Add · {money(product.listings[0].price)}</span></span>
  </Link></li>)}</ul>
  <p className="mt-4 text-sm"><Link href={'/category/'+toSlug(category)} className="inline-flex items-center gap-1 font-semibold text-brand">Browse all {category} <ArrowRight size={14}/></Link></p>
 </section>;
}
