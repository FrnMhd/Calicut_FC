"use client";

import React, { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import "./kit-showcase.css";

type Season = "03" | "02" | "01";
const years: Record<Season, number> = {"03":2026, "02":2025, "01":2024};
const supporting = [
  { name:"Peekay Steel Castings", badge:"PK" },
  { name:"IBS Software", badge:"IS" },
  { name:"IBS Futurepoint", badge:"IF" },
];
const principal = [
  {name:"Aster", role:"Main kit sponsor", url:"https://www.asterdmhealthcare.com/", mark:"M16 1l3 10 10-3-7 8 7 8-10-3-3 10-3-10-10 3 7-8-7-8 10 3Z"},
  {name:"Hyve Sports", role:"Kit manufacturer", url:"https://hyvesports.com/", mark:"M2 6h6l7 10 7-10h8L16 28Zm7 0h6l3 4-3 4Z"},
];
const micro="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#063538]/70";

export function KitShowcase(){
 const [season,setSeason]=useState<Season>("03");
 const year=years[season];
 return <section className="kit-showcase bg-[#F4F7F6] py-10 text-[#063538] md:py-16" aria-labelledby="kit-title"><div className="wrap">
   <header className="flex flex-wrap items-center justify-between gap-4">
     <h2 id="kit-title" className="border-l-[3px] border-[#00B4B6] pl-3">Kit partners</h2>
     <label className="relative"><span className="sr-only">Kit partnership season</span>
       <select value={season} onChange={e=>setSeason(e.target.value as Season)} className="appearance-none rounded-full border border-[#D8E2DF] bg-white py-2.5 pl-5 pr-10 font-semibold">
       {(["03","02","01"] as const).map(n=><option key={n} value={n}>Season {n}</option>)}</select>
       <ChevronDown size={16} aria-hidden className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"/>
     </label></header>
   <div key={season} className="kit-season" aria-live="polite">
   <h3 className={micro}>Principal partners · {year}</h3>
   <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">{principal.map((p,i)=>
     <a key={p.name} href={p.url} className={'kit-principal group flex min-h-[180px] flex-col justify-between border border-t-[3px] p-6 '+(i===0?'bg-[#EBF3F1]':'bg-white')}>
       <div className="flex flex-1 items-center justify-center gap-3"><svg aria-hidden="true" width="38" height="38" viewBox="0 0 32 32"><path fill="currentColor" d={p.mark}/></svg><strong className="text-3xl font-semibold tracking-tight md:text-4xl">{p.name}</strong></div>
       <div className="flex items-center justify-between"><span className={micro}>{p.role}</span><ArrowUpRight aria-hidden size={20} className="motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/></div>
     </a>)}</div>
   <h3 className={micro}>Supporting kit sponsors</h3>
   {season==="03"?<ul className="grid grid-cols-1 gap-3.5 md:grid-cols-3">{supporting.map(p=><li key={p.name} className="flex items-center gap-4 border border-[#D8E2DF] bg-white p-5"><span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-[#EBF3F1] text-xs font-bold">{p.badge}</span><strong className="text-lg font-semibold md:text-xl">{p.name}</strong></li>)}</ul>:<p className="kit-note">The {year} season record lists the shirt sponsor and kit manufacturer. Additional kit sponsors are unconfirmed.</p>}
   <a className="kit-source" href={'https://en.wikipedia.org/wiki/'+year+'_Super_League_Kerala#Personnel_and_sponsorship'}>{year} season record <ArrowUpRight aria-hidden size={15}/></a>
   </div></div></section>
}
