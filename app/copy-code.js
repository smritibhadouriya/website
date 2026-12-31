'use client';
import {useState} from 'react';

export function CopyCode({code}){
 const [message,setMessage]=useState('');
 return <div className="coupon-code"><code>{code}</code><button className="primary" onClick={async()=>{
  try{await navigator.clipboard.writeText(code);setMessage('Copied');}catch{setMessage('Select and copy the displayed code.');}
 }}>Copy code</button><small role="status">{message}</small></div>;
}
