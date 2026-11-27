import React, { useState, useEffect } from "react";
import fixtures from "../../data/fixtures.json";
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
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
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
export function MatchCentre({ compact = false }) {
  const m = results[0];
  if (compact)
    return (
      <section className="matchbar">
        <div className="wrap scoreline">
          <div className="matchtag">
            <i /> LATEST RESULT <small>{dateLabel(m.date)}</small>
          </div>
          <div className="scoreteams">
            <span>{m.home}</span>
            <b>{m.score.join(" : ")}</b>
            <span>{m.away}</span>
          </div>
          <a href="#/fixtures">MATCH CENTRE ↗</a>
        </div>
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
