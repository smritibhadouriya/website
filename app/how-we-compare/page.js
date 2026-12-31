import Link from 'next/link';
import {articleLd,pageMeta} from '../../lib/seo.mjs';
import {RoutePage} from '../route-ui';
import {JsonLd} from '../json-ld';

const title='How PriceVS Compares Prices';
const description='Our methodology: which stores we track, how often prices update, how products are ranked and how we make money.';
export const metadata=pageMeta({title:'How PriceVS Compares Prices: Our Method & Sources',description,path:'/how-we-compare',type:'article'});

const sections=[
 ['Which stores we compare','We track established Indian retailers and authorised brand stores, currently Amazon, Flipkart and Nykaa. More stores are added only once their prices are checked. We only list stores where Indian warranty and return policies apply.'],
 ['How prices are collected','Each product is matched to the same model and variant at every store, so storage size, colour or pack size never get mixed up. Prices are checked regularly, each product shows the date its price was last checked, and every check is stored to build the product’s price history.'],
 ['How we rank stores and products','Stores are always sorted by listed price, lowest first. A store can never pay to appear higher. Budget lists rank products by buyer rating and number of reviews, then by price.'],
 ['Price history and “good time to buy”','We compare today’s lowest price with the lowest price recorded over recent weeks. If today’s price is within a few percent of that low, we call it a good time to buy. If it is well above, we suggest waiting.'],
 ['Coupons and bank offers','Card offers and coupons are shown separately because eligibility depends on your bank, card and order value. The prices we compare are listed prices before these offers.'],
 ['How PriceVS makes money','When you buy through a store link, the store may pay us a small commission at no extra cost to you. Commissions never change the order of stores or products. Read our full affiliate disclosure for details.'],
 ['Corrections','Prices and stock can change between updates. If you spot a wrong price or a mismatched product, contact us and we will correct it.'],
];

export default function Page(){
 return <RoutePage title={title} description={description}>
  <article className="route-prose">{sections.map(([heading,body])=><section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
   <p>Questions? Read the <Link href="/faq" className="text-brand">FAQ</Link>, our <Link href="/affiliate-disclosure" className="text-brand">affiliate disclosure</Link> or <Link href="/contact" className="text-brand">contact us</Link>.</p>
  </article>
  <JsonLd data={articleLd({title,description,path:'/how-we-compare'})}/>
 </RoutePage>;
}
