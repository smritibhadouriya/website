// INR → other currency rates for the visitor currency switcher. Cached for 12 hours; a built-in table
// keeps prices converting if the rate provider is down.
export const revalidate=43200;

const codes=['USD','EUR','GBP','AED','SAR','QAR','KWD','CAD','AUD','NZD','SGD','MYR','JPY','CNY','NPR','BDT','LKR','ZAR','CHF'];
const fallback={USD:0.01076,EUR:0.01006,GBP:0.008418,AED:0.03951,SAR:0.04034,QAR:0.03916,KWD:0.003355,CAD:0.01545,AUD:0.0165,NZD:0.01995,SGD:0.01399,MYR:0.04478,JPY:1.743,CNY:0.07191,NPR:1.6,BDT:1.344,LKR:3.591,ZAR:0.1911,CHF:0.009296};
const headers={'Cache-Control':'public, max-age=3600, s-maxage=43200, stale-while-revalidate=86400'};

export async function GET(){
 try{
  const response=await fetch('https://open.er-api.com/v6/latest/INR',{next:{revalidate:43200}});
  const data=await response.json();
  if(data?.result==='success'){
   const rates=Object.fromEntries(codes.filter(code=>data.rates[code]>0).map(code=>[code,data.rates[code]]));
   return Response.json({rates:{...fallback,...rates},updated:data.time_last_update_utc},{headers});
  }
 }catch{}
 return Response.json({rates:fallback,fallback:true},{headers});
}
