import {catalog} from '../lib/catalog';
import {brandOf,categories,departmentOf,subcategories,toSlug} from '../lib/browse.mjs';
import {stores} from '../lib/sample.mjs';
import {absolute,comparable,duelSlug} from '../lib/seo.mjs';
import {budgetPages} from '../lib/budgets.mjs';

export const revalidate=3600;

// lastmod is only given where the content's real change date is known: search engines stop
// trusting a sitemap whose dates all change on every build.
const latest=dates=>{const valid=dates.filter(Boolean).map(date=>new Date(date)).filter(date=>!Number.isNaN(+date));return valid.length?new Date(Math.max(...valid)):undefined;};

export default async function sitemap(){
 const {products,guides={},sales={},updatedAt}=await catalog();
 const changed=items=>latest(items.map(product=>product.updatedAt));
 const entry=(path,priority,lastModified)=>({url:absolute(path),...(lastModified&&{lastModified}),priority});
 const duels=[];
 products.forEach((left,index)=>products.slice(index+1).forEach(right=>{if(comparable(left,right))duels.push([left,right]);}));
 const brands=[...new Set(products.map(brandOf).filter(Boolean))];
 const all=changed(products)??latest([updatedAt]);
 return [
  entry('/',1,all),
  entry('/category',.8,all),
  entry('/category/electronics',.9,changed(products.filter(product=>departmentOf(product)==='electronics'))),
  entry('/category/beauty-care',.9,changed(products.filter(product=>departmentOf(product)==='beauty'))),
  ...categories.filter(([,key])=>products.some(product=>product.category===key)).map(([,key])=>entry('/category/'+toSlug(key),.9,changed(products.filter(product=>product.category===key)))),
  ...categories.flatMap(([,key])=>(subcategories[key]??[]).map(([,sub])=>[key,sub,products.filter(product=>product.category===key&&product.subcategory===sub)])).filter(([,,items])=>items.length>0).map(([key,sub,items])=>entry('/category/'+toSlug(key)+'/'+sub,.8,changed(items))),
  ...products.map(product=>entry('/compare/'+product.slug,.8,latest([product.updatedAt]))),
  entry('/best',.8,all),
  ...budgetPages(products).map(page=>entry('/best/'+page.slug,.8,changed(page.items))),
  entry('/all-products',.6,all),
  entry('/deals-and-coupons',.8,all),
  entry('/top-drops',.7,all),
  ...Object.entries(sales).map(([slug,sale])=>entry('/sale/'+slug,.7,latest([sale.updatedAt]))),
  entry('/vs',.6,all),
  ...duels.map(([left,right])=>entry('/vs/'+duelSlug(left.slug,right.slug),.6,changed([left,right]))),
  entry('/guides',.7,latest(Object.values(guides).map(guide=>guide.updatedAt))),
  ...Object.entries(guides).map(([slug,guide])=>entry('/guides/'+slug,.6,latest([guide.updatedAt]))),
  entry('/stores',.6),
  ...Object.keys(stores).filter(store=>products.some(product=>product.listings.some(listing=>listing.store===store))).map(store=>entry('/store/'+toSlug(store),.6,changed(products.filter(product=>product.listings.some(listing=>listing.store===store))))),
  entry('/brand',.5),
  ...brands.map(brand=>entry('/brand/'+toSlug(brand),.5,changed(products.filter(product=>brandOf(product)===brand)))),
  ...['/how-we-compare','/about','/faq','/contact','/affiliate-disclosure','/privacy-policy','/terms'].map(path=>entry(path,.3)),
 ];
}
