import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { createApp } = require('../apps/api/dist/bootstrap.js');

let handlerPromise;

async function getHandler() {
  if (!handlerPromise) {
    handlerPromise = createApp().then(async (app) => {
      await app.init();
      return app.getHttpAdapter().getInstance();
    });
  }
  return handlerPromise;
}

export default async function handler(req, res) {
  const expressApp = await getHandler();
  return expressApp(req, res);
}
