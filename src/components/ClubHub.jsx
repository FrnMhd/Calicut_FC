import React from "react";
import sections from "../../data/club-sections.json";
import honours from "../../data/honours.json";
import fixtures from "../../data/fixtures.json";
import { crest, kitPartners, socials } from "./Layout";
import champions from "../assets/champions.webp";
import kit from "../assets/home-kit.webp";
import shield from "../assets/shield.webp";
import "./club-hub.css";

const aiff = "https://www.the-aiff.com/club/16381";
const league = "https://www.superleaguekerala.com/";
function About() {
  return (
    <>
      <h2>From Kozhikode</h2>
      <p className="chapter-lead">
        In the club’s first season, the final came to Kozhikode. On 10 November
        2024, Calicut beat Forca Kochi 2–1 at EMS Corporation Stadium and lifted
        the first Super League Kerala trophy in front of their home crowd.
      </p>
      <dl className="club-facts">
        <div>
          <dt>Founded</dt>
          <dd>May 2024</dd>
        </div>
        <div>
          <dt>Home city</dt>
          <dd>Kozhikode</dd>
        </div>
        <div>
          <dt>Supporters</dt>
          <dd>Beacons</dd>
        </div>
      </dl>
      <h3>Football in Kerala</h3>
      <p>
        Founded by V K Mathews, Calicut entered the inaugural Super League
        Kerala as the city’s franchise. The club also became the first SLK
        franchise to secure a corporate entry to the Kerala Premier League.
      </p>
      <h3>Across the league</h3>
      <p>
        Calicut’s SLK opponents include{" "}
        {fixtures.leagueClubs.filter((n) => n !== "Calicut FC").join(", ")}.
      </p>
      <a href="#/fixtures">Explore the match centre →</a>
    </>
  );
}
function Identity() {
  return (
    <>
      <div className="crest-study">
        <img
          src={crest}
          alt="Calicut crest with a lighthouse above the club name and a football below"
        />
        <div>
          <h2>The lighthouse</h2>
          <p>
            The lighthouse rises above the Calicut name. A football and stars
            sit below it, framed by the same navy and teal seen on the team’s
            shirts.
          </p>
        </div>
      </div>
      <h3>Matchday colours</h3>
      <div className="colour-strip">
        {["Navy", "Teal", "White"].map((n) => (
          <span key={n}>{n}</span>
        ))}
      </div>
      <h3>The Beacons</h3>
      <p>
        Calicut’s supporters call themselves the Beacons. On matchdays, EMS
        Corporation Stadium is their home end.
      </p>
      <a href="#/fans">Visit the fan zone →</a>
    </>
  );
}
function Management() {
  return (
    <>
      <h2>Club leadership</h2>
      <dl className="chapter-register">
        <div>
          <dt>V K Mathews</dt>
          <dd>
            Founder-chairman and club owner. The Executive Chairman of IBS Group
            launched Calicut FC ahead of the inaugural SLK season.
          </dd>
        </div>
        <div>
          <dt>Korath V Mathew</dt>
          <dd>
            Named as CEO at the 2026 squad launch and listed as president in the
            AIFF club directory.
          </dd>
        </div>
        <div>
          <dt>Futurepoint Sports and Entertainments Pvt Ltd</dt>
          <dd>
            The organisation named in Calicut FC’s registration with the All
            India Football Federation.
          </dd>
        </div>
      </dl>
      <h3>League organisers</h3>
      <p>
        The Kerala Football Association and Unified Football Sports Development
        Pvt Ltd organised the inaugural Super League Kerala. Calicut FC
        participates as Kozhikode’s club.
      </p>
      <div className="chapter-links">
        <a href={aiff}>AIFF club directory ↗</a>
        <a href="https://businessnewsmatrix.com/business/calicut-fc-unveils-its-squad-ahead-of-the-upcoming-season">
          2026 squad launch ↗
        </a>
        <a href={league}>League website ↗</a>
      </div>
    </>
  );
}
function Partners() {
  return (
    <>
      <h2>On the Season 3 kit</h2>
      <p>
        The 2026–27 shirt brings together the club’s main sponsor, kit
        manufacturer and supporting kit sponsors.
      </p>
      <dl className="chapter-register">
        {kitPartners.map(([name, role]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{role}</dd>
          </div>
        ))}
      </dl>
      <a href="https://en.wikipedia.org/wiki/2026_Super_League_Kerala#Personnel_and_sponsorship">
        Season sponsorship record ↗
      </a>
    </>
  );
}
function Honours() {
  return (
    <>
      <h2>The honours archive</h2>
      {honours.map((h) => (
        <article className="honour-entry" key={h.year}>
          <b>{h.year}</b>
          <div>
            <small>SEASON {h.season}</small>
            <h3>{h.honour}</h3>
            <p>{h.summary}</p>
            <strong>
              Calicut FC {h.score.join("–")} {h.opponent}
            </strong>
          </div>
        </article>
      ))}
    </>
  );
}
function Stadium() {
  return (
    <>
      <h2>EMS Corporation Stadium</h2>
      <p className="chapter-lead">
        Kozhikode, Kerala. Calicut play their home SLK fixtures here, and it was
        on this pitch that the club won its inaugural championship in November
        2024.
      </p>
      <h3>Plan your matchday</h3>
      <p>
        Check the fixture listing for the opponent, confirmed kickoff and venue
        before setting out. The league publishes ticket information for
        individual matches.
      </p>
      <div className="chapter-links">
        <a href="https://www.google.com/maps/search/?api=1&query=EMS+Corporation+Stadium+Kozhikode">
          Open stadium map ↗
        </a>
        <a href="#/fixtures">Fixtures & results →</a>
        <a href={league}>SLK ticket information ↗</a>
      </div>
    </>
  );
}
function Careers() {
  return (
    <>
      <h2>Working with Calicut FC</h2>
      <p className="chapter-lead">
        This supporter site currently has no verified vacancies to list. For a
        role or internship, contact the club directly or check its official
        announcements.
      </p>
      <h3>Make an enquiry</h3>
      <p>
        Mention the area you’re interested in, your availability and one example
        of your work. For media or design roles, include a portfolio link.
      </p>
      <div className="chapter-links">
        <a href="mailto:calicutfootballclub2024@gmail.com?subject=Career%20enquiry">
          Email the club →
        </a>
        <a href={socials.Instagram}>Official Instagram ↗</a>
        <a href={aiff}>Club contact record ↗</a>
      </div>
    </>
  );
}
const chapters = {
  club: About,
  "club/identity": Identity,
  "club/management": Management,
  "club/partners": Partners,
  "club/honours": Honours,
  "club/stadium": Stadium,
  "club/careers": Careers,
};
export function ClubHub({ section }) {
  const Content = chapters[section.path];
  const image =
    {
      "club/partners": kit,
      "club/identity": kit,
      "club/careers": shield,
      "club/management": shield,
    }[section.path] || champions;
  return (
    <div className="club-hub">
      <header className="club-mast">
        <img src={image} alt="" />
        <div className="wrap">
          <div className="club-eyeline">
            CALICUT FC <span>/</span> THE CLUB
          </div>
          <h1>{section.label}</h1>
          <p>{section.description}</p>
        </div>
      </header>
      <div className="wrap club-body">
        <aside className="chapter-index" aria-label="Club sections">
          {sections.map((item) => (
            <a
              key={item.path}
              href={"#/" + item.path}
              aria-current={section.path === item.path ? "page" : undefined}
            >
              {item.label}
              <span aria-hidden="true">→</span>
            </a>
          ))}
        </aside>
        <article className="chapter-content">
          <Content />
        </article>
      </div>
    </div>
  );
}
