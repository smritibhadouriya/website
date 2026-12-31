import { stores } from './sample.mjs';

// [label, catalog category key, image name, department]
export const categories = [
 ['Smartphones','Mobiles','smartphones','electronics'],
 ['Laptops','Laptops','laptops','electronics'],
 ['Audio & Wearables','Audio','audio','electronics'],
 ['Smartwatches','Eyewear & Watches','watches','electronics'],
 ['Home Appliances','Home Appliances','appliances','electronics'],
 ['Beauty & Grooming','Beauty & Grooming','beauty','beauty'],
 ['Health & Wellness','Fitness & Nutrition','fitness','beauty']
];

// Must match the CMS lib/schema.mjs subcategories: category key -> [label, key].
export const subcategories={
 'Mobiles':[['Flagship Phones','flagship-phones'],['Mid-range Phones','mid-range-phones'],['Budget Phones','budget-phones']],
 'Laptops':[['MacBooks','macbooks'],['Gaming Laptops','gaming-laptops'],['Thin & Light Laptops','thin-light-laptops'],['Everyday Laptops','everyday-laptops']],
 'Audio':[['True Wireless Earbuds','earbuds'],['Headphones','headphones'],['Bluetooth Speakers','speakers']],
 'Eyewear & Watches':[['Smartwatches','smartwatches'],['Fitness Bands','fitness-bands'],['Smart Glasses & Eyewear','eyewear']],
 'Home Appliances':[['Air Conditioners','air-conditioners'],['Washing Machines','washing-machines'],['Refrigerators','refrigerators'],['Kitchen Appliances','kitchen-appliances'],['Water Purifiers','water-purifiers'],['Vacuum Cleaners','vacuum-cleaners'],['Fans','fans']],
 'Beauty & Grooming':[['Makeup','makeup'],['Skincare','skincare'],['Haircare','haircare'],['Hair Styling Tools','hair-styling-tools'],["Men's Grooming",'mens-grooming']],
 'Fitness & Nutrition':[['Protein & Supplements','protein-supplements'],['Vitamins & Wellness','vitamins-wellness'],['Home Gym Equipment','home-gym'],['Health Monitors','health-monitors']],
};
export const subcategoryOf=(product)=>(subcategories[product.category]??[]).find(([,key])=>key===product.subcategory);

export const departments = {
 electronics:{label:'Electronics',keys:categories.filter(row=>row[3]==='electronics').map(row=>row[1])},
 beauty:{label:'Beauty & Personal Care',keys:categories.filter(row=>row[3]==='beauty').map(row=>row[1])},
};
export const departmentOf = product => Object.keys(departments).find(key=>departments[key].keys.includes(product.category));

export function matchProduct(query,products){
 let search=query.trim().toLowerCase();
 if(!search)return [];
 try{
  const url=new URL(search);
  if(!Object.values(stores).some(base=>new URL(base).hostname.replace(/^www\./,'')===url.hostname.replace(/^www\./,'')))return [];
  const normalize=value=>value.replace(/[^a-z0-9]+/g,' ').trim();
  if(products.some(p=>p.listings.some(l=>l.url.toLowerCase()===search)))return products.filter(p=>p.listings.some(l=>l.url.toLowerCase()===search));
  search=normalize(decodeURIComponent(url.pathname+' '+[...url.searchParams.values()].join(' ')));
  return products.filter(p=>search.includes(normalize(p.slug))||search.includes(normalize(p.title.toLowerCase())));
 }catch{
  return products.filter(p=>search.split(/\s+/).every(word=>(p.title+' '+p.slug+' '+p.category).toLowerCase().includes(word)));
 }
}

export function toSlug(value) {
 return value.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
}

const knownBrands = ['Apple','Sony','OnePlus','ASUS','JBL','Samsung','LG','HP','Dell','Philips','Lenovo','Acer','Boat','Xiaomi','Realme','Maybelline','Lakme','Minimalist','Mamaearth','The Derma Co','Plum','Nivea','Lenskart'];

export function brandOf(product) {
 return product.brand || knownBrands.find(brand=>product.title.toLowerCase().startsWith(brand.toLowerCase()+' '));
}

export function resolveDuel(slug, products) {
 for(const left of products){
  const prefix=left.slug+'-vs-';
  if(!slug.startsWith(prefix)) continue;
  const right=products.find(product=>product.slug===slug.slice(prefix.length));
  if(right&&right!==left) return [left,right];
 }
 return null;
}

export function recentDrops(products){
 return products.flatMap(product=>{
  const previous=product.history.at(-2);
  const latest=product.history.at(-1);
  if(!previous||!latest||latest.price>=previous.price)return [];
  return [{product,amount:previous.price-latest.price,price:latest.price,day:latest.day}];
 }).sort((a,b)=>b.amount-a.amount);
}
