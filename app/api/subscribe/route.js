import {cmsRequest} from '../../../lib/catalog';
export async function POST(request){
 const values=await request.json().catch(()=>null);
 if(!values)return Response.json({message:'Invalid form.'},{status:400});
 const data={kind:'email',email:String(values.email??'').trim().toLowerCase()};
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)||data.email.length>254)return Response.json({message:'Enter a valid email address.'},{status:400});
 try{
  const response=await cmsRequest('/api/events',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
  if(!response)return Response.json({message:'Demo preview. No subscription was registered.'});
  return Response.json(await response.json(),{status:response.status});
 }catch{return Response.json({message:'Could not save. Please try again.'},{status:503});}
}
