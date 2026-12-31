'use client';
import {StoreBrand} from './store-brand';
import {CopyCode} from './copy-code';

// Offer cards as a client component; rows are prepared (and dates formatted) on the server in offer-grid.js.
// row: [key,store,title,saleHref,description,code,source,storeHref,isBankPreview,validity]
export function OfferGridView({rows,sales}){
 return <div className={'route-grid offers-grid'+(sales?' sales-grid':'')}>{rows.map(([key,store,title,saleHref,description,code,source,storeHref,bankPreview,validity])=><article className="route-card" key={key}>
  <StoreBrand store={store}/>
  <h2>{saleHref?<a href={saleHref}>{title}</a>:title}</h2>
  {description&&<p>{description}</p>}
  {code&&<CopyCode code={code}/>}
  {source&&<a className="blue" href={source} target="_blank" rel="sponsored nofollow noopener">Offer conditions →</a>}
  {bankPreview&&<a className="blue" href={storeHref}>View Store →</a>}
  <small className="offer-validity">{validity}</small>
 </article>)}</div>;
}
