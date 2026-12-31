import Link from 'next/link';
import {pageMeta} from '../../lib/seo.mjs';
import {contactEmail,policiesUpdated,policiesUpdatedLabel} from '../../lib/site-info.mjs';
import {RoutePage} from '../route-ui';

const intro='PriceVS may earn a commission when you buy through some store links. Your price stays the same, and commissions never change how stores are ranked.';

export const metadata=pageMeta({
 title:'Affiliate Disclosure – How PriceVS Earns Money',
 description:'How PriceVS earns: some store links are affiliate links that may pay us a small commission, at no extra cost to you. Rankings are always by price.',
 path:'/affiliate-disclosure',
});

export default function Page(){
 return <RoutePage title="Affiliate Disclosure" description={intro}>
  <article className="route-prose">
   <p><strong>Last updated:</strong> <time dateTime={policiesUpdated}>{policiesUpdatedLabel}</time></p>

   <section><h2>How PriceVS is funded</h2>
    <p>PriceVS is free to use. To keep it that way, some links to online stores are affiliate links. If you click one and then buy something, the store or its affiliate network may pay us a small commission.</p>
    {process.env.AMAZON_ASSOCIATE_TAG&&<p><strong>As an Amazon Associate, PriceVS earns from qualifying purchases.</strong></p>}
   </section>

   <section><h2>What it means for you</h2>
    <ul>
     <li><strong>You pay the same price.</strong> The commission comes from the store, not from you.</li>
     <li><strong>Rankings are by price only.</strong> Store prices are always listed from lowest to highest. No store can pay to appear higher, and stores without an affiliate programme are still shown.</li>
     <li><strong>Our opinions are our own.</strong> Buying guides and “best” lists are based on price, specifications and recorded price history, not on commission rates.</li>
    </ul>
   </section>

   <section><h2>Which links are affiliate links</h2>
    <p>Buttons that take you to a store, such as “Buy at Amazon” or “Grab deal”, may be affiliate links. They are marked for search engines as sponsored links. Links between PriceVS pages are never affiliate links.</p>
   </section>

   <section><h2>Prices and availability</h2>
    <p>Prices, offers and stock come from the stores and can change at any time. The price and terms shown on the store’s checkout page are the ones that apply. See <Link className="text-button" href="/how-we-compare">how we compare prices</Link> for how and how often listings are checked.</p>
   </section>

   <section><h2>Cookies set by stores</h2>
    <p>To credit a sale, a store or affiliate network may set a cookie when you arrive from PriceVS. Those cookies follow the store’s own privacy policy. Our <Link className="text-button" href="/privacy-policy">Privacy Policy</Link> explains what PriceVS itself collects.</p>
   </section>

   <section><h2>Questions</h2>
    <p>If something here is unclear, or you spot a price that looks wrong, write to {contactEmail?<a className="text-button" href={'mailto:'+contactEmail}>{contactEmail}</a>:<Link className="text-button" href="/contact">our contact page</Link>}.</p>
   </section>
  </article>
 </RoutePage>;
}
