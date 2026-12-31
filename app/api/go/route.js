import {catalog,cmsRequest} from '../../../lib/catalog';
import {destination} from '../../../lib/affiliate';
export const dynamic='force-dynamic';
export async function GET(request){
 const params=new URL(request.url).searchParams;
 const {products}=await catalog();
 const product=products.find(p=>p.slug===params.get('slug'));
 const listing=product?.listings.find(x=>x.store===params.get('store'));
 if(!listing)return new Response('Listing unavailable',{status:404});
 let url;
 try{url=destination(listing);}catch{return new Response('Invalid store destination',{status:422});}
 try{
  await cmsRequest('/api/events',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind:'click',slug:product.slug,store:listing.store})});
 }catch{console.error('CMS click logging unavailable');}
 return new Response(null,{status:302,headers:{Location:url.href,'Cache-Control':'no-store'}});
}
