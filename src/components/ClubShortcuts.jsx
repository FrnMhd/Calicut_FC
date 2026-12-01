import React from "react";
import { Shield, UserRound, Vote, MapPin } from "lucide-react";
import "./club-shortcuts.css";

const links = [
  { label: "Admin portal", href: "https://calicut-fc-cms-git-engineering-phase-4-cms-rashidxxmhd.vercel.app", Icon: Shield },
  { label: "Fan portal", href: "/account", Icon: UserRound },
  { label: "Player voting", href: "#potm-title", Icon: Vote },
  { label: "Matchday guide", href: "#matchday-guide", Icon: MapPin },
];

export function ClubShortcuts() {
  return (
    <>
      <button className="club-shortcut-trigger" type="button" popoverTarget="club-shortcuts" aria-label="Open club shortcuts">
        <img src="/crest.webp" alt="" width="36" height="42" />
      </button>
      <div role="navigation" id="club-shortcuts" popover="auto" aria-label="Club shortcuts">
        {links.map(({ label, href, Icon }) => (
          <a key={href} href={href} onClick={event => event.currentTarget.closest("[popover]").hidePopover()}>
            <Icon size={20} aria-hidden="true" />{label}
          </a>
        ))}
      </div>
    </>
  );
}
