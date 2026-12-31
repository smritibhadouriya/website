'use client';
import {useState} from 'react';

/** Email signup for the weekly deal digest. */
export function Form(){
 const [status,setStatus]=useState('');
 const [busy,setBusy]=useState(false);
 async function submit(event){
  event.preventDefault();
  setBusy(true);
  setStatus('');
  try{
   const values=Object.fromEntries(new FormData(event.currentTarget));
   const response=await fetch('/api/subscribe',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...values,kind:'email'})});
   setStatus((await response.json()).message);
  }catch{setStatus('Could not connect. Please try again.');}
  finally{setBusy(false);}
 }
 return <form className="signup email" onSubmit={submit}>
  <input aria-label="Email address" name="email" type="email" autoComplete="email" required placeholder="you@example.com"/>
  <button disabled={busy} className="blue">{busy?'Saving…':'Subscribe'}</button>
  {status&&<small className="form-status" role="status">{status}</small>}
 </form>;
}
