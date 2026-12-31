'use client';

import {useEffect,useState} from 'react';
import {money} from '../lib/sample.mjs';

export function PriceReport({email,slug}){
 const [draft,setDraft]=useState('');
 function prepare(event){
  event.preventDefault();
  const data=new FormData(event.currentTarget);
  const details=['Product: '+data.get('product'),'Store: '+data.get('store'),'Price shown at store: '+money(Number(data.get('price'))),'Details: '+data.get('details')].join('\n');
  setDraft(details);
 }
 return <form className="route-panel" onSubmit={prepare}>
  <h2>Report a wrong price</h2>
  <label>Product URL or slug<input name="product" defaultValue={slug} required maxLength={300}/></label>
  <label>Store<input name="store" required maxLength={80}/></label>
  <label>Price shown at store (INR)<input name="price" type="number" min="1" max="10000000" required/></label>
  <label>Details <span>(optional)</span><textarea name="details" maxLength={600} rows={3}/></label>
  <button className="blue">Prepare report</button>
  {draft&&<div role="status">
   {email?<a className="text-button" href={'mailto:'+email+'?subject='+encodeURIComponent('PriceVS wrong price report')+'&body='+encodeURIComponent(draft)}>Open report in your email app</a>:<><p>Support email is pending configuration. Keep this report for your records.</p><textarea aria-label="Prepared price report" value={draft} readOnly rows={5}/></>}
  </div>}
 </form>;
}

export function CartOptimizer({saved}){
 if(!saved.length)return null;
 const split=saved.reduce((total,product)=>total+product.listings[0].price,0);
 const single=saved[0].listings.flatMap(({store})=>{
  const offers=saved.map(product=>product.listings.find(listing=>listing.store===store));
  return offers.every(Boolean)?[{store,total:offers.reduce((sum,offer)=>sum+offer.price,0)}]:[];
 }).sort((a,b)=>a.total-b.total)[0];
 return <section className="route-prose"><h2>Cart optimizer</h2><p>One of each saved product, using listed prices before shipping and checkout offers.</p>
  <p><strong>Lowest across stores</strong> {money(split)}</p>
  <p><strong>Best single store</strong> {single?single.store+' · '+money(single.total):'No catalog store lists every saved product.'}</p>
  {single&&single.total>split&&<p>Split-store difference before shipping: {money(single.total-split)}</p>}
 </section>;
}

export function CheckoutEstimate({listings}){
 const [store,setStore]=useState(listings[0].store);
 const [shipping,setShipping]=useState('');
 const [discount,setDiscount]=useState('');
 const listing=listings.find(item=>item.store===store);
 const valid=shipping!==''&&Number(shipping)>=0&&Number(discount)>=0;
 const total=Math.max(0,listing.price+Number(shipping)-Number(discount));
 return <details className="route-panel estimate-panel"><summary>Estimate checkout price</summary>
  <p>Enter the shipping fee and discount shown by the store for your order.</p>
  <label>Store<select value={store} onChange={event=>{setStore(event.target.value);setShipping('');setDiscount('');}}>{listings.map(item=><option key={item.store}>{item.store}</option>)}</select></label>
  <p>Listed price: {money(listing.price)}</p>
  <label>Shipping fee (INR)<input type="number" value={shipping} min="0" onChange={event=>setShipping(event.target.value)} placeholder="Enter 0 for free shipping"/></label>
  <label>Bank or coupon discount (INR)<input type="number" value={discount} min="0" onChange={event=>setDiscount(event.target.value)} placeholder="Optional"/></label>
  <p role="status">{valid?'Estimated checkout price: '+money(total):'Enter shipping to calculate an estimate.'}</p>
 </details>;
}

export function CheckoutTerms({listings}){
 // Zero shipping or discount values were never checked at the store, so they read as "Check store".
 const options=listings.map(item=>({...item,shipping:item.discount>0?item.shipping:null,discount:item.discount>0?item.discount:null})).filter(item=>item.discount!=null||item.delivery||item.returns);
 if(!options.length)return null;
 return <div className="checkout-terms"><h3>Store checkout details</h3><div className="checkout-scroll"><table>
  <thead><tr><th>Store</th><th>Price</th><th>Shipping</th><th>Discount</th><th>Estimated total</th><th>Delivery</th><th>Returns</th></tr></thead>
  <tbody>{options.map(item=><tr key={item.store}><th scope="row">{item.store}</th><td>{money(item.price)}</td>
   <td>{item.shipping==null?'Check store':money(item.shipping)}</td><td>{item.discount==null?'Check store':money(item.discount)}</td>
   <td>{item.shipping==null||item.discount==null?'Check store':money(Math.max(0,item.price+item.shipping-item.discount))}</td>
   <td>{item.delivery||'Check store'}</td><td>{item.returns||'Check store'}</td></tr>)}</tbody>
 </table></div></div>;
}

export function LocalTarget({product,demo}){
 const key='pricevs:target:'+product.slug;
 const [value,setValue]=useState('');
 const [target,setTarget]=useState(null);
 const [status,setStatus]=useState('');
 useEffect(()=>{
  try{
   const saved=Number(localStorage.getItem(key));
   if(saved>0){setTarget(saved);setValue(String(saved));}
  }catch{}
 },[key]);
 function submit(event){
  event.preventDefault();
  const next=Number(value)||null;
  setTarget(next);
  try{
   if(next===null)localStorage.removeItem(key);
   else localStorage.setItem(key,String(next));
   setStatus(next===null?'Target cleared.':'Target saved in this browser.');
  }catch{setStatus('Browser storage is unavailable.');}
 }
 const meets=target!==null&&product.listings[0].price<=target;
 return <form className="watch-target" onSubmit={submit}>
  <label>Target price for {product.title}<input type="number" min="1" max="10000000" value={value} onChange={event=>setValue(event.target.value)} placeholder="Amount in INR"/></label>
  <button className="blue">Save target</button>
  <small role="status">{target!==null?(meets?(demo?'Sample price meets target.':'Current listed price meets target.'):'Target not met.'):status}</small>
 </form>;
}
