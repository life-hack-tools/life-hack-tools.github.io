#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [sourceArg, outputArg] = process.argv.slice(2);
if (!sourceArg || !outputArg) {
  console.error('Usage: node scripts/render-aske-web-config.mjs <ignored-source.json> <output.js>');
  process.exit(2);
}

const source = path.resolve(root, sourceArg);
const output = path.resolve(root, outputArg);
const keys = ['apiKey', 'authDomain', 'projectId', 'appId', 'appCheckSiteKey', 'endpoint'];
let cfg;
try {
  cfg = JSON.parse(fs.readFileSync(source, 'utf8'));
} catch {
  throw new Error('Config source is not valid JSON; input values are not included.');
}
if (Object.keys(cfg).some((key) => !keys.includes(key)) || keys.some((key) => typeof cfg[key] !== 'string' || !cfg[key].trim())) {
  throw new Error('Config must contain only the six required non-empty browser-public fields.');
}
let endpoint;
try {
  endpoint = new URL(cfg.endpoint);
} catch {
  throw new Error('Endpoint is not a valid URL; input values are not included.');
}
if (endpoint.protocol !== 'https:' || endpoint.hostname !== 'asia-northeast1-aske-lht.cloudfunctions.net' || endpoint.pathname !== '/submitDeletionCode' || endpoint.search || endpoint.hash || endpoint.username || endpoint.password) {
  throw new Error('Endpoint must be the deployed HTTPS submitDeletionCode function in asia-northeast1.');
}
if (cfg.projectId !== 'aske-lht' || cfg.authDomain !== 'aske-lht.firebaseapp.com') {
  throw new Error('Firebase project/auth domain do not match the approved Aske Web App.');
}
if (source === output) throw new Error('Source and output must be different files.');
fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, `window.ASKE_DELETE_CONFIG = ${JSON.stringify(cfg)};\n`, { mode: 0o600 });
fs.chmodSync(output, 0o600);
console.log('Validated six browser-public fields and deployed endpoint contract; wrote config artifact.');
