import {IndexIntro,ListingProse} from '../listing-prose';
import {pageMeta} from '../../lib/seo.mjs';
import {AirVent,ArrowRight,Headphones,Laptop,Pill,Smartphone,Sparkles,Watch} from '../icons';
import {catalog} from '../../lib/catalog';
import {categories,toSlug} from '../../lib/browse.mjs';
import {money} from '../../lib/sample.mjs';
import {RoutePage} from '../route-ui';
export const metadata=pageMeta({title:'Shop by Category – Electronics & Beauty Prices',description:'Compare prices on smartphones, laptops, audio, smartwatches, home appliances, makeup, skincare and wellness across India’s top stores.',path:'/category'});
export const revalidate=300;
const icons={Mobiles:Smartphone,Laptops:Laptop,Audio:Headphones,'Eyewear & Watches':Watch,'Home Appliances':AirVent,'Beauty & Grooming':Sparkles,'Fitness & Nutrition':Pill};
const groups=[['electronics','Electronics','/category/electronics','bg-[#0b1022]','text-brand bg-brand-soft'],['beauty','Beauty & Personal Care','/category/beauty-care','bg-brand','text-brand bg-brand-soft']];
export default async function Page(){
 const {products,demo}=await catalog();
 return <RoutePage title="Shop by category" description="Every category we compare, across India’s top electronics and beauty stores." demo={demo}>
  {groups.map(([dept,label,href,gradient,tone])=><section key={dept} className="mb-12">
   <a href={href} className={'mb-5 flex items-center justify-between gap-4 rounded-3xl p-6 text-white '+gradient}><span className="block text-2xl font-extrabold">{label}</span><span className="inline-flex items-center gap-1 rounded-xl bg-white/15 px-4 py-2 text-sm font-bold">Shop all <ArrowRight size={15}/></span></a>
   <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">{categories.filter(row=>row[3]===dept&&products.some(product=>product.category===row[1])).map(([name,key])=>{
    const Icon=icons[key]??Sparkles;
    const items=products.filter(product=>product.category===key);
    const image=items.find(item=>item.image)?.image;
    return <a className="route-card items-start" key={key} href={'/category/'+toSlug(key)}>
     <span className={'grid h-12 w-12 place-items-center rounded-2xl '+tone}><Icon size={22}/></span>
     {image&&<img src={image} alt={name+" price comparison"} width="160" height="96" loading="lazy" className="my-2 h-24 w-full object-contain mix-blend-multiply"/>}
     <h2>{name}</h2>
     <p>{items.length+' products · from '+money(Math.min(...items.map(item=>item.listings[0].price)))}</p>
    </a>;
   })}</div>
  </section>)}
  <ListingProse name="every category" items={products} heading="Price facts across all categories"/>
  <IndexIntro heading="Compare prices by category">
   <p>Each category page lists every product we track in it with the lowest current price, the number of stores that sell it and how much you save against the costliest store. Use the filters to narrow by brand, store or budget, sort by price or discount, and tap Compare on two to four products to see their specs side by side.</p>
   <p>Electronics covers smartphones, laptops, headphones, speakers and home appliances such as ACs and washing machines. Beauty covers makeup, skincare, grooming and wellness. Categories with no products yet are hidden until stores list them.</p>
  </IndexIntro>
 </RoutePage>;
}
