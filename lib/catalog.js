import 'server-only';
import cutouts from '../public/cutouts/manifest.json';

// Product photos with a plain studio background have a transparent, cleaned-up copy in public/cutouts
// (made by scripts/cutout.mjs). The original stays available as product.photo.
const clean=products=>products.map(product=>cutouts[product.image]?{...product,photo:product.image,image:cutouts[product.image]}:product);

export async function cmsRequest(path, options={}) {
 const origin=process.env.PRICEVS_CMS_URL;
 if(!origin) return null;
 const token=process.env.PRICEVS_CMS_TOKEN;
 if(!token) throw new Error('PRICEVS_CMS_TOKEN is required when the CMS URL is configured.');
 return fetch(new URL(path,origin),{
  ...options, redirect:'error', signal:AbortSignal.timeout(20000),
  headers:{...options.headers,Authorization:'Bearer '+token}
 });
}

export async function catalog(historyDays=30){
 // Everything the storefront shows comes from the CMS. There is no sample fallback: invented prices
 // must never reach a visitor, so a missing CMS URL is a configuration error.
 const response=await cmsRequest('/api/catalog?days='+historyDays,{next:{revalidate:300,tags:['catalog']}});
 if(!response)throw new Error('PRICEVS_CMS_URL is not set: the storefront has no data source.');
 if(!response.ok)throw new Error('CMS catalog returned HTTP '+response.status);
 const data={offers:[],guides:{},sales:{},...await response.json()};
 return {...data,products:clean(data.products??[])};
}
