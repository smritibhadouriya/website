import {Fragment} from 'react';
import {StoreBrand} from './store-brand';
import {JsonLd} from './json-ld';
import {breadcrumbLd} from '../lib/seo.mjs';
import {Footer} from './footer';
import {SiteNav} from './site-nav';
import {ProductCard} from './product-card';
import {CatalogFilters,SortSelect} from './catalog-filters';
import {money} from '../lib/sample.mjs';
import {brandOf, toSlug} from '../lib/browse.mjs';

export function RoutePage({title, description, demo, section, crumb=title, actions, className='', children}) {
 // Visible breadcrumb and its BreadcrumbList structured data share one list.
 const current=section&&!section.href?section.label:crumb;
 const trail=[['Home','/'],...(section?.href?[[section.label,section.href]]:[]),...(current?[[current]]:[])];
 return <>
  <SiteNav/>
  <div className="page-hero">
   <div className="wrap">
    <nav className="breadcrumb" aria-label="Breadcrumb">{trail.map(([label,href],index)=><Fragment key={label+index}>{index>0&&<span aria-hidden="true">/</span>}{href?<a href={href}>{label}</a>:<span aria-current="page" className="truncate">{label}</span>}</Fragment>)}</nav>
    {trail.length>1&&<JsonLd data={breadcrumbLd(trail)}/>}
    {title&&<div className="route-heading"><div><h1>{title}</h1>
    {description&&<p className="route-description">{description}</p>}</div>{actions}</div>}
    {demo&&<p className="route-demo">Sample catalog · illustrative prices</p>}
   </div>
  </div>
  <main className={'shell route-main '+className}>
   {children}
  </main>
  <Footer/>
 </>;
}

/** headingLevel: 2 when the grid sits right under the page's h1, else 3. */
export function ProductGrid({products, priceFor, noteFor, layout, headingLevel=2}) {
 if(!products.length)return <div className="empty">No matching products are available in the catalog yet.</div>;
 return <div className={'product-grid-v2'+(layout==='list'?' is-list':'')}>{products.map(product=><ProductCard key={product.slug} product={product} priceFor={priceFor} note={noteFor?.(product)} headingLevel={headingLevel} showHighlights/>)}</div>;
}

export function CatalogResults({products, query, action, showSearch=true, searchField='visible'}) {
 const value=key=>typeof query[key]==='string'?query[key]:'';
 const store=value('store'), brand=value('brand'), max=Number(value('max'))||Infinity, min=Math.max(0,Number(value('min'))||0);
 const layout=value('view')==='list'?'list':'grid';
 const filterId=showSearch?undefined:'catalog-filters';
 const low=value('low')==='1';
 const minimumDiscount=Math.min(100,Math.max(0,Number(value('discount'))||0));
 const gap=Math.min(100,Math.max(0,Number(value('gap'))||0));
 const visible=products.filter(product=>{
  const price=selectedPrice(product,store);
  const historyLow=product.history.length?Math.min(...product.history.map(entry=>entry.price)):null;
  const highest=product.listings.at(-1).price;
  const hasDiscount=!minimumDiscount||product.listings.some(listing=>(!store||listing.store===store)&&listing.discount!=null&&100*listing.discount/listing.price>=minimumDiscount);
  const spreadPercent=100*(highest-product.listings[0].price)/highest;
  return hasDiscount&&spreadPercent>=gap&&(!brand||toSlug(brandOf(product)??'')===brand)&&price>=min&&price<=max&&Number.isFinite(price)&&(!low||(historyLow!==null&&price<=historyLow));
 });
 if(value('sort')==='price-asc') visible.sort((a,b)=>selectedPrice(a,store)-selectedPrice(b,store));
 if(value('sort')==='price-desc') visible.sort((a,b)=>selectedPrice(b,store)-selectedPrice(a,store));
 if(value('sort')==='name') visible.sort((a,b)=>a.title.localeCompare(b.title));
 if(value('sort')==='drop') visible.sort((a,b)=>(b.dropPercent??0)-(a.dropPercent??0));
 const perPage=showSearch?Math.max(visible.length,1):9;
 const pages=Math.ceil(visible.length/perPage);
 const page=Math.min(Math.max(1,parseInt(value('page'),10)||1),pages||1);
 const pageItems=visible.slice((page-1)*perPage,page*perPage);
 function pageLink(next,view=layout){
  const params=new URLSearchParams(Object.entries(query).filter(([key,value])=>key!=='page'&&typeof value==='string'&&value));
  if(next>1)params.set('page',next);
  if(view==='list')params.set('view',view);
  else params.delete('view');
  return action+(params.size?'?'+params:'');
 }
 const sortControl=<SortSelect form={filterId} sort={value('sort')}/>;
 const brands=[...new Set(products.map(brandOf).filter(Boolean))].sort();
 const storeNames=[...new Set(products.flatMap(product=>product.listings.map(listing=>listing.store)))].sort();
 return <div className={showSearch?undefined:'category-results'}>
  <CatalogFilters v={{q:value('q'),store,brand,min:value('min'),max:value('max'),discount:value('discount'),gap:value('gap'),sort:value('sort'),low,layout}} showSearch={showSearch} searchField={searchField} filterId={filterId} action={action} brands={brands} storeNames={storeNames}/>
  <div className="catalog-results">
   <div className="result-toolbar"><p className="result-count">Showing {pageItems.length} of {visible.length} {visible.length===1?'product':'products'}</p>{!showSearch&&<div className="flex flex-wrap items-center gap-1"><label>Sort {sortControl}</label><a className={'chip '+(layout==='grid'?'chip-on':'')} aria-current={layout==='grid'?'true':undefined} href={pageLink(page,'grid')}>Grid</a><a className={'chip '+(layout==='list'?'chip-on':'')} aria-current={layout==='list'?'true':undefined} href={pageLink(page,'list')}>List</a></div>}</div>
   <ProductGrid products={pageItems} layout={layout} priceFor={store?product=>selectedPrice(product,store):undefined}/>
   {pages>1&&<nav className="catalog-pagination" aria-label="Product pages">{page>1&&<a href={pageLink(page-1)}>‹ Previous</a>}<span aria-current="page">{page} / {pages}</span>{page<pages&&<a href={pageLink(page+1)}>Next ›</a>}</nav>}
  </div>
 </div>;
}

function selectedPrice(product,store) {
 return store?(product.listings.find(listing=>listing.store===store)?.price??Infinity):product.listings[0].price;
}

