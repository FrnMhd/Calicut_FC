import React, { useEffect, useRef, useState } from "react";
import squad from "../../data/squad.json";
import { Socials, socials } from "./Layout";
const positions = {
  All: "All positions",
  GK: "Goalkeepers",
  DEF: "Defenders",
  MID: "Midfielders",
  FWD: "Forwards",
};
const nations = { IND: "🇮🇳 India", ARG: "🇦🇷 Argentina", BRA: "🇧🇷 Brazil" };
export function Squad() {
  const [filter, setFilter] = useState("All");
  const players = squad.filter(
    (p) => filter === "All" || p.position === filter,
  );
  return (
    <>
      <div className="filters" aria-label="Filter by position">
        {Object.entries(positions).map(([key, name]) => (
          <button
            key={key}
            aria-pressed={filter === key}
            onClick={() => setFilter(key)}
          >
            {name}
          </button>
        ))}
      </div>
      <p role="status">
        {players.length} players · Season 2026–27 roster archive
      </p>
      <div className="playergrid">
        {players.map((p) => (
          <article key={p.number} className="player">
            <div className="kit">
              {/* TODO: Set photo in data/squad.json to an approved portrait URL. */}
              {p.photo ? (
                <img src={p.photo} alt={p.name} />
              ) : (
                <span aria-label={"Shirt number " + p.number}>{p.number}</span>
              )}
            </div>
            <div>
              <span className="kicker">
                {p.position} / {nations[p.country]}
              </span>
              <h3>{p.name}</h3>
              {p.photo && <small>Shirt {p.number}</small>}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
function XFeed() {
  const container = useRef(null);
  useEffect(() => {
    let active = true;
    const render = () => {
      if (active && window.twttr?.widgets)
        window.twttr.widgets.createTimeline(
          { sourceType: "profile", screenName: "calicutfc" },
          container.current,
          { height: 410, theme: "dark" },
        );
    };
    let script = document.querySelector("#x-widgets");
    if (!script) {
      script = document.createElement("script");
      script.id = "x-widgets";
      script.src = "https://platform.twitter.com/widgets.js";
      document.head.append(script);
    }
    script.addEventListener("load", render);
    render();
    return () => {
      active = false;
      script.removeEventListener("load", render);
    };
  }, []);
  return <div ref={container} />;
}
export function Fans() {
  const [feed, setFeed] = useState(null);
  return (
    <>
      <section className="fanbanner">
        <span className="kicker">THE SUPPORTERS’ END</span>
        <h2>
          The Beacons<span>.</span>
        </h2>
        <p>
          From the terraces at EMS to supporters following from afar, the
          Beacons bring Kozhikode together on matchday.
        </p>
      </section>
      <h2>From the stands</h2>
      <p>
        Choose a network to load its feed, or visit the club profile directly.
      </p>
      <div className="filters">
        {Object.keys(socials).map((n) => (
          <button
            aria-pressed={feed === n}
            onClick={() => setFeed(feed === n ? null : n)}
            key={n}
          >
            {n}
          </button>
        ))}
      </div>
      {feed && (
        <section className="feed">
          <a href={socials[feed]}>Open the club on {feed} ↗</a>
          {feed === "X" ? (
            <XFeed />
          ) : (
            <iframe
              title={feed + " club feed"}
              loading="lazy"
              src={
                feed === "Instagram"
                  ? "https://www.instagram.com/calicut_fc_official/embed/"
                  : "https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fcalicutfootballclub&tabs=timeline&height=410&width=340"
              }
            />
          )}
        </section>
      )}
      <Socials />
      <div className="nextgrid">
        <div>
          <h3>Membership</h3>
          <p>Membership details coming soon.</p>
        </div>
        <div>
          <h3>Merchandise</h3>
          <p>Shop announcements will appear on the club’s official channels.</p>
        </div>
      </div>
    </>
  );
}
