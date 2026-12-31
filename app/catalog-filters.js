'use client';
import {StoreBrand} from './store-brand';
import {toSlug} from '../lib/browse.mjs';

// Catalog filter form and sort menu. Client components so category pages send only the current
// filter values and the brand/store lists, not a second copy of this markup in the RSC payload.
export function SortSelect({form,sort}){
 return <select form={form} defaultValue={sort} name="sort"><option value="">Featured</option><option value="drop">Highest Price Drop</option><option value="price-asc">Lowest Price</option><option value="price-desc">Highest Price</option><option value="name">Product Name</option></select>;
}

export function CatalogFilters({v,showSearch,searchField,filterId,action,brands,storeNames}){
 const {store,brand,low,layout}=v;
 const sortControl=<SortSelect form={filterId} sort={v.sort}/>;
 return <form id={filterId} className="route-filters" action={action}>
  {layout==='list'&&<input type="hidden" name="view" value="list"/>}
  {showSearch&&(searchField==='hidden'?<input name="q" value={v.q} type="hidden"/>:<label>Product name<input name="q" defaultValue={v.q} type="search"/></label>)}
  {!showSearch&&<div className="filter-heading"><strong>Filters</strong><a className="text-button" href={action}>Clear All</a></div>}
  <label className="route-checkbox filter-low"><input type="checkbox" name="low" value="1" defaultChecked={low}/> Lowest in 30 days</label>
  {showSearch?<><label>Brand<select defaultValue={brand} name="brand"><option value="">All brands</option>{brands.map(item=><option key={item} value={toSlug(item)}>{item}</option>)}</select></label>
  <label>Store<select defaultValue={store} name="store"><option value="">All stores</option>{storeNames.map(item=><option key={item}>{item}</option>)}</select></label></>:<>
   <fieldset className="filter-options"><legend>Brand</legend><label><input type="radio" name="brand" value="" defaultChecked={!brand}/> All brands</label>{brands.map(item=><label key={item}><input type="radio" name="brand" value={toSlug(item)} defaultChecked={brand===toSlug(item)}/> {item}</label>)}</fieldset>
   <fieldset className="filter-options"><legend>Store</legend><label><input type="radio" name="store" value="" defaultChecked={!store}/> All stores</label>{storeNames.map(item=><label key={item}><input type="radio" name="store" value={item} defaultChecked={store===item}/> <StoreBrand store={item}/></label>)}</fieldset>
  </>}
  <fieldset className="filter-price"><legend>Price Range</legend><label>Minimum<input aria-label="Minimum price" name="min" defaultValue={v.min} type="number" min="0" placeholder="₹ Min"/></label><label>Maximum<input aria-label="Maximum price" name="max" defaultValue={v.max} type="number" min="1" placeholder="₹ Max"/></label></fieldset>
  <label>Minimum discount (%)<input name="discount" defaultValue={v.discount} type="number" min="0" max="100"/></label>
  <label>Minimum store price gap (%)<input name="gap" defaultValue={v.gap} type="number" min="0" max="100"/></label>
  {showSearch&&<label>Sort{sortControl}</label>}
  <button className="blue">Apply filters</button>{showSearch&&<a className="text-button" href={action}>Clear</a>}
 </form>;
}
