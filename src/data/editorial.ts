// JSON is validated by the existing build-time editorial validator.
// Preserve source identity, ordering and nullable values; no runtime transformation.
import type { EditorialData } from "./contracts";
import squadSource from "../../data/squad.json";
import fixturesSource from "../../data/fixtures.json";
import newsSource from "../../data/news.json";
import honoursSource from "../../data/honours.json";
import sectionsSource from "../../data/club-sections.json";
import productsSource from "../../data/store-products.json";
import videosSource from "../../data/instant-videos.json";
import globeDotsSource from "../../data/globe-land-dots.json";
export const squad = squadSource as EditorialData["squad"];
export const fixtures = fixturesSource as EditorialData["fixtures"];
export const news = newsSource as EditorialData["news"];
export const honours = honoursSource as EditorialData["honours"];
export const sections = sectionsSource as EditorialData["sections"];
export const products = productsSource as EditorialData["products"];
export const videos = videosSource as EditorialData["videos"];
export const globeDots = globeDotsSource as EditorialData["globeDots"];
