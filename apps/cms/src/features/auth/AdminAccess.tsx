import {useEffect, useState} from 'react';
import {startAuthentication, startRegistration} from '@simplewebauthn/browser';
import {GlassShell} from '../../components/ui/liquid-glass-sign-in';

export const adminMode = import.meta.env.MODE === 'cms-admin';
const base = '/api/v1/admin/auth/';
async function post(path:string, body:unknown) {
  const response = await fetch(base + path, {method:'POST', credentials:'same-origin',
    headers:{'Content-Type':'application/json'}, body:JSON.stringify(body)});
  if (!response.ok) throw new Error('Request failed');
  return response.json();
}
export function useAdminSession(signed:boolean, setSigned:(value:boolean)=>void) {
  useEffect(()=>{
    if (!adminMode) return;
    let active=true;
    const refresh=async()=>{
      try {
        const response=await fetch(base+'session',{credentials:'same-origin',cache:'no-store'});
        const valid=response.ok && (await response.json()).authenticated===true;
        if(active) setSigned(valid);
      } catch { if(active) setSigned(false); }
    };
    void refresh();
    window.addEventListener('focus',refresh);
    const timer=window.setInterval(refresh,60000);
    return ()=>{active=false;window.removeEventListener('focus',refresh);window.clearInterval(timer)};
  },[signed,setSigned]);
}
export async function logoutAdmin() { await post('logout',{}); }
export function AdminAccess({onLogin}:{onLogin:()=>void}) {
  const [enroll,setEnroll]=useState(false),[invite,setInvite]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState('');
  async function submit(event:React.FormEvent) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);setError('');
    try {
      const options=await post('options',enroll?{invite:invite.trim()}:{});
      const credential=enroll?await startRegistration({optionsJSON:options}):await startAuthentication({optionsJSON:options});
      await post('verify',credential);setInvite('');onLogin();
    } catch {setError('Sign-in could not be completed. Check your passkey or invitation and try again.')}
    finally {setBusy(false)}
  }
  return <GlassShell><h1>{enroll?'Accept invitation':'Welcome back'}</h1><p className="lgs__sub">Calicut FC administration</p>
    <form className="lgs__form" onSubmit={submit}>
      {enroll && <label>Invitation code<input type="password" autoComplete="off" required value={invite} onChange={e=>setInvite(e.target.value)}/></label>}
      {error && <p role="alert" className="lgs__error">{error}</p>}
      <button className="lgs__submit" disabled={busy}>{busy?'Waiting for passkey…':enroll?'Create admin passkey':'Sign in with passkey'}</button>
      <button type="button" disabled={busy} onClick={()=>{setEnroll(!enroll);setError('');setInvite('')}}>{enroll?'Back to sign in':'Use an invitation'}</button>
    </form></GlassShell>;
}
