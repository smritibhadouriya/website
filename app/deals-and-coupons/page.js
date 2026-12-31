import {IndexIntro} from '../listing-prose';
import {pageMeta} from '../../lib/seo.mjs';
import {catalog} from '../../lib/catalog';
import {RoutePage} from '../route-ui';
import {Form} from '../email-form';
import {OfferGrid} from '../offer-grid';

export const metadata=pageMeta({title:['Coupons & Bank Offers Today: Amazon, Flipkart, Nykaa','Coupons & Bank Card Offers Today'],description:'Latest promo codes, credit and debit card offers, and live sales on Amazon, Flipkart and Nykaa, listed only after they are checked.',path:'/deals-and-coupons'});
export const revalidate=60;
const types=[['','All Offers'],['coupon','Promo Codes'],['bank','Bank Card Discounts'],['sale','Live & Upcoming Sales'],['upi','UPI & Wallet Offers']];
const banks=['HDFC Bank','SBI Card','ICICI Bank','Axis Bank','OneCard','Amazon Pay ICICI'];

export default async function Page({searchParams}){
 const params=await searchParams;
 const {offers=[],demo,sales={}}=await catalog();
 const type=types.some(([key])=>key===params.type)?params.type:'';
 const store=typeof params.store==='string'?params.store:'';
 const q=typeof params.q==='string'?params.q.trim():'';
 const bank=banks.includes(params.bank)?params.bank:'';
 const visible=offers.filter(offer=>(!store||offer.store===store)&&(!bank||offer.bank===bank||(offer.type==='bank'&&offer.title.toLowerCase().includes(bank.split(' ')[0].toLowerCase())))&&[offer.title,offer.code,offer.store].filter(Boolean).join(' ').toLowerCase().includes(q.toLowerCase()));
 function filterLink(filters){
  const query=new URLSearchParams(Object.entries({q,store,type,bank,...filters}).filter(([,value])=>value));
  return '/deals-and-coupons'+(query.size?'?'+query:'');
 }
 const matches=visible.filter(offer=>type?offer.type===type:offer.type!=='sale');
 const featured=offers.filter(offer=>offer.type==='sale');
 return <RoutePage title="Coupons, Bank Offers & Sale Hub" description="Save extra with promo codes, credit and debit card offers, and store sales." section={{label:'Deals & coupons'}} className="coupons-page">
  <p className="offer-summary"><strong>{offers.length} {demo?'sample':'verified'} {offers.length===1?'offer':'offers'}</strong>{demo&&' · Preview codes and discounts'}</p>
  <section className="route-card bank-picker">
   <h2>Select Your Cards to See Discounts</h2>
   <nav className="filter-chips" aria-label="Bank cards">{banks.map(name=><a key={name} aria-current={name===bank?'page':undefined} href={filterLink({bank:name===bank?'':name,type:name===bank?'':'bank'})}>{name}</a>)}</nav>
   <small>{bank?visible.length+' offers for '+bank:'Choose a card to filter available offers.'}</small>
  </section>
  <nav className="offer-tabs" aria-label="Offer type">{types.map(([value,label])=><a key={value} aria-current={type===value?'page':undefined} href={filterLink({type:value,bank:value==='bank'?bank:''})}>{label} ({offers.filter(offer=>!value||offer.type===value).length})</a>)}</nav>
  <form className="route-panel directory-search offer-search" action="/deals-and-coupons">
   <input type="hidden" name="type" value={type}/>
   {bank&&<input type="hidden" name="bank" value={bank}/>}
   <select name="store" aria-label="Store" defaultValue={store}><option value="">All stores</option>{[...new Set(offers.map(offer=>offer.store))].sort().map(name=><option key={name}>{name}</option>)}</select>
   <input type="search" name="q" aria-label="Search offers" placeholder="Search offers or coupon codes" defaultValue={q}/>
   <button className="blue">Filter offers</button>
  </form>
  <OfferGrid offers={matches}/>
  {!type&&featured.length>0&&<><h2 className="route-subheading">Featured Sales</h2><OfferGrid offers={featured}/></>}
  {Object.keys(sales).length>0&&<><h2 className="route-subheading">Seasonal Collections</h2><div className="route-grid">{Object.entries(sales).map(([slug,sale])=><a className="route-card" key={slug} href={'/sale/'+slug}><h2>{sale.title}</h2><p>{sale.description}</p></a>)}</div></>}
  <section className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4"><div><h2 className="font-bold">Never Miss a Coupon or Bank Offer</h2><p className="text-xs text-slate-600">Subscribe to receive price drops and deals by email.</p></div><Form/></section>
  <IndexIntro heading="How to use coupons and bank offers">
   <p>Coupons are codes you enter at checkout; bank offers are instant discounts or cashback for paying with a specific credit or debit card, often with a minimum order value and a cap on the discount. Most offers apply only on the store’s own site or app, and some exclude items already on sale.</p>
   <p>Open “Offer conditions” to read the store’s terms before you buy, and compare the final price after the offer with the lowest price at other stores: a bigger discount on a higher price is not always the better deal. Filter by bank card or store above to see only the offers you can use.</p>
  </IndexIntro>
 </RoutePage>;
}
