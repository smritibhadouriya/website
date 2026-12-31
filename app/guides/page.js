import {pageMeta} from '../../lib/seo.mjs';
import {ArrowRight,Search} from '../icons';
import {catalog} from '../../lib/catalog';
import {RoutePage} from '../route-ui';

export const metadata=pageMeta({title:'Buying Guides – Electronics & Beauty Shopping Tips',description:'Practical guides to buying phones, earbuds, appliances and beauty products in India at the right price.',path:'/guides'});

export default async function Page({searchParams}){
 const {guides={}}=await catalog();
 const articles=Object.entries(guides).filter(([,guide])=>Array.isArray(guide.steps));
 const categories=[...new Set(articles.map(([,guide])=>guide.category).filter(Boolean))];
 const params=await searchParams;
 const category=categories.includes(params.category)?params.category:'';
 const q=typeof params.q==='string'?params.q.trim():'';
 const sort=params.sort==='title'?'title':'';
 const matches=articles.filter(([,guide])=>(!category||guide.category===category)&&[guide.title,guide.intro].join(' ').toLowerCase().includes(q.toLowerCase()));
 if(sort)matches.sort(([,a],[,b])=>a.title.localeCompare(b.title));
 if(!sort)matches.sort(([,a],[,b])=>Number(!a.image)-Number(!b.image)); // guides with a cover image first
 const [featured,...rest]=matches;
 function categoryLink(name){
  const query=new URLSearchParams();
  if(q)query.set('q',q);
  if(sort)query.set('sort',sort);
  if(name)query.set('category',name);
  return '/guides'+(query.size?'?'+query:'');
 }
 return <RoutePage title="Expert Buying Guides & Price Comparison Reviews" description="Compare products, check recent prices and find out what to look for before you buy." section={{label:'Buying Guides & Comparison Articles'}}>
  <form className="mt-5 flex flex-wrap gap-3" action="/guides">
   {category&&<input type="hidden" name="category" value={category}/>}
   <div className="relative min-w-0 flex-1"><Search size={15} className="absolute left-3 top-3 text-slate-400"/><input className="input pl-9" type="search" name="q" aria-label="Search buying guides" placeholder="Search shopping guides & price comparisons…" defaultValue={q}/></div>
   <select name="sort" aria-label="Sort guides" defaultValue={sort} className="input w-auto"><option value="">Featured</option><option value="title">Title A–Z</option></select>
   <button className="btn-blue">Search</button>
  </form>
  <nav className="my-3 flex flex-wrap gap-2" aria-label="Guide categories">{['',...categories].map(name=><a key={name} href={categoryLink(name)} aria-current={category===name?'page':undefined} className={'chip '+(category===name?'chip-on':'')}>{name||'All Guides'}</a>)}</nav>
  {featured?<><article className="card grid items-center gap-5 p-4 md:grid-cols-[2fr_3fr]">
   {featured[1].image&&<img src={featured[1].image} alt={featured[1].title} width="640" height="400" className="w-full rounded-lg object-cover"/>}
   <div><h2 className="text-xl font-bold">{featured[1].title}</h2><p className="mt-2 text-xs text-slate-500">{featured[1].category}</p><p className="my-3 text-sm">{featured[1].intro}</p><a className="btn-blue" href={'/guides/'+featured[0]}>Read Guide &amp; See Prices <ArrowRight size={14}/></a></div>
  </article>
  {rest.length>0&&<div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{rest.map(([slug,guide])=><a className="card overflow-hidden hover:border-brand" key={slug} href={'/guides/'+slug}>{guide.image&&<img src={guide.image} alt={guide.title} width="400" height="176" loading="lazy" className="h-44 w-full object-cover"/>}<div className="p-3"><p className="text-xs text-slate-500">{guide.category}</p><h3 className="my-1 text-sm font-bold">{guide.title}</h3><p className="text-xs text-slate-600">{guide.intro}</p></div></a>)}</div>}</>:<p className="card p-6 text-center text-sm">No guides match these filters.</p>}
  <section className="mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl bg-brand p-7 text-white md:flex-row md:items-center"><div><h2 className="text-xl font-extrabold">Don’t guess — compare before you buy.</h2><p className="mt-1 text-sm text-white/75">Put similar products side by side and buy from the cheapest store.</p></div><div className="flex flex-wrap gap-2"><a href="/category/electronics" className="btn bg-white text-ink">Shop electronics</a><a href="/category/beauty-care" className="btn border border-white/30 text-white hover:bg-white/10">Shop beauty</a></div></section>
 </RoutePage>;
}
