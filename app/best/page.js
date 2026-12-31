import {LinkCards} from '../link-cards';
import {IndexIntro} from '../listing-prose';
import Link from 'next/link';
import {catalog} from '../../lib/catalog';
import {budgetPages} from '../../lib/budgets.mjs';
import {money} from '../../lib/sample.mjs';
import {absolute,monthYear,pageMeta} from '../../lib/seo.mjs';
import {RoutePage} from '../route-ui';
import {JsonLd} from '../json-ld';

export const revalidate=300;
export const metadata=pageMeta({
 title:'Best Products by Budget in India ('+monthYear()+')',
 description:'Best phones, laptops, headphones, appliances and beauty products for every budget, ranked by ratings and compared across Indian stores.',
 path:'/best',
});

export default async function Page(){
 const {products,demo}=await catalog();
 const pages=budgetPages(products);
 const groups=[...new Set(pages.map(page=>page.label))].map(label=>[label,pages.filter(page=>page.label===label)]);
 return <RoutePage title="Best products by budget" description="Pick a category and budget to see the best-rated options, compared across every major Indian store." demo={demo}>
  <div className="grid gap-10">{groups.map(([label,list])=><section key={label}>
   <h2 className="text-lg font-extrabold">{label}</h2>
   <LinkCards level={3} items={list.map(page=>['/best/'+page.slug,page.title,page.items.length+' picks · from '+money(Math.min(...page.items.map(item=>item.listings[0].price))),page.items[0].image])}/>
  </section>)}</div>
  <JsonLd data={{'@context':'https://schema.org','@type':'ItemList',name:'Best products by budget',numberOfItems:pages.length,itemListElement:pages.map((page,index)=>({'@type':'ListItem',position:index+1,name:page.title,url:absolute('/best/'+page.slug)}))}}/>
  <IndexIntro heading="How the best-by-budget lists work">
   <p>Each list starts from a category and a price limit, such as phones under ₹70,000 or beauty products under ₹1,000. We include only products whose lowest current price across the stores we compare is within that budget, then rank them by buyer rating and number of reviews.</p>
   <p>Stores never pay to appear higher. Every list shows the store with the lowest price today, the price gap to the next store and a short FAQ, and it updates when prices change. If a product drops under a budget during a sale, it joins that list automatically.</p>
  </IndexIntro>
 </RoutePage>;
}
