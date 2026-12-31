// Shared SEO helpers: canonical URLs, page metadata and schema.org builders.
// Set NEXT_PUBLIC_SITE_URL (e.g. https://www.example.in) in production so canonical
// links, the sitemap and structured data point at the real domain.
import {contactEmail} from './site-info.mjs';
export const siteName='PriceVS';
export const siteUrl=(process.env.NEXT_PUBLIC_SITE_URL
 ||(process.env.VERCEL_PROJECT_PRODUCTION_URL&&'https://'+process.env.VERCEL_PROJECT_PRODUCTION_URL)
 ||'http://localhost:3000').replace(/\/+$/,'');
export const absolute=path=>new URL(path,siteUrl+'/').toString();
export const defaultImage='/opengraph-image';

const monthYear=()=>new Intl.DateTimeFormat('en-IN',{month:'short',year:'numeric',timeZone:'Asia/Kolkata'}).format(new Date());
export {monthYear};

if(process.env.NODE_ENV==='production'&&/localhost|127\.0\.0\.1/.test(siteUrl)&&process.env.NEXT_PHASE==='phase-production-build')
 console.warn('[seo] NEXT_PUBLIC_SITE_URL is not set: canonical links, the sitemap and structured data point at '+siteUrl+'.');

/* ---- Search-result snippets: Google shows about 60 title characters and 160 description characters. ---- */
const titleSuffix=' | '+siteName;
const maxTitle=60,maxDescription=160,minDescription=70;
const monthTag=/\s*\((Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* \d{4}\)/;

/** Shorten at a word boundary, with an ellipsis. */
export function clip(text,max){
 if(text.length<=max)return text;
 const cut=text.slice(0,max-1);
 const space=cut.lastIndexOf(' ');
 return cut.slice(0,space>max*.6?space:max-1).replace(/[\s,;:–—-]+$/,'')+'…';
}

/** Pick the first title option that fits, best first. A month tag or the part after a colon
 *  is dropped before falling back to a shorter option. Returns a Next.js metadata title. */
export function fitTitle(title){
 // Try every full option first, then the same options without the month tag, and only then the part
 // before ": " (which is often identical to the page's H1 and makes title and heading duplicates).
 const given=[title].flat().filter(Boolean);
 const options=[...new Set([...given,...given.map(option=>option.replace(monthTag,'')),...given.map(option=>option.split(': ')[0])])];
 const branded=option=>option.includes(siteName);
 const withSuffix=options.find(option=>!branded(option)&&(option+titleSuffix).length<=maxTitle);
 if(withSuffix)return withSuffix;
 const bare=options.find(option=>option.length<=maxTitle);
 return {absolute:bare??clip(options[0],maxTitle)};
}

/** First description option between 70 and 160 characters, else the first that fits, else clipped. */
export function fitDescription(description){
 const options=[description].flat().filter(Boolean);
 return options.find(option=>option.length>=minDescription&&option.length<=maxDescription)
  ??options.find(option=>option.length<=maxDescription)
  ??clip(options[0]??'',maxDescription);
}

/** Short product name for titles: the CMS "short name", else the title without variant details. */
export const shortName=product=>product.shortTitle||product.title.replace(/\s*\([^)]*\)/g,'').split(/ with | \+ |, /)[0].trim();

/** Two products make a useful side-by-side page only when they are the same kind of thing:
 *  same category and at least three specific specifications in common. */
const genericSpecs=new Set(['type','warranty','weight','size','capacity','colour','color']);
const specLabels=product=>new Set((product.specs??[]).map(([label])=>label.toLowerCase()).filter(label=>!genericSpecs.has(label)));
export function comparable(a,b){
 if(!a||!b||a.slug===b.slug||a.category!==b.category)return false;
 const left=specLabels(a);
 let shared=0;for(const label of specLabels(b))if(left.has(label))shared++;
 return shared>=3;
}

/** Page metadata with canonical URL, Open Graph and Twitter cards.
 *  title and description may be arrays of options, best first (see fitTitle/fitDescription). */
export function pageMeta({title:titleOptions,description:descriptionOptions,path,image,noindex=false,type='website',keywords}){
 const title=fitTitle(titleOptions);
 const description=fitDescription(descriptionOptions);
 const plainTitle=typeof title==='string'?title:title.absolute;
 const images=[{url:image||defaultImage,width:image?undefined:1200,height:image?undefined:630}];
 return {
  title,
  description,
  ...(keywords&&{keywords}),
  alternates:{canonical:path},
  openGraph:{title:plainTitle,description,url:path,type,siteName,locale:'en_IN',images},
  // Twitter/X reads og:title, og:description and og:image when twitter:* tags are absent.
  twitter:{card:'summary_large_image'},
  ...(noindex&&{robots:{index:false,follow:true}}),
 };
}

export const organizationLd=()=>({
 '@context':'https://schema.org','@type':'Organization','@id':absolute('/#organization'),
 name:siteName,url:absolute('/'),logo:absolute('/pricevs-logo.png'),
 ...(contactEmail&&{email:contactEmail,contactPoint:[{'@type':'ContactPoint',contactType:'customer support',email:contactEmail,areaServed:'IN',availableLanguage:['en','hi']}]}),
});

export const websiteLd=()=>({
 '@context':'https://schema.org','@type':'WebSite','@id':absolute('/#website'),
 name:siteName,url:absolute('/'),inLanguage:'en-IN',publisher:{'@id':absolute('/#organization')},
 potentialAction:{'@type':'SearchAction',target:{'@type':'EntryPoint',urlTemplate:absolute('/search')+'?q={search_term_string}'},'query-input':'required name=search_term_string'},
});

/** crumbs: [[name, path], ...]; the last crumb may omit its path. */
export const breadcrumbLd=crumbs=>({
 '@context':'https://schema.org','@type':'BreadcrumbList',
 itemListElement:crumbs.map(([name,path],index)=>({'@type':'ListItem',position:index+1,name,...(path&&{item:absolute(path)})})),
});

export const faqLd=questions=>({
 '@context':'https://schema.org','@type':'FAQPage',
 mainEntity:questions.map(([question,answer])=>({'@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text:answer}})),
});

export const itemListLd=(products,name)=>({
 '@context':'https://schema.org','@type':'ItemList',name,numberOfItems:products.length,
 itemListElement:products.map((product,index)=>({'@type':'ListItem',position:index+1,url:absolute('/compare/'+product.slug),name:product.title})),
});

export function productLd(product,path){
 const available=product.listings.filter(listing=>listing.inStock!==false);
 const prices=(available.length?available:product.listings).map(listing=>listing.price).filter(Number.isFinite);
 if(!prices.length)return null;
 const url=absolute(path);
 return {
  '@context':'https://schema.org','@type':'Product',
  name:product.title,
  ...(product.image&&{image:[absolute(product.image)]}),
  description:product.highlights?.length?product.title+': '+product.highlights.join(', ')+'.':'Compare '+product.title+' prices across Indian stores.',
  sku:product.slug,
  ...(product.brand&&{brand:{'@type':'Brand',name:product.brand}}),
  category:product.category,
  ...(product.specs?.length&&{additionalProperty:product.specs.map(([name,value])=>({'@type':'PropertyValue',name,value}))}),
  // Ratings shown on the page come from the stores. Google does not allow ratings gathered from
  // other sites in review markup, so they are left out of the schema.
  offers:{
   '@type':'AggregateOffer',priceCurrency:'INR',url,
   lowPrice:Math.min(...prices),highPrice:Math.max(...prices),offerCount:prices.length,
   offers:product.listings.map(listing=>({'@type':'Offer',price:listing.price,priceCurrency:'INR',url,availability:listing.inStock===false?'https://schema.org/OutOfStock':'https://schema.org/InStock',itemCondition:'https://schema.org/NewCondition',seller:{'@type':'Organization',name:listing.store}})),
  },
 };
}

export const articleLd=({title,description,path,image,published,modified})=>({
 '@context':'https://schema.org','@type':'Article',headline:title,description,
 ...(image&&{image:[absolute(image)]}),
 ...(published&&{datePublished:published}),
 ...((modified||published)&&{dateModified:modified||published}),
 mainEntityOfPage:absolute(path),author:{'@type':'Organization',name:siteName,url:absolute('/')},
 publisher:{'@id':absolute('/#organization')},
});

/** Canonical duel slug: the two product slugs in alphabetical order. */
export const duelSlug=(a,b)=>[a,b].sort().join("-vs-");
