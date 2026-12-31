import {sampleSpecs} from './sample-specs.mjs';
import {shortNames} from './short-names.mjs';
export const stores = {
 Amazon:'https://www.amazon.in/s?k=', Flipkart:'https://www.flipkart.com/search?q=', Croma:'https://www.croma.com/search/?text=', 'Reliance Digital':'https://www.reliancedigital.in/search?q=', Myntra:'https://www.myntra.com/', Ajio:'https://www.ajio.com/search/?text=', 'Vijay Sales':'https://www.vijaysales.com/search/', Nykaa:'https://www.nykaa.com/search/result/?q=', 'Tata CLiQ':'https://www.tatacliq.com/search/?searchCategory=all&text=', FirstCry:'https://www.firstcry.com/', Purplle:'https://www.purplle.com/', Decathlon:'https://www.decathlon.in/'
};

// Sample catalog used when no CMS is configured. Ratings, MRP and highlights are illustrative.
// [slug, title, category, prices, brand, dropPercent, {image, mrp, rating, reviews, highlights}]
const rows = [
 // Electronics
 ['iphone-16','Apple iPhone 16 (128GB, Teal)','Mobiles',{Amazon:68490,Flipkart:71990,Croma:69900,'Reliance Digital':70490,'Vijay Sales':70900},'Apple',14,
  {image:'/products/iphone-16.jpg',mrp:79900,rating:4.6,reviews:12840,highlights:['A18 chip with Apple Intelligence','48MP Fusion camera','Camera Control button','USB‑C · up to 22h video']}],
 ['samsung-galaxy-s24-ultra','Samsung Galaxy S24 Ultra (12GB, 256GB)','Mobiles',{Amazon:109999,Flipkart:111999,Croma:112499,'Reliance Digital':113999},'Samsung',17,
  {image:'/products/samsung-galaxy-s24-ultra.jpg',mrp:131999,rating:4.6,reviews:5310,highlights:['200MP quad camera','Built‑in S Pen','Galaxy AI features','Titanium frame']}],
 ['oneplus-12','OnePlus 12 (5G, 256GB)','Mobiles',{Flipkart:58489,Amazon:69890,'Reliance Digital':59500},'OnePlus',16,
  {image:'/products/oneplus-12.jpg',mrp:69999,rating:4.5,reviews:8421,highlights:['Snapdragon 8 Gen 3','Hasselblad triple camera','100W SUPERVOOC charging','2K 120Hz LTPO display']}],
 ['asus-tuf-a15','ASUS TUF Gaming A15 (Ryzen 7, RTX 4050)','Laptops',{Amazon:64990,Flipkart:68500,Croma:67900},'ASUS',28,
  {image:'/products/asus-tuf-a15.jpg',mrp:89990,rating:4.3,reviews:2140,highlights:['Ryzen 7 7435HS','RTX 4050 6GB graphics','144Hz FHD display','16GB DDR5 · 512GB SSD']}],
 ['lenovo-loq-gaming','Lenovo LOQ Gaming Laptop (Core i5, RTX 3050)','Laptops',{Flipkart:62990,Amazon:64490,Croma:65990},'Lenovo',26,
  {image:'/products/lenovo-loq-gaming.jpg',mrp:84990,rating:4.2,reviews:1680,highlights:['Intel Core i5 12th Gen','RTX 3050 6GB','15.6" 144Hz display','16GB RAM · 512GB SSD']}],
 ['sony-wh-1000xm5','Sony WH-1000XM5 Noise Cancelling Headphones','Audio',{Amazon:23990,Croma:25490,'Vijay Sales':25990},'Sony',31,
  {image:'/products/sony-wh-1000xm5.jpg',mrp:34990,rating:4.5,reviews:6400,highlights:['Industry‑leading ANC','30h battery life','Multipoint pairing','LDAC Hi‑Res audio']}],
 ['apple-airpods-4','Apple AirPods 4 with Active Noise Cancellation','Audio',{Amazon:16990,Flipkart:17490,Croma:17900,'Vijay Sales':17690},'Apple',5,
  {image:'/products/apple-airpods-4.jpg',mrp:17900,rating:4.4,reviews:3120,highlights:['Active Noise Cancellation','Personalised Spatial Audio','USB‑C charging case','H2 chip']}],
 ['jbl-flip-6','JBL Flip 6 Portable Bluetooth Speaker','Audio',{Amazon:8999,Croma:9499,Flipkart:9999},'JBL',40,
  {image:'/products/jbl-flip-6.jpg',mrp:14999,rating:4.5,reviews:9800,highlights:['IP67 water & dust proof','12h playtime','Racetrack woofer + tweeter','PartyBoost pairing']}],
 ['lg-split-ac','LG 1.5 Ton 5 Star AI Dual Inverter Split AC','Home Appliances',{Amazon:44990,Flipkart:45490,Croma:46990,'Reliance Digital':45990,'Vijay Sales':46490},'LG',43,
  {image:'/products/lg-split-ac.jpg',mrp:78990,rating:4.3,reviews:4210,highlights:['5 Star energy rating','AI convertible 6‑in‑1','Copper condenser','Anti‑virus protection filter']}],
 ['samsung-front-load-washer','Samsung 7 kg 5 Star Front Load Washing Machine','Home Appliances',{Amazon:30990,Flipkart:31490,Croma:32490},'Samsung',24,
  {image:'/products/samsung-front-load-washer.jpg',mrp:41000,rating:4.4,reviews:7350,highlights:['Digital Inverter motor','Hygiene steam wash','1200 RPM spin','5 Star energy rating']}],
 ['digital-air-fryer','Philips Essential Digital Air Fryer (4.1 L)','Home Appliances',{Croma:5450,Amazon:5990,Flipkart:6290},'Philips',39,
  {image:'/products/digital-air-fryer.jpg',mrp:8995,rating:4.2,reviews:3400,highlights:['Rapid Air technology','4.1 L basket','7 preset menus','Dishwasher‑safe parts']}],
 // Beauty & personal care
 ['maybelline-fit-me','Maybelline Fit Me Matte + Poreless Foundation (30ml)','Beauty & Grooming',{Nykaa:540,Amazon:635,Myntra:665},'Maybelline',28,
  {image:'/products/maybelline-fit-me.jpg',mrp:749,rating:4.3,reviews:41200,highlights:['Matte + poreless finish','Normal to oily skin','Lightweight, blendable','30 ml']}],
 ['minimalist-niacinamide','Minimalist 10% Niacinamide Face Serum (30ml)','Beauty & Grooming',{Purplle:539,Amazon:579,Nykaa:599},'Minimalist',10,
  {image:'/products/minimalist-niacinamide.jpg',mrp:599,rating:4.4,reviews:28900,highlights:['10% niacinamide + zinc','Targets blemishes & oil','Fragrance‑free','30 ml']}],
 ['matte-lipstick','Long-Stay Matte Lipstick Duo','Beauty & Grooming',{Nykaa:549,Amazon:649,Myntra:699},undefined,39,
  {image:'/products/matte-lipstick.jpg',mrp:899,rating:4.1,reviews:2300,highlights:['Two everyday shades','Transfer‑resistant matte','Enriched with vitamin E']}],
 ['philips-bt3211-trimmer','Philips Series 3000 Beard Trimmer BT3211','Beauty & Grooming',{Amazon:1349,Flipkart:1399,Croma:1449,Nykaa:1499},'Philips',39,
  {image:'/products/philips-bt3211-trimmer.jpg',mrp:2195,rating:4.3,reviews:52000,highlights:['20 length settings','60 min cordless use','Self‑sharpening blades','USB charging']}],
 ['biotin-gummies','Hair, Skin & Nails Biotin Gummies (60 Count)','Fitness & Nutrition',{Amazon:599,Purplle:629,Nykaa:649},undefined,40,
  {image:'/products/biotin-gummies.jpg',mrp:999,rating:4.2,reviews:6100,highlights:['Biotin + vitamin E','Sugar‑coated gummies','60 count · 2 per day']}],
];

export const samples = rows.map(([slug,title,category,prices,brand,dropPercent,extra={}])=>{
 const listings=Object.entries(prices).map(([store,price])=>({store,price,url:stores[store]+encodeURIComponent(title)})).sort((a,b)=>a.price-b.price);
 const history=Array.from({length:30},(_,i)=>({day:new Date(Date.now()-(29-i)*86400000).toISOString().slice(0,10),price:listings[0].price+Math.round(listings[0].price*((29-i)*0.003+Math.sin(i)*0.018))}));
 if(slug==='iphone-16'){
  const terms={Amazon:['Tomorrow',3000,0],Croma:['Store pickup',1500,0],Flipkart:['2 days',2500,0],'Reliance Digital':['2 days',2000,0],'Vijay Sales':['3 days',1500,0]};
  for(const listing of listings){
   const [delivery,discount,shipping]=terms[listing.store];
   Object.assign(listing,{delivery,discount,shipping});
  }
 }
 const {image,...details}=extra;
 return {slug,title,category,brand,dropPercent,image,listings,history,...details,...(sampleSpecs[slug]&&{specs:sampleSpecs[slug]}),...(shortNames[slug]&&{shortTitle:shortNames[slug]})};
});
export const money = value => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(value);
export const compact = value => value>=1000?(value/1000).toFixed(value>=10000?0:1).replace(/\.0$/,'')+'k':String(value);
export const go = (slug,store) => '/api/go?'+new URLSearchParams({slug,store});
/** Percentage off MRP for the lowest listing, or null when no MRP is known. */
export const offPercent = product => product.mrp&&product.mrp>product.listings[0].price?Math.round(100*(product.mrp-product.listings[0].price)/product.mrp):null;
