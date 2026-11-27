import React, { useEffect, useRef, useState } from "react";

export const pages = {
  home: "Home",
  club: "The club",
  squad: "Squad",
  fixtures: "Fixtures & results",
  news: "News",
  fans: "Fan zone",
};
export const socials = {
  Instagram: "https://www.instagram.com/calicut_fc_official/",
  Facebook: "https://www.facebook.com/calicutfootballclub",
  X: "https://x.com/calicutfc",
};
export const crest = import.meta.env.BASE_URL + "crest.webp";
export function Brand() {
  return (
    <a
      className="brand flex items-center gap-3"
      href="#/home"
      aria-label="Calicut Football Club home"
    >
      <img src={crest} alt="" width="40" height="47" />
      <b>
        CALICUT <small>FOOTBALL CLUB</small>
      </b>
    </a>
  );
}
export function Header({ page }) {
  const [open, setOpen] = useState(false),
    button = useRef(null);
  useEffect(() => {
    setOpen(false);
  }, [page]);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          button.current.focus();
        }
      }}
    >
      <div className="utility">
        <div className="wrap flex justify-between">
          <span>KOZHIKODE, KERALA</span>
          <a href="https://www.superleaguekerala.com/">SUPER LEAGUE KERALA ↗</a>
        </div>
      </div>
      <div className="wrap navrow">
        <Brand />
        <button
          ref={button}
          className="menu"
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close ×" : "Menu ☰"}
        </button>
        <nav
          id="navigation"
          aria-label="Main navigation"
          className={open ? "open" : ""}
        >
          {Object.entries(pages).map(([key, label]) => (
            <a
              key={key}
              href={"#/" + key}
              onClick={() => setOpen(false)}
              aria-current={page === key ? "page" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
export function Socials() {
  return (
    <div className="socials">
      {Object.entries(socials).map(([name, url]) => (
        <a href={url} key={name}>
          <b aria-hidden="true">
            {{ Instagram: "◎", Facebook: "f", X: "𝕏" }[name]}
          </b>
          {name} ↗
        </a>
      ))}
    </div>
  );
}
const kitPartners = [
  ["Aster", "Main kit sponsor"],
  ["Hyve Sports", "Kit manufacturer"],
  ["Peekay Steel Castings", "Kit sponsor"],
  ["IBS Software", "Kit sponsor"],
  ["IBS Futurepoint", "Kit sponsor"],
];

export function Footer() {
  return <footer className="club-footer">
    <section className="partner-wall" aria-label="Season three kit partners">
      <div className="wrap">
        <div className="partner-heading"><span>CALICUT FC</span><h2>Club partners</h2><span>SLK / SEASON 03</span></div>
        <ul>{kitPartners.map(([name,role])=><li key={name}><strong>{name}</strong><small>{role}</small></li>)}</ul>
      </div>
    </section>
    <div className="wrap">
      <div className="footer-directory">
        <div><Brand/><p>EMS Corporation Stadium<br/>Kozhikode, Kerala, India</p></div>
        <div><h3>Explore the club</h3><div className="footer-links">{Object.entries(pages).map(([key,label])=><a key={key} href={"#/"+key}>{label}</a>)}</div></div>
        <div><h3>Club channels</h3><Socials/><a href="mailto:calicutfootballclub2024@gmail.com">Contact the club ↗</a></div>
        <div className="jersey-detail" role="img" aria-label="Navy and teal home jersey with the Calicut lighthouse crest"/></div>
      <div className="footer-base"><span>Independent supporter project by Rashid</span><a href="https://www.superleaguekerala.com/">Super League Kerala ↗</a></div>
      <small className="photo-credit">Match photography: Super League Kerala via Football Kerala.</small>
    </div></footer>;
}
