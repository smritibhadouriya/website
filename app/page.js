import {catalog} from '../lib/catalog';
import {departmentOf} from '../lib/browse.mjs';
import {faqLd,itemListLd,organizationLd,pageMeta,websiteLd} from '../lib/seo.mjs';
import {JsonLd} from './json-ld';
import Home,{faq} from './home';
export const revalidate=300;
export const metadata={
 ...pageMeta({
  title:'PriceVS — Compare Electronics & Beauty Prices in India',
  description:'Compare prices on phones, laptops, headphones, appliances, makeup and skincare across Amazon, Flipkart and Nykaa. Check price history before you buy.',
  path:'/',
 }),
 title:{absolute:'PriceVS — Compare Electronics & Beauty Prices in India'},
};
export default async function Page(){
 const {products,demo,offers=[],guides={}}=await catalog();
 // The storefront focuses on electronics and beauty; other catalog items stay reachable through search.
 const focused=products.filter(departmentOf);
 const shown=focused.length?focused:products;
 return <>
  <Home products={shown} demo={demo} offers={offers} guides={guides}/>
  {/* Organization and WebSite (sitelinks search box) belong on the homepage only. */}
  <JsonLd data={[organizationLd(),websiteLd(),faqLd(faq),itemListLd(shown.slice(0,12),'Trending price comparisons')]}/>
 </>;
}
