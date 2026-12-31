import {timingSafeEqual} from 'node:crypto';
import {revalidatePath,revalidateTag} from 'next/cache';

/** POST /api/revalidate — called by the CMS after every change so the storefront updates at once. */
export async function POST(request){
 const token=process.env.PRICEVS_CMS_TOKEN;
 const supplied=Buffer.from(request.headers.get('authorization')??'');
 const expected=Buffer.from('Bearer '+(token??''));
 if(!token||supplied.length!==expected.length||!timingSafeEqual(supplied,expected))return Response.json({message:'Unauthorized'},{status:401});
 revalidateTag('catalog');
 revalidatePath('/','layout');
 return Response.json({revalidated:true,at:new Date().toISOString()});
}
