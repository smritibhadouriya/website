import {faqLd,pageMeta} from '../../lib/seo.mjs';
import {JsonLd} from '../json-ld';
import {RoutePage} from '../route-ui';
export const metadata=pageMeta({title:'PriceVS FAQ: Prices, Stores, Alerts & Affiliate Links',description:'Answers about how PriceVS compares prices, keeps them fresh, earns money and keeps your saved products.',path:'/faq'});
const questions=[
 ['Why does checkout show a different price?','Prices and stock may change between catalog updates. Delivery fees and offer eligibility can also affect checkout.'],
 ['Can I compare products side by side?','Yes. Tap “Compare” on two to four products from the same category, then select Compare now to see their prices, ratings and store listings in one table.'],
 ['Where are my saved products?','Your watchlist is stored in this browser. Open Watchlist to view or remove saved products.'],
 ['Where do I check return eligibility?','Check the merchant listing and its return policy for your order location and seller.']
];
export default function Page(){return <RoutePage title="Frequently asked questions"><JsonLd data={faqLd(questions)}/><div className="faq-list max-w-3xl">{questions.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></RoutePage>;}
