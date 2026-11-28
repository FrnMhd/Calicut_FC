import React, { useEffect, useRef } from "react";


import { Header, Footer } from "./components/Layout";
import { Home, NewsPage } from "./features/home/Editorial";
import { Squad, Fans } from "./features/supporters/Community";
import { MatchdayLineup } from "./features/squad/MatchdayLineup";
import { MatchCentre } from "./features/fixtures/Matches";
import { PlayerProfile, playerForRoute } from "./features/squad/Players";
import sections from "../data/club-sections.json";
import { ClubHub } from "./features/club/ClubHub";
import { StorePage } from "./features/store/StorePage";
import { TicketPage } from "./features/tickets/TicketPage";
import { MyTickets } from "./features/tickets/MyTickets";
import { SupporterAccount } from "./features/account/SupporterAccount";
import { FanRegistration } from "./features/supporters/FanRegistration";
export function App({ page = "home" }) {
  const main = useRef(null);
  const section = sections.find((item) => item.path === page);
  const player = playerForRoute(page);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || typeof IntersectionObserver !== "function") return;
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries)
        if (e.isIntersecting) {
          e.target.animate?.(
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
      <Header page={player || page === "squad/matchday" ? "squad" : page === "fans/register" ? "fans" : page} />
      <main id="main" tabIndex="-1" ref={main}>
        {page === "home" ? (
          <Home />
        ) : page === "account" ? (
          <SupporterAccount />
        ) : page === "account/tickets" ? (
          <MyTickets />
        ) : page === "tickets" ? (
          <TicketPage />
        ) : page === "store" ? (
          <StorePage />
        ) : page === "fans/register" ? (
          <div className="wrap block"><FanRegistration standalone /></div>
        ) : section ? (
          <ClubHub section={section} />
        ) : player ? (
          <PlayerProfile player={player} />
        ) : page === "squad/matchday" ? (
          <MatchdayLineup />
        ) : page === "squad" ? (
          <Squad />
        ) : page === "fans" ? (
          <Fans />
        ) : page === "news" ? (
          <NewsPage />
        ) : page === "fixtures" ? (
          <MatchCentre />
        ) : (
          <div className="wrap block">
            <h1>Page unavailable</h1>
            <a href="/">Return home ↗</a>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}

