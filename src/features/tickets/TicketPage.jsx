import React,{useEffect,useRef,useState} from "react";
import {Check,Info} from "lucide-react";
import {TicketSelection} from "./TicketSelection";
import {clampQuantity} from "./ticket-model";
import {demoMatches,getSelection,quote,validateContact} from "./ticket-checkout-model";
import "./ticket-page.css";
import {TicketOrderSummary} from "./TicketOrderSummary";
import {TicketFaq} from "./TicketFaq";
import {TicketHero} from "./TicketHero";
import {TicketCompletion} from "./TicketCompletion";
import {TicketContactForm} from "./TicketContactForm";
import {TicketReview} from "./TicketReview";
import {createDemoPasses,savePasses} from "./demo-ticket-wallet";

const money=n=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(n);
const empty={name:"",email:"",phone:"",accept:false};
const steps=["Select tickets","Your details","Review","Complete"];
export function TicketPage(){
  const [selection,setSelection]=useState(()=>getSelection("B02",1));
  const [matchId,setMatchId]=useState(demoMatches[0].id);
  const [step,setStep]=useState(0);
  const [contact,setContact]=useState(empty);
  const [errors,setErrors]=useState({});
  const [confirmed,setConfirmed]=useState(false);
  const [passes,setPasses]=useState([]);
  const [saved,setSaved]=useState(false);
  const finishing=useRef(false);
  const heading=useRef(null);
  const didMount=useRef(false);
  const match=demoMatches.find(m=>m.id===matchId);
  const q=quote(selection.section,selection.quantity);
  useEffect(()=>{const params=new URLSearchParams(window.location.search);setSelection(getSelection(params.get("section"),params.get("quantity")));},[]);
  useEffect(()=>{if(didMount.current)heading.current?.focus();else didMount.current=true;},[step]);
  const select=section=>{setSelection(s=>({...s,section}));setConfirmed(false);};
  const updateQuantity=delta=>{setSelection(s=>({...s,quantity:clampQuantity(s.quantity+delta)}));setConfirmed(false);};
  const change=(field,value)=>{setContact(s=>({...s,[field]:value}));setErrors(s=>({...s,[field]:undefined}));setConfirmed(false);};
  function fillSampleDetails(){setContact({name:"Demo Supporter",email:"supporter@example.com",phone:"0000000000",accept:false});setErrors({});}
  function details(e){e.preventDefault();const next=validateContact(contact);setErrors(next);if(Object.keys(next).length){e.currentTarget.querySelector("#ticket-contact-"+Object.keys(next)[0])?.focus();return;}setStep(2);}
  function finish(){if(finishing.current||!confirmed||Object.keys(validateContact(contact)).length)return;finishing.current=true;const id="DEMO-"+(globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+"-"+Math.random().toString(36).slice(2)).toUpperCase();const next=createDemoPasses(matchId,selection.section,selection.quantity,id);setPasses(next);try{setSaved(savePasses(window.localStorage,next));}catch{setSaved(false);}setContact(empty);setErrors({});setStep(3);}
  function restart(){finishing.current=false;setPasses([]);setSaved(false);setSelection(getSelection("B02",1));setMatchId(demoMatches[0].id);setContact(empty);setErrors({});setConfirmed(false);setStep(0);}
  return <div className="ticket-buy">
    <TicketHero step={step} />
    <div className="wrap ticket-buy-shell" id="ticket-booking">
      <div className="ticket-buy-notice"><Info size={19}/><div><strong>Demonstration only — not an official ticket shop.</strong><p>Sample fixtures, section codes and prices are illustrative. No real booking, payment or valid entry ticket is created. Only non-personal demo passes are saved locally. Use fictional contact details.</p></div></div>
      <ol className="ticket-steps" aria-label="Booking progress">{steps.map((label,i)=><li key={label} aria-current={step===i?"step":undefined} data-done={step>i?"":undefined}><span>{step>i?<Check size={15}/>:String(i+1).padStart(2,"0")}</span><b>{label}</b></li>)}</ol>
      <div className="ticket-buy-grid">
        <div className="ticket-buy-main">
          <h2 tabIndex={-1} ref={heading}>{step===0?"Choose your match":step===1?"Ticket holder details":step===2?"Review your demo order":"Preview complete"}</h2>
          {step===0&&<TicketSelection matchId={matchId} setMatchId={setMatchId} selection={selection} q={q} select={select} updateQuantity={updateQuantity} money={money} onContinue={()=>setStep(1)}/>}
          {step===1&&<TicketContactForm contact={contact} errors={errors} change={change} details={details} onSample={fillSampleDetails} onBack={()=>setStep(0)}/>}
          {step===2&&<TicketReview contact={contact} confirmed={confirmed} setConfirmed={setConfirmed} onBack={()=>setStep(1)} finish={finish}/>}
          {step===3&&<TicketCompletion passes={passes} saved={saved} restart={restart}/>}
        </div>
        <TicketOrderSummary match={match} q={q} money={money}/>
      </div>
      <TicketFaq/>
    </div>
  </div>;
}
