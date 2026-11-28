import React, { useEffect, useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/barlow/latin-400.css";
import "@fontsource/barlow/latin-600.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/barlow-condensed/latin-800.css";
import "./style.css";
import { Header, Footer, pages } from "./components/Layout";
import { Home, NewsGrid } from "./components/Editorial";
import { Squad, Fans } from "./components/Community";
import { MatchCentre } from "./components/Matches";
import { PlayerProfile, playerForRoute } from "./components/Players";
import sections from "../data/club-sections.json";
import { ClubHub } from "./components/ClubHub";
const routes = {
  news: NewsGrid,
  squad: Squad,
  fixtures: MatchCentre,
  fans: Fans,
};
const titles = {
  club: "The club",
  squad: "First team",
  news: "Club dispatch",
  fixtures: "Match centre",
  fans: "Fan zone",
};
function current() {
  return location.hash.replace(/^#\/?/, "") || "home";
}
function App() {
  const [page, setPage] = useState(current),
    main = useRef(null),
    previous = useRef(page);
  const section = sections.find((item) => item.path === page);
  const player = playerForRoute(page);
  useEffect(() => {
    const change = () => setPage(current());
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    document.title =
      (player?.name || section?.label || pages[page] || "Page unavailable") +
      " · Calicut Football Club";
    if (previous.current !== page) {
      main.current.focus({ preventScroll: true });
      window.scrollTo(0, 0);
      previous.current = page;
    }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries)
        if (e.isIntersecting) {
          e.target.animate(
            [
              { transform: "translateY(12px)", opacity: 0.85 },
              { transform: "none", opacity: 1 },
            ],
            { duration: 360 },
          );
          observer.unobserve(e.target);
        }
    });
    document
      .querySelectorAll(".story,.archivegrid,.timeline")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [page, player, section]);
  const Page = Object.hasOwn(routes, page) ? routes[page] : null;
  return (
    <>
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          main.current.focus();
        }}
      >
        Skip to content
      </a>
      <Header page={player ? "squad" : page} />
      <main id="main" tabIndex="-1" ref={main}>
        {page === "home" ? (
          <Home />
        ) : section ? (
          <ClubHub section={section} />
        ) : player ? (
          <PlayerProfile player={player} />
        ) : page === "squad" ? (
          <Squad />
        ) : Page ? (
          <>
            <div className="pagehead">
              <div className="wrap">
                <span className="eyebrow">
                  CALICUT FC / {pages[page].toUpperCase()}
                </span>
                <h1>
                  {titles[page]}
                  <em>.</em>
                </h1>
              </div>
            </div>
            <section className="wrap block">
              <Page />
            </section>
          </>
        ) : (
          <div className="wrap block">
            <h1>Page unavailable</h1>
            <a href="#/home">Return home ↗</a>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
