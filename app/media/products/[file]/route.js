import {readFile} from 'node:fs/promises';
import {join} from 'node:path';

// Product photos added by the daily import live in /media/products on disk, outside /public,
// so they are served without a rebuild. Same file names as /public/products (slug.jpg, slug-600.jpg).
export const dynamic='force-dynamic';
export async function GET(_request,{params}){
 const {file}=await params;
 if(!/^[a-z0-9]+(?:-[a-z0-9]+)*\.jpg$/.test(file))return new Response('Not found',{status:404});
 try{
  const body=await readFile(join(process.cwd(),'media','products',file));
  return new Response(body,{headers:{'Content-Type':'image/jpeg','Cache-Control':'public, max-age=86400, stale-while-revalidate=604800'}});
 }catch{return new Response('Not found',{status:404});}
}
