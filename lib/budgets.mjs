import {categories,toSlug} from './browse.mjs';

// "Best <noun> under ₹<amount>" landing pages, built from the live catalog.
const steps={
 Mobiles:[15000,20000,25000,30000,40000,50000,70000,100000],
 Laptops:[40000,50000,60000,70000,80000,100000],
 Audio:[2000,3000,5000,10000,20000,30000],
 'Eyewear & Watches':[3000,5000,10000,20000],
 'Home Appliances':[10000,15000,20000,30000,40000,50000],
 'Beauty & Grooming':[300,500,1000,2000,3000],
 'Fitness & Nutrition':[500,1000,2000],
};
const nouns={Mobiles:'Phones',Laptops:'Laptops',Audio:'Headphones & Speakers','Eyewear & Watches':'Smartwatches','Home Appliances':'Home Appliances','Beauty & Grooming':'Beauty Products','Fitness & Nutrition':'Wellness Products'};

/** Pages need at least this many products, so none are thin. */
const minimum=2;

const score=product=>(product.rating??4)*1000+Math.log10(product.reviews??10)*100-product.listings[0].price/1e6;

/** Every budget page with enough products. Identical product sets keep only the lowest budget. */
export function budgetPages(products){
 return Object.entries(steps).flatMap(([key,amounts])=>{
  const pages=[];let previous='';
  for(const amount of amounts){
   const items=products.filter(product=>product.category===key&&product.listings[0]?.price<=amount).sort((a,b)=>score(b)-score(a));
   const signature=items.map(item=>item.slug).sort().join();
   if(items.length<minimum||signature===previous)continue;
   previous=signature;
   const noun=nouns[key]??key;
   const label=categories.find(row=>row[1]===key)?.[0]??key;
   pages.push({key,label,amount,noun,items,slug:'best-'+toSlug(noun)+'-under-'+amount,title:'Best '+noun+' Under ₹'+amount.toLocaleString('en-IN')});
  }
  return pages;
 });
}

export const findBudgetPage=(products,slug)=>budgetPages(products).find(page=>page.slug===slug);
