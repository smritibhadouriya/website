import Link from 'next/link';
import {pageMeta} from '../../lib/seo.mjs';
import {contactEmail,policiesUpdated,policiesUpdatedLabel} from '../../lib/site-info.mjs';
import {RoutePage} from '../route-ui';

const intro='What PriceVS collects when you use the site, why, how long it is kept and how to have it deleted.';

export const metadata=pageMeta({
 title:'Privacy Policy – How PriceVS Handles Your Data',
 description:'PriceVS needs no account and sets no tracking cookies. See what we collect for the newsletter and store clicks, how long we keep it and how to delete it.',
 path:'/privacy-policy',
});

export default function Page(){
 const email=contactEmail?<a className="text-button" href={'mailto:'+contactEmail}>{contactEmail}</a>:<Link className="text-button" href="/contact">our contact page</Link>;
 return <RoutePage title="Privacy Policy" description={intro}>
  <article className="route-prose">
   <p><strong>Last updated:</strong> <time dateTime={policiesUpdated}>{policiesUpdatedLabel}</time></p>

   <section><h2>The short version</h2>
    <ul>
     <li>You can use PriceVS without an account.</li>
     <li>PriceVS sets no advertising or analytics cookies.</li>
     <li>We only store your email address if you sign up for the deal newsletter.</li>
     <li>We never sell your data.</li>
    </ul>
   </section>

   <section><h2>What we collect</h2>
    <h3>Newsletter</h3>
    <p>If you subscribe to the deal digest, we store your email address and the date you signed up. We use it only to send the newsletter.</p>
    <h3>Store clicks</h3>
    <p>When you follow a link to a store, we record which product and store you chose and when. This record has no name, email or account attached. It tells us which stores and products shoppers find useful.</p>
    <h3>Your browser</h3>
    <p>Your wishlist, comparison list and recently viewed products are saved in your browser’s local storage. They are never sent to us. Clearing your browser’s site data removes them.</p>
    <h3>Price reports</h3>
    <p>The “Report a wrong price” form prepares a message for you to send from your own email app. Nothing is sent to us until you send that email.</p>
    <h3>Server logs</h3>
    <p>Like most websites, our hosting provider may keep short-lived technical logs, such as IP address, browser type and the page requested. These are used to keep the site secure and working.</p>
   </section>

   <section><h2>Stores and affiliate links</h2>
    <p>Some links to stores are affiliate links (see our <Link className="text-button" href="/affiliate-disclosure">Affiliate Disclosure</Link>). When you open a store, that store or its affiliate network may set its own cookies to credit the sale. From then on, the store’s privacy policy applies, not ours.</p>
   </section>

   <section><h2>How long we keep data</h2>
    <ul>
     <li><strong>Newsletter emails:</strong> until you unsubscribe or ask us to delete them.</li>
     <li><strong>Store-click records:</strong> kept as anonymous statistics.</li>
    </ul>
   </section>

   <section><h2>Where data is stored</h2>
    <p>Newsletter sign-ups and click records are kept in the PriceVS content database. Only the PriceVS team can reach it, and it is not shared with advertisers.</p>
   </section>

   <section><h2>Your choices and rights</h2>
    <p>You can ask us to see, correct or delete the email address we hold, or unsubscribe at any time. Write to {email}. We reply within 30 days, in line with India’s Digital Personal Data Protection Act, 2023.</p>
   </section>

   <section><h2>Children</h2>
    <p>PriceVS is meant for adults shopping online. We do not knowingly collect personal data from anyone under 18.</p>
   </section>

   <section><h2>Changes and contact</h2>
    <p>If this policy changes, we update it here and change the date at the top. For questions or complaints about your data, including grievances, contact {email}.</p>
   </section>
  </article>
 </RoutePage>;
}
