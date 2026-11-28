import React from "react";
import { kitPartners } from "./Layout";
import sections from "../../data/club-sections.json";
import kit from "../assets/home-kit.webp";
import launch from "../assets/season-launch.webp";
import "./partners.css";

const seasonRecord =
  "https://en.wikipedia.org/wiki/2026_Super_League_Kerala#Personnel_and_sponsorship";
const launchReport =
  "https://www.pninews.com/calicut-fc-unveils-season-3-jersey-through-a-series-of-fan-engagement-activities/";

export function PartnersPage() {
  const leadPartners = kitPartners.filter(([, role]) => role !== "Kit sponsor");
  const sponsors = kitPartners.filter(([, role]) => role === "Kit sponsor");
  return (
    <article className="partner-edition">
      <header className="pe-hero">
        <div className="wrap pe-cover">
          <div>
            <a className="pe-back" href="#/club">
              ← The Club
            </a>
            <h1>
              Partners
              <br />
              <em>&amp; sponsors</em>
            </h1>
            <p>
              The names behind Calicut’s navy and teal shirt for the 2026–27
              Super League Kerala season.
            </p>
          </div>
          <figure>
            <img
              src={kit}
              alt="Detail of the lighthouse crest on the striped Calicut FC shirt"
              fetchPriority="high"
            />
            <figcaption>
              Home shirt <span>Season 03</span>
            </figcaption>
          </figure>
        </div>
      </header>
      <section className="wrap pe-directory">
        <div className="pe-title">
          <h2>Kit partners</h2>
          <a href={seasonRecord}>Season record</a>
        </div>
        <dl className="pe-leads">
          {leadPartners.map(([name, role]) => (
            <div key={name}>
              <dt>{role}</dt>
              <dd>{name}</dd>
            </div>
          ))}
        </dl>
        <section className="pe-sponsors">
          <h3>Supporting kit sponsors</h3>
          <ul>
            {sponsors.map(([name]) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </section>
      </section>
      <section className="pe-launch">
        <div className="wrap pe-launch-grid">
          <img
            src={launch}
            alt="Calicut FC’s first team wearing the Season 3 shirt at the squad launch"
            loading="lazy"
          />
          <div>
            <small>KOZHIKODE · SEPTEMBER 2026</small>
            <h2>The shirt reveal</h2>
            <p>
              Calicut unveiled the shirt online on 13 September. At Calicut
              Beach, fans watched a jersey emerge from a block of melting ice. A
              citywide treasure hunt followed, with clues shared through the
              club’s social channels.
            </p>
            <a href={launchReport}>Read the launch report</a>
          </div>
        </div>
      </section>
      <section className="wrap pe-enquiries">
        <div>
          <h2>Partnership enquiries</h2>
          <p>
            For sponsorship enquiries, contact Calicut FC through its registered
            club email.
          </p>
        </div>
        <a href="mailto:calicutfootballclub2024@gmail.com?subject=Partnership%20enquiry">
          Email the club <span aria-hidden="true">→</span>
        </a>
      </section>
      <details className="wrap pe-more">
        <summary>Explore the club</summary>
        <div>
          {sections
            .filter((s) => s.path !== "club/partners")
            .map((s) => (
              <a key={s.path} href={"#/" + s.path}>
                {s.label}
              </a>
            ))}
        </div>
      </details>
    </article>
  );
}
