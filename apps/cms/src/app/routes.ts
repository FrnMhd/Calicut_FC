import type {Module} from '../model';
export const routes={
  "Overview": "/",
  "Squad & staff": "/squad",
  "Player statistics": "/players",
  "News & editorial": "/news",
  "Fixtures & results": "/fixtures",
  "Match centre": "/match-centre",
  "Tickets": "/tickets",
  "Voting & polls": "/voting",
  "Moments & TV": "/moments",
  "Sponsors": "/sponsors",
  "Club store": "/store",
  "Honours": "/honours",
  "Club information": "/club",
  "Media library": "/media",
  "Homepage": "/homepage",
  "Supporters": "/supporters",
  "SEO": "/seo",
  "Administrators": "/administrators",
  "Audit logs": "/audit",
  "Settings": "/settings"
} as const satisfies Record<Module,string>;
export function routeFor(module:Module){return routes[module]}
export function matchRoute(path:string):Module|null{return (Object.keys(routes) as Module[]).find(m=>routes[m]===path.replace(/\/+$/,'')||routes[m]==='/'&&path==='/')??null}
