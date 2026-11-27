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
export const crest = import.meta.env.BASE_URL + "crest.svg";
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
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footgrid">
          <div>
            <Brand />
            <p>
              EMS Corporation Stadium
              <br />
              Kozhikode, Kerala, India
            </p>
          </div>
          <div>
            <h3>Contact the club</h3>
            <a href="mailto:calicutfootballclub2024@gmail.com">
              calicutfootballclub2024@gmail.com
            </a>
            <Socials />
          </div>
          <div>
            <h3>Club partners</h3>
            {/* TODO: Replace the reserved partner mark with approved sponsor logos. */}
            <div className="partner">Partner marks pending</div>
            <a href="https://www.superleaguekerala.com/">
              Super League Kerala ↗
            </a>
          </div>
        </div>
        <div className="credits">
          Independent supporter project by Rashid · Match photography: Super
          League Kerala via Football Kerala · Concept crest and colours.
        </div>
      </div>
    </footer>
  );
}
