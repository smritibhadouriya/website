import {toSlug} from '../lib/browse.mjs';
import {OfferGridView} from './offer-grid-view';

const formatDate=new Intl.DateTimeFormat('en-IN',{dateStyle:'medium',timeZone:'Asia/Kolkata'});

export function OfferGrid({offers,linkSales=true}){
 if(!offers.length)return <div className="empty">No offers match these filters.</div>;
 const rows=offers.map(offer=>[
  JSON.stringify([offer.store,offer.title,offer.startsAt,offer.code]),offer.store,offer.title,
  linkSales&&offer.type==='sale'&&!offer.preview?'/sale/'+toSlug(offer.store+' '+offer.title):'',
  offer.description||'',offer.code||'',offer.preview?'':offer.source||'','/store/'+toSlug(offer.store),
  !!(offer.preview&&offer.type==='bank'),
  offer.preview?'Sample offer':formatDate.format(new Date(offer.startsAt))+' to '+formatDate.format(new Date(offer.endsAt)),
 ]);
 return <OfferGridView rows={rows} sales={offers.every(offer=>offer.type==='sale')}/>;
}
