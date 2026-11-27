# Calicut Football Club

Independent supporter website built with React, Tailwind CSS and Vite. Six hash-linked pages work on a static host, including a GitHub Pages project subdirectory. Requires Node.js 22.12+ or 24.

## Run

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Publish the contents of `dist/` to a static host. No API keys or server required.

## Updating content

- `data/fixtures.json` holds the 2026–27 league results and next ties. Scores are in home–away order. League-phase counters are derived from those results. Add confirmed kickoff times as ISO timestamps with an explicit UTC offset, e.g. +05:30. Leave venue or kickoff null while pending. Remove postponed or completed entries from upcoming. Results and scores are editorial updates.
- `data/squad.json` is a season roster snapshot. Edit the number, name, position, country and optional portrait URL. GK, DEF, MID and FWD are the supported positions.
- `data/news.json` contains dated stories and their original reports. `data/honours.json` holds the historical honours timeline.
- TODO: Replace the concept beacon in `public/crest.svg`, palette in `src/style.css`, portrait placeholders and footer partner marks with approved assets. Media credits are displayed in the footer. Confirm publication rights for the editorial images or replace with owned match photography before a public club launch.
- Social embeds load when a visitor selects a network. Direct profile links remain available if the provider restricts embedding.

## Editorial sources

- [Super League Kerala](https://www.superleaguekerala.com/) and [official fixtures](https://superleaguekerala.com/Fixtures%26Results/)
- [Season fixture archive](https://www.proplayerpage.com/competitions/season/2026-27/super-league-kerala-s3/schedule)
- [Season roster](https://en.wikipedia.org/wiki/Calicut_FC) and [AIFF contact directory](https://www.the-aiff.com/club/calicut-fc-16381)
- [Semi-final pairing](https://footballkerala.com/2026/11/27/slk-result-thrissur-magic-0-3-thiruvananthapuram-kombans-semi-final/)
- Match and shield photographs from the Football Kerala articles linked in `data/news.json` (Super League Kerala photography); 2024 winners image from the [league archive](https://superleaguekerala.blr1.cdn.digitaloceanspaces.com/assets/season-3/images/season-1-winners.webp).
