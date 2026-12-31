import Link from 'next/link';
import {Mail} from '../icons';
import {pageMeta} from '../../lib/seo.mjs';
import {contactEmail} from '../../lib/site-info.mjs';
import {RoutePage} from '../route-ui';
import {PriceReport} from '../shopping-tools';

export const metadata=pageMeta({title:'Contact PriceVS – Price Corrections, Stores & Partnerships',description:'Email the PriceVS team about a wrong price, a missing store or product, partnerships, press or your data. We usually reply within two working days.',path:'/contact'});

const topics=[
 ['Wrong or outdated price','Tell us the product, the store and the price you saw. The form below prepares the email for you.'],
 ['Missing product or store','Suggest an electronics or beauty product, or an Indian store we should compare.'],
 ['Partnerships and press','Stores, brands and affiliate networks can reach the team directly.'],
 ['Your data','Unsubscribe from the newsletter or ask us to delete your email address.'],
];

export default async function Page({searchParams}){
 const query=await searchParams;
 const slug=typeof query.product==='string'?query.product.slice(0,300):'';
 return <RoutePage title="Contact Us" description="Questions, corrections and partnership enquiries. We usually reply within two working days.">
  <section className="route-panel">
   <h2 className="flex items-center gap-2"><Mail size={18} className="text-brand"/>Email</h2>
   {contactEmail
    ?<p><a className="text-lg font-bold text-brand hover:underline" href={'mailto:'+contactEmail}>{contactEmail}</a></p>
    :<p>Our email address will be listed here soon. Meanwhile, use the price report form below.</p>}
   <p className="text-sm text-slate-500">For orders, payments, delivery or returns, contact the store you bought from. PriceVS does not sell products. You can find each store’s website in the <Link className="text-button" href="/stores">store directory</Link>.</p>
  </section>
  <section className="route-prose">
   <h2>What you can contact us about</h2>
   <ul>{topics.map(([title,body])=><li key={title}><strong>{title}:</strong> {body}</li>)}</ul>
  </section>
  <PriceReport email={contactEmail} slug={slug}/>
 </RoutePage>;
}
