import React from "react";
import { renderToString } from "react-dom/server";
import { App } from "./App";
export { metadata } from "./route-meta";
export function render(page) { return renderToString(<App page={page} />); }
