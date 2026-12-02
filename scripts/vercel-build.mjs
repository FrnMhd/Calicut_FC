import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { resolve } from 'node:path';

const root = process.cwd();
const run = (cmd, cwd = root) => {
  console.log(`\n> ${cmd} (${cwd})`);
  execSync(cmd, { cwd, stdio: 'inherit', env: process.env });
};

// 1. Build public website (tests + client + SSR prerender -> dist/)
run('npm run build', root);

// 2. Build Admin CMS in cms-admin mode and copy into dist/admin/
const cmsDir = resolve(root, 'apps/cms');
run('npm ci --include=dev', cmsDir);
run('npm run build -- --mode cms-admin', cmsDir);

const adminOut = resolve(root, 'dist/admin');
rmSync(adminOut, { recursive: true, force: true });
mkdirSync(adminOut, { recursive: true });
cpSync(resolve(cmsDir, 'dist'), adminOut, { recursive: true });

// 3. Build NestJS API + Prisma client (used by api/index.js serverless function)
const apiDir = resolve(root, 'apps/api');
run('npm ci --include=dev --ignore-scripts', apiDir);
if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = 'postgresql://placeholder:placeholder@127.0.0.1:5432/cfc';
}
run('npm run build', apiDir);

if (!existsSync(resolve(apiDir, 'dist/bootstrap.js'))) {
  throw new Error('apps/api/dist/bootstrap.js missing after build');
}
console.log('\nUnified Vercel build complete: dist/ (public), dist/admin/ (CMS), apps/api/dist/ (API)');
