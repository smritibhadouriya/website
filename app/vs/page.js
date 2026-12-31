import Link from 'next/link';
import {comparable,duelSlug,pageMeta,shortName} from '../../lib/seo.mjs';
import {money} from '../../lib/sample.mjs';
import {catalog} from '../../lib/catalog';
import {RoutePage} from '../route-ui';
import {DuelPicker} from '../route-controls';
export const metadata=pageMeta({title:'VS Battles — Compare Two Products',description:'Pick any two phones, laptops, headphones or beauty products and compare prices, specs, ratings and stores side by side.',path:'/vs'});
export const revalidate=300;
export default async function Page(){
 const {products,demo}=await catalog();
 // Only what the picker shows: the full catalog (with price history) would bloat the page.
 const options=products.map(({slug,title,image,listings})=>({slug,title,image,listings:listings.slice(0,1)}));
 const pairs=products.flatMap((left,index)=>products.slice(index+1).filter(right=>comparable(left,right)).map(right=>[left,right]));
 return <RoutePage title="VS Battles" description="Pick any two phones, laptops, headphones or beauty products to compare prices, stores and recorded lows side by side." demo={demo}>
  <DuelPicker products={options} initial={pairs[0]?.map(product=>product.slug)}/>
  {pairs.length>0&&<section aria-labelledby="popular-vs" className="mt-12">
   <h2 id="popular-vs" className="text-lg font-extrabold">Popular comparisons</h2>
   <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">{pairs.map(([left,right])=><li key={left.slug+right.slug}>
    <Link href={'/vs/'+duelSlug(left.slug,right.slug)} className="card lift block h-full p-4">
     <span className="block text-sm font-bold text-ink">{shortName(left)} vs {shortName(right)}</span>
     <span className="mt-1 block text-xs text-slate-500">{left.category} · {money(left.listings[0].price)} vs {money(right.listings[0].price)}</span>
    </Link>
   </li>)}</ul>
  </section>}
 </RoutePage>;
}
