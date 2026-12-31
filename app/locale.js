'use client';
import {useEffect,useRef,useState,useSyncExternalStore} from 'react';
import {Check,Globe,X} from './icons';

// Visitor language + currency.
// - Language: the site is written in English; any other language is machine-translated by Google's
//   website translator, which is loaded only after a visitor picks one (no cost for everyone else).
// - Currency: prices are stored and rendered in INR (that is what Indian stores charge). For other
//   currencies the rendered ₹ amounts are rewritten after hydration using today's rate from /api/fx.
//   The currency is guessed from the visitor's time zone and can be changed in the switcher.

export const languages=[['en','English'],['hi','हिन्दी'],['bn','বাংলা'],['mr','मराठी'],['ta','தமிழ்'],['te','తెలుగు'],['gu','ગુજરાતી'],['kn','ಕನ್ನಡ'],['ml','മലയാളം'],['pa','ਪੰਜਾਬੀ'],['or','ଓଡ଼ିଆ'],['ur','اردو'],['ne','नेपाली'],['es','Español'],['fr','Français'],['de','Deutsch'],['it','Italiano'],['pt','Português'],['ru','Русский'],['ar','العربية'],['tr','Türkçe'],['id','Indonesia'],['zh-CN','中文'],['ja','日本語'],['ko','한국어']];
export const currencies=[['INR','₹','Indian rupee'],['USD','$','US dollar'],['EUR','€','Euro'],['GBP','£','British pound'],['AED','AED','UAE dirham'],['SAR','SAR','Saudi riyal'],['QAR','QAR','Qatari riyal'],['KWD','KWD','Kuwaiti dinar'],['CAD','CA$','Canadian dollar'],['AUD','A$','Australian dollar'],['NZD','NZ$','NZ dollar'],['SGD','S$','Singapore dollar'],['MYR','RM','Malaysian ringgit'],['JPY','¥','Japanese yen'],['CNY','CN¥','Chinese yuan'],['NPR','Rs','Nepalese rupee'],['BDT','৳','Bangladeshi taka'],['LKR','Rs','Sri Lankan rupee'],['ZAR','R','South African rand'],['CHF','CHF','Swiss franc']];
const known=new Set(currencies.map(([code])=>code));

// ---- currency guess from time zone -------------------------------------------------------------
const euro='Amsterdam Andorra Athens Berlin Bratislava Brussels Dublin Helsinki Lisbon Ljubljana Luxembourg Madrid Malta Monaco Paris Riga Rome Tallinn Vienna Vilnius Zagreb'.split(' ');
function guessCurrency(){
 let zone='';try{zone=Intl.DateTimeFormat().resolvedOptions().timeZone||'';}catch{}
 if(/^Asia\/(Kolkata|Calcutta)$/.test(zone)||!zone)return 'INR';
 const city=zone.split('/').pop();
 if(zone==='Europe/London')return 'GBP';
 if(zone==='Europe/Zurich')return 'CHF';
 if(zone.startsWith('Europe/')&&euro.includes(city))return 'EUR';
 const map={Dubai:'AED',Riyadh:'SAR',Qatar:'QAR',Kuwait:'KWD',Singapore:'SGD',Kuala_Lumpur:'MYR',Tokyo:'JPY',Shanghai:'CNY',Kathmandu:'NPR',Katmandu:'NPR',Dhaka:'BDT',Colombo:'LKR',Johannesburg:'ZAR',Auckland:'NZD',Toronto:'CAD',Vancouver:'CAD',Edmonton:'CAD',Winnipeg:'CAD',Halifax:'CAD',Regina:'CAD',St_Johns:'CAD'};
 if(map[city])return map[city];
 if(zone.startsWith('Australia/'))return 'AUD';
 return 'USD';
}

// ---- tiny store ----------------------------------------------------------------------------------
const listeners=new Set();
let state={currency:'INR',lang:'en',ready:false};
const emit=patch=>{state={...state,...patch};listeners.forEach(fn=>fn());};
const subscribe=fn=>{listeners.add(fn);return()=>listeners.delete(fn);};
const useLocale=()=>useSyncExternalStore(subscribe,()=>state,()=>state);

const readLang=()=>{const match=document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]*\/([^;]+)/);return match&&match[1]!=='en'?decodeURIComponent(match[1]):'en';};

// ---- currency rewriting ----------------------------------------------------------------------------
const RX=/₹\s?(\d[\d,]*(?:\.\d+)?)(\s?[kKL]\b)?/g;
const original=new WeakMap();  // text node → its INR text
const written=new WeakMap();   // text node → the text this script last wrote
let rate=1,formatter=null,observer=null;

function format(inr){
 const value=inr*rate;
 return formatter[value<100?1:0].format(value);
}
function convert(text){
 return text.replace(RX,(_,number,suffix)=>{
  let value=parseFloat(number.replace(/,/g,''));
  const unit=suffix?.trim();
  if(unit==='k'||unit==='K')value*=1e3;else if(unit==='L')value*=1e5;
  return format(value);
 });
}
const skip=node=>{const tag=node.parentNode?.nodeName;return tag==='SCRIPT'||tag==='STYLE'||tag==='TEXTAREA'||node.parentNode?.closest?.('.notranslate-price');};
function fix(node){
 const now=node.nodeValue;
 // Text this script wrote keeps its stored INR source; anything else is a fresh value from React.
 if(written.get(node)!==now){
  if(now.includes('₹'))original.set(node,now);
  else if(original.has(node)){original.delete(node);written.delete(node);return;}
 }
 const source=original.get(node);if(!source)return;
 const next=state.currency==='INR'?source:convert(source);
 if(next!==now){node.nodeValue=next;}
 written.set(node,next);
}
function sweep(root){
 if(root.nodeType===3){if(!skip(root))fix(root);return;}
 if(root.nodeType!==1)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:node=>(node.nodeValue.includes('₹')||original.has(node))&&!skip(node)?1:3});
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(fix);
}
async function loadRate(code){
 if(code==='INR')return 1;
 try{
  const cached=JSON.parse(localStorage.getItem('pv-fx')||'null');
  if(cached&&Date.now()-cached.t<12*3600e3&&cached.rates[code])return cached.rates[code];
  const data=await (await fetch('/api/fx')).json();
  localStorage.setItem('pv-fx',JSON.stringify({t:Date.now(),rates:data.rates}));
  return data.rates[code]||null;
 }catch{return null;}
}
async function applyCurrency(code){
 const value=await loadRate(code);
 if(value==null){code='INR';}
 rate=value??1;
 formatter=[0,2].map(digits=>new Intl.NumberFormat('en',{style:'currency',currency:code,currencyDisplay:'narrowSymbol',minimumFractionDigits:digits,maximumFractionDigits:digits}));
 emit({currency:code});
 document.documentElement.dataset.currency=code;
 sweep(document.body);
 if(code!=='INR'&&!observer){
  observer=new MutationObserver(records=>{for(const record of records){
   if(record.type==='characterData')sweep(record.target);
   else record.addedNodes.forEach(sweep);
  }});
  observer.observe(document.body,{subtree:true,childList:true,characterData:true});
 }
}
export function setCurrency(code){
 if(!known.has(code))return;
 try{localStorage.setItem('pv-cur',code);}catch{}
 applyCurrency(code);
}

// ---- translation -------------------------------------------------------------------------------------
function loadTranslator(){
 if(window.__pvTranslate)return;window.__pvTranslate=true;
 // Google's translator wraps text in <font> nodes; keep React from crashing when it later removes or
 // reorders nodes that were moved (facebook/react#11538).
 const removeChild=Node.prototype.removeChild;
 Node.prototype.removeChild=function(child){return child.parentNode===this?removeChild.call(this,child):child;};
 const insertBefore=Node.prototype.insertBefore;
 Node.prototype.insertBefore=function(node,ref){return ref&&ref.parentNode!==this?node:insertBefore.call(this,node,ref);};
 const holder=document.createElement('div');holder.id='gt-el';holder.hidden=true;document.body.appendChild(holder);
 window.pvTranslateInit=()=>new window.google.translate.TranslateElement({pageLanguage:'en',autoDisplay:false},'gt-el');
 const script=document.createElement('script');
 script.src='https://translate.google.com/translate_a/element.js?cb=pvTranslateInit';script.async=true;
 document.body.appendChild(script);
}
export function setLanguage(code){
 const host=location.hostname,gone='googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
 document.cookie=gone;document.cookie=gone+'; domain='+host;document.cookie=gone+'; domain=.'+host;
 if(code!=='en')document.cookie='googtrans=/en/'+code+'; path=/; max-age=31536000; SameSite=Lax';
 location.reload();
}

// ---- runtime (mounted once in the layout) --------------------------------------------------------------
export function LocaleRuntime(){
 useEffect(()=>{
  const lang=readLang();
  emit({lang,ready:true});
  if(lang!=='en'){document.documentElement.lang=lang;loadTranslator();}
  let saved=null;try{saved=localStorage.getItem('pv-cur');}catch{}
  const code=known.has(saved)?saved:guessCurrency();
  if(code==='INR')return;
  // Wait until hydration and idle so rewriting text can never race React's own markup.
  const start=()=>applyCurrency(code);
  const idle=window.requestIdleCallback||(fn=>setTimeout(fn,200));
  if(document.readyState==='complete')idle(start);else window.addEventListener('load',()=>idle(start),{once:true});
 },[]);
 return null;
}

// ---- header switcher ---------------------------------------------------------------------------------
export function LocaleSwitch(){
 const {currency,lang}=useLocale();
 const [open,setOpen]=useState(false);
 const box=useRef(null);
 useEffect(()=>{
  if(!open)return;
  const close=event=>{if(event.type==='keydown'?event.key==='Escape':!box.current?.contains(event.target))setOpen(false);};
  document.addEventListener('pointerdown',close);document.addEventListener('keydown',close);
  return()=>{document.removeEventListener('pointerdown',close);document.removeEventListener('keydown',close);};
 },[open]);
 const symbol=currencies.find(([code])=>code===currency)?.[1]??'₹';
 const short=(lang.split('-')[0]||'en').toUpperCase();
 return <div className="loc notranslate" translate="no" ref={box}>
  <button type="button" className="loc-btn" aria-expanded={open} aria-haspopup="dialog" onClick={()=>setOpen(value=>!value)}>
   <Globe size={17}/><span className="loc-code">{short}</span><span className="loc-cur">{symbol}</span>
   <span className="sr-only">Change language and currency</span>
  </button>
  {open&&<div className="loc-panel" role="dialog" aria-label="Language and currency">
   <div className="loc-head"><b>Language &amp; currency</b><button type="button" className="loc-x" onClick={()=>setOpen(false)} aria-label="Close"><X size={16}/></button></div>
   <p className="loc-h">Language</p>
   <ul className="loc-grid">{languages.map(([code,label])=><li key={code}><button type="button" aria-pressed={lang===code} onClick={()=>lang!==code&&setLanguage(code)}>{label}{lang===code&&<Check size={14}/>}</button></li>)}</ul>
   <p className="loc-h">Currency</p>
   <ul className="loc-grid">{currencies.map(([code,sign,name])=><li key={code}><button type="button" aria-pressed={currency===code} title={name} onClick={()=>{setCurrency(code);}}><span><b>{code}</b> {sign}</span>{currency===code&&<Check size={14}/>}</button></li>)}</ul>
   <p className="loc-note">Non-English languages are machine translated. Prices in other currencies are converted at today&apos;s rate for reference; stores charge in Indian rupees (₹).</p>
  </div>}
 </div>;
}
