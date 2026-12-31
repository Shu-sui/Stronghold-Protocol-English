#!/usr/bin/env node
// Gracefully stop only the authenticated server belonging to this installation. Never kill port owners.
//
//   node scripts/free-port.mjs [--port 3000]
//
// Used by scripts/stop-server.bat; a port owner is never stopped without this install's authenticated token.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createInterface } from 'node:readline/promises';
import { probePort } from '../tools/doctor.mjs';
import { stopInstance } from '../server/instance.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export async function freePort(port, { root = ROOT, confirmActive = false, stop = stopInstance, probe = probePort, log = console.log } = {}) {
  if ((await probe(port)).state === 'free') return true;
  const result = await stop(root, port, { confirmActive });
  if (!result.ok) { log(result.error); return false; }
  for (const until = Date.now() + 10000; Date.now() < until;) {
    if ((await probe(port)).state === 'free') { log(`Port ${port} is free now.`); return true; }
    await new Promise((r) => setTimeout(r, 200));
  }
  log('The service has not stopped. Check the console; no process was force-closed.');
  return false;
}

function isMain() {
  try { return !!process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url)); } catch { return false; }
}

if (isMain()) {
  const i = process.argv.indexOf('--port');
  const port = Number(i >= 0 ? process.argv[i + 1] : process.env.PORT) || 3000;
  if ((await probePort(port)).state === 'free') { console.log(`Port ${port} is already free.`); process.exit(0); }
  let confirmed = process.argv.includes('--confirm-active');
  if (!confirmed && process.stdin.isTTY) {
    const readline = createInterface({ input: process.stdin, output: process.stdout });
    try { confirmed = /^(y|yes|是)$/i.test((await readline.question('Stop the installed service and end active matches? [y/N] ')).trim()); }
    finally { readline.close(); }
    if (!confirmed) process.exit(0);
  }
  process.exitCode = await freePort(port, { confirmActive: confirmed }) ? 0 : 1;
}
