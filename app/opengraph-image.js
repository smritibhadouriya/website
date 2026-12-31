import {ImageResponse} from 'next/og';

export const alt='PriceVS — Compare electronics and beauty prices across Indian stores';
export const size={width:1200,height:630};
export const contentType='image/png';

export default function Image(){
 return new ImageResponse(
  <div style={{width:'100%',height:'100%',display:'flex',flexDirection:'column',justifyContent:'space-between',padding:72,background:'linear-gradient(135deg,#0b1022 0%,#1e1b4b 55%,#4c1d95 100%)',color:'white',fontFamily:'sans-serif'}}>
   <div style={{display:'flex',alignItems:'center',gap:20}}>
    <div style={{display:'flex',alignItems:'center',justifyContent:'center',width:72,height:72,borderRadius:20,background:'linear-gradient(135deg,#6366f1,#d946ef)',fontSize:34,fontWeight:800}}>VS</div>
    <div style={{fontSize:40,fontWeight:800}}>PriceVS</div>
   </div>
   <div style={{display:'flex',flexDirection:'column',gap:20}}>
    <div style={{fontSize:76,fontWeight:800,lineHeight:1.05,letterSpacing:-2}}>Never overpay for tech &amp; beauty again.</div>
    <div style={{fontSize:32,color:'#c7d2fe'}}>Compare prices across Amazon, Flipkart and Nykaa.</div>
   </div>
   <div style={{display:'flex',gap:16,fontSize:26,color:'#e0e7ff'}}>
    {['Phones','Laptops','Audio','Appliances','Makeup','Skincare'].map(label=><div key={label} style={{display:'flex',padding:'10px 22px',borderRadius:999,background:'rgba(255,255,255,.12)'}}>{label}</div>)}
   </div>
  </div>,
  size,
 );
}
