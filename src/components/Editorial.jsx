import React, { useEffect, useRef, useState } from "react";
import news from "../../data/news.json";
import honours from "../../data/honours.json";
import fixtures from "../../data/fixtures.json";
import shield from "../assets/shield.webp";
import match from "../assets/match.webp";
import champions from "../assets/champions.webp";
import { crest } from "./Layout";
import { dateLabel, MatchCentre, NextFixture, results } from "./Matches";
const images = { shield, match, champions };
export function NewsGrid() {
  return (
    <div className="newsgrid">
      {news.map((n) => (
        <a className="story" key={n.title} href={n.url}>
          <img src={images[n.image]} alt="" loading="lazy" />
          <div className="metadata">
            {n.category} <span> / </span> {dateLabel(n.date)}
          </div>
          <h3>{n.title}</h3>
          <p>{n.summary}</p>
          <strong>{n.source} ↗</strong>
        </a>
      ))}
    </div>
  );
}
function Counter({ value, label }) {
  const ref = useRef(null),
    [n, set] = useState(value);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function step(t) {
        const progress = Math.min(1, (t - start) / 650);
        set(Math.round(value * progress));
        if (progress < 1) frame = requestAnimationFrame(step);
      }
      frame = requestAnimationFrame(step);
    });
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);
  return (
    <div ref={ref}>
      <b aria-hidden="true">{n}</b>
      <span className="sr-only">{value} </span>
      <span>{label}</span>
    </div>
  );
}
export function Home() {
  return (
    <>
      <section className="hero">
        <div className="heroimage">
          <img
            src={shield}
            alt="Maximiliano Urruti celebrating on the pitch"
            fetchPriority="high"
          />
        </div>
        <div className="speedlines" aria-hidden="true" />
        <div className="wrap herocontent">
          <div className="eyebrow">
            <i /> SUPER LEAGUE KERALA <span>/</span> SEASON 03
          </div>
          <h1>
            CALICUT
            <br />
            <em>FOOTBALL CLUB</em>
            <span>.</span>
          </h1>
          <p>Kerala’s passion. One league. One vision.</p>
          <a className="button" href="#/club">
            DISCOVER THE CLUB <span>↗</span>
          </a>
        </div>
        <div className="photolabel">37 / MAXIMILIANO URRUTI</div>
        <img className="postercrest" src={crest} alt="Calicut Football Club crest" />
      </section>
      <MatchCentre compact />
      <section className="wrap block">
        <div className="sectionhead">
          <div>
            <span className="kicker">FROM KOZHIKODE</span>
            <h2>
              Club dispatch<span>.</span>
            </h2>
          </div>
          <a href="#/news">ALL NEWS ↗</a>
        </div>
        <NewsGrid />
      </section>
      <section className="archive">
        <div className="wrap archivegrid">
          <img
            src={champions}
            loading="lazy"
            alt="Calicut’s inaugural Super League Kerala championship celebration"
          />
          <div>
            <span className="kicker">THE HONOURS ARCHIVE / 2024</span>
            <h2>
              First season.
              <br />
              First champions.
            </h2>
            <p>A 2–1 win over Forca Kochi. A first title, lifted at home.</p>
            <a className="button" href="#/club">
              CLUB HISTORY ↗
            </a>
          </div>
        </div>
      </section>
      <div className="wrap block">
        <div className="sectionhead">
          <h2>Season in numbers</h2>
          <span className="kicker">SLK / LEAGUE PHASE 2026</span>
        </div>
        <div className="stats">
          <Counter value={1} label="League shield" />
          <Counter value={results.length} label="Matches played" />
          <Counter
            value={results.reduce(
              (a, m) => a + m.score[m.home === "Calicut FC" ? 0 : 1],
              0,
            )}
            label="Goals scored"
          />
        </div>
        <div className="nextgrid">
          <div>
            <span className="kicker">NEXT FIXTURE</span>
            <NextFixture />
          </div>
          <div className="quicklinks">
            <a href="#/squad">Meet the squad ↗</a>
            <a href="#/fixtures">Fixtures & results ↗</a>
            <a href="#/fans">The Beacons ↗</a>
          </div>
        </div>
      </div>
    </>
  );
}
export function Club() {
  return (
    <>
      <div className="clubintro">
        <div>
          <h2>From Kozhikode</h2>
          <p>
            Calicut Football Club was founded in May 2024. V K Mathews, Chairman
            of IBS Group and the club’s founder-chairman, launched the team in a
            city where football draws people from across Malabar.
          </p>
          <p>
            Calicut compete in Super League Kerala and became the first SLK
            franchise to earn a corporate entry into the Kerala Premier League.
          </p>
        </div>
        <img src={champions} alt="Season one champions, Calicut FC" />
      </div>
      <h2>Honours timeline</h2>
      {honours.map((h) => (
        <article className="timeline" key={h.year}>
          <b>{h.year}</b>
          <div>
            <span className="kicker">SEASON 0{h.season}</span>
            <h3>{h.honour}</h3>
            <p>{h.summary}</p>
          </div>
        </article>
      ))}
      <section className="upcoming">
        <span className="kicker">OUR HOME GROUND</span>
        <h2>EMS Corporation Stadium</h2>
        <p>Kozhikode, Kerala · Home of the 2024 SLK final.</p>
        <a href="https://www.google.com/maps/search/?api=1&query=EMS+Corporation+Stadium+Kozhikode">
          Stadium directions ↗
        </a>
      </section>
      <h2>Across the league</h2>
      <div className="rivals">
        {fixtures.leagueClubs.slice(1).map((c) => (
          <span key={c}>{c}</span>
        ))}
      </div>
    </>
  );
}
