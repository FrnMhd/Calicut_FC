import React, { useState, useEffect } from "react";
import fixtures from "../../data/fixtures.json";
import "./scoreboard.css";
export const results = [...fixtures.results].sort((a, b) =>
  b.date.localeCompare(a.date),
);
export function dateLabel(date) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(new Date(date));
}
export function NextFixture() {
  const [now, setNow] = useState(() => Number(import.meta.env.VITE_BUILD_TIME || 0));
  useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(timer);
  }, []);
  const game = fixtures.upcoming
    .filter((f) => !f.kickoff || Date.parse(f.kickoff) > now)
    .sort(
      (a, b) =>
        (Date.parse(a.kickoff) || Infinity) -
        (Date.parse(b.kickoff) || Infinity),
    )[0];
  if (!game) return <p>Awaiting the next fixture announcement.</p>;
  const minutes = Math.ceil((Date.parse(game.kickoff) - now) / 60000);
  return (
    <div>
      <h3>Calicut FC vs {game.opponent}</h3>
      <p>
        {game.stage} · {game.venue || "Venue awaiting confirmation"}
      </p>
      {game.kickoff ? (
        <>
          <p>
            {new Intl.DateTimeFormat("en-IN", {
              dateStyle: "long",
              timeStyle: "short",
              timeZone: "Asia/Kolkata",
            }).format(new Date(game.kickoff))}{" "}
            IST
          </p>
          <strong>
            {Math.floor(minutes / 1440)}d {Math.floor((minutes % 1440) / 60)}h{" "}
            {minutes % 60}m to kickoff
          </strong>
        </>
      ) : (
        <p>Kickoff to be confirmed</p>
      )}
    </div>
  );
}
function TeamMark({ name, side }) {
  const file = {"Calicut FC":"crest.webp","Forca Kochi FC":"kochi.webp"}[name];
  return <div className="board-team">{file && <img src={import.meta.env.BASE_URL + file} alt="" width="62" height="68"/>}
    <div><small>{side}</small><strong>{name}</strong></div></div>;
}

export function MatchCentre({ compact = false }) {
  const m = results[0];
  if (compact)
    return (
      <section className="last-board" aria-labelledby="last-score-heading">
        <header><h2 id="last-score-heading">Latest result</h2><span>Super League Kerala</span></header>
        <div className="board-pitch">
          <TeamMark name={m.home} side="Home"/>
          <div className="board-tally"><small>Full time</small><b>{m.score[0]}<i>–</i>{m.score[1]}</b></div>
          <TeamMark name={m.away} side="Away"/>
        </div>
        <div className="board-base"><div><time dateTime={m.date}>{dateLabel(m.date)}</time><span>{m.venue}</span></div><a href="/fixtures">Match centre <span aria-hidden="true">→</span></a></div>
      </section>
    );
  return (
    <>
      <section className="upcoming">
        <span className="kicker">NEXT FIXTURE</span>
        <NextFixture />
      </section>
      <div className="sectionhead">
        <h2>Results</h2>
        <a href="https://www.superleaguekerala.com/standings">
          SLK standings ↗
        </a>
      </div>
      {results.map((m) => (
        <article className="result" key={m.date}>
          <div>
            <b>{dateLabel(m.date)}</b>
            <small>{m.venue}</small>
          </div>
          <div className="scoreteams">
            <span>{m.home}</span>
            <b>{m.score.join(" : ")}</b>
            <span>{m.away}</span>
          </div>
        </article>
      ))}
    </>
  );
}
