#!/usr/bin/env node
// scripts/launch.mjs — cross-platform "prepare + start + open the browser", used by scripts/start-windows.bat,
// scripts/start-windows.ps1 and scripts/start.sh (docs/DEPLOY.md).
//
//   node scripts/launch.mjs [--port 3000] [--host ::] [--no-open] [--no-setup] [--versions all|id,id] [--version-default id] [--scripts sandbox] [--test-mode 1] [--room-code ARK1] [setup options…]
//
//   1. If our server already answers on the port, just open the browser (double-clicking twice is harmless).
//   2. An update package extracted over the folder (UPDATE.json) is finished (server/update.js; the server does it too,
//      for the routes that skip this script); one that does not fit this install stops here with the message.
//   3. node tools/setup.mjs --quiet (dependencies, vendor libs, art download / resume, optional local extraction);
//      setup options such as --no-assets, --no-local, --local, --game <dir>, -y are passed through.
//   4. node server/index.js (PORT / HOST from the options or the environment; SP_COMBAT / SP_VERIFY / TRUST_PROXY /
//      DEBUG are inherited; --scripts off | sandbox | trusted | trusted-force sets SP_PLUGIN_SCRIPTS for it, the plugin
//      script mode of docs/PLUGINS.md §13 — scripts/start-windows-sandbox.bat is `--scripts sandbox` on a double click).
//      --test-mode off | 1 | force sets SP_TEST_MODE for it (docs/DEPLOY.md 测试控制台): off removes an inherited value,
//      a bare --test-mode means 1. 1 enables test rooms on a local or LAN listener, including a wildcard
//      bind when every interface address is private. A public address or a wildcard bind on a machine
//      with a public address is refused with a Chinese hint unless the value is force. An unrecognised
//      SP_TEST_MODE word stays off and warns.
//      --room-code ABCD (4 letters or digits) fixes the alliance key of THIS server instance: every room it creates
//      uses it. It is passed to server/index.js as an argument, not read from the environment and not persisted, so
//      starting again without it is random again. A fixed key is easier to guess than a random one: keep it to a
//      private / LAN server.
//      Set SP_TLS_CERT and SP_TLS_KEY to PEM file paths for native HTTPS/WSS.
//      then — once /healthz answers — prints the addresses to share and opens the local URL (not with
//      --no-open, SP_NO_BROWSER=1, or on a Linux box without a display).
// Ctrl+C stops the server (it gets the signal from the terminal itself); the exit code is the server's.

import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import { runningInstance } from '../server/instance.js';
// 打开浏览器只有一份实现（走 shell 关联 = 默认浏览器，且不会把浏览器拉成提权）
import { openBrowser as openInBrowser } from './open-browser.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const IS_WIN = process.platform === 'win32';

if (Number(process.versions.node.split('.')[0]) < 22) {
  console.error(`Node.js ${process.versions.node} is too old; version 22 or later is required (22 / 24 LTS): https://nodejs.org/en/download`);
  process.exit(1);
}

const { applyPendingUpdate, UPDATE_FILE, launchImportError } = await import('../server/update.js');
const [{ c, mark }, { classifyAddresses, hostUrl, KIND_LABEL }, { acquireLease, superviseServer, openTunnel, localGameUrl, probeGamePort }, { ROOM_CODE_LEN }] =
  await Promise.all([import('../tools/setup.mjs'), import('../tools/doctor.mjs'), import('./host-runtime.mjs'), import('../shared/constants.js')])
    .catch(error => launchImportError(ROOT, error));
const { parseTestModeEnv, testModeGate, unrecognizedTestMode } = await import('../server/testMode.js');

/** The values --scripts takes: off, or a mode server/plugins/policy.js reads from SP_PLUGIN_SCRIPTS. */
export const SCRIPT_MODES = Object.freeze(['off', 'sandbox', 'trusted', 'trusted-force']);
/** The values --test-mode takes. `1` is the local/LAN switch; `force` is the public-listener override. */
export const TEST_MODE_FLAGS = Object.freeze(['off', '1', 'force']);
/** `--room-code` takes exactly four letters or digits (the join field's shape). */
const ROOM_CODE_RE = new RegExp(`^[A-Z0-9]{${ROOM_CODE_LEN}}$`);

export function parseArgs(argv) {
  const o = { port: Number(process.env.PORT) || 3000, host: process.env.HOST || '::', tunnel: false, open: !/^(1|true|yes)$/i.test(process.env.SP_NO_BROWSER || ''), setup: true, setupArgs: [], help: false, scripts: undefined, testMode: undefined };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const [k, v] = a.split('=');
    const val = () => (v !== undefined ? v : argv[++i]);
    if (k === '--port') o.port = Number(val()) || o.port;
    else if (k === '--host') o.host = val() || o.host;
    else if (k === '--versions' || k === '--version-default') {
      const value = val();
      if (!value || value.startsWith('-')) throw new Error(`${k} requires a version id${k === '--versions' ? ' list or all' : ''}`);
      if (k === '--versions') o.versions = value;
      else o.versionDefault = value;
    } else if (a === '--no-open') o.open = false;
    else if (a === '--tunnel') o.tunnel = true;
    else if (a === '--no-tunnel') o.tunnel = false;
    else if (a === '--no-setup') o.setup = false;
    else if (k === '--scripts') o.scripts = val() ?? '';
    else if (k === '--test-mode') o.testMode = v !== undefined ? v : argv[i + 1] && !argv[i + 1].startsWith('-') ? argv[++i] : '1';
    else if (k === '--room-code') o.roomCode = v !== undefined ? v : argv[i + 1] && !argv[i + 1].startsWith('-') ? argv[++i] : '';
    else if (a === '-h' || a === '--help') o.help = true;
    else if (a === '--game') o.setupArgs.push(a, argv[++i] ?? '');
    else o.setupArgs.push(a);
  }
  return o;
}

/** The server's environment: PORT / HOST, SP_VERSIONS / SP_VERSION_DEFAULT from explicit flags, SP_PLUGIN_SCRIPTS from --scripts, SP_TEST_MODE from --test-mode (off removes an inherited one). */
export function serverEnv(o, base = process.env) {
  const env = { ...base, PORT: String(o.port), HOST: o.host };
  delete env.SP_ROOM_CODE;
  if (o.versions !== undefined) env.SP_VERSIONS = o.versions;
  if (o.versionDefault !== undefined) env.SP_VERSION_DEFAULT = o.versionDefault;
  if (o.scripts === 'off') delete env.SP_PLUGIN_SCRIPTS;
  else if (o.scripts) env.SP_PLUGIN_SCRIPTS = o.scripts;
  if (o.testMode === 'off') delete env.SP_TEST_MODE;
  else if (o.testMode) env.SP_TEST_MODE = o.testMode;
  return env;
}

function openBrowser(url) {
  return openInBrowser(url) !== null;
}

/**
 * Chinese startup hint for a refused `1` or an unrecognised SP_TEST_MODE. `interfaces` is a test snapshot.
 * @param {{ host?: string }} o @param {NodeJS.ProcessEnv} env @param {{ warn?: (s: string) => void }} [log]
 * @param {object} [interfaces]
 */
export function warnTestMode(o, env, log = console, interfaces) {
  const raw = env && env.SP_TEST_MODE;
  const unknown = unrecognizedTestMode(raw);
  if (unknown) { log.warn?.(unknown); return; }
  const mode = parseTestModeEnv(raw);
  if (mode === 'off') return;
  const gate = testModeGate(mode, o && o.host, interfaces);
  if (gate.warn && mode === 'local') log.warn?.(gate.warn);
}

function printShare(port, host) {
  const addrs = classifyAddresses().filter((a) => (host === '::' || host === '0.0.0.0' && !a.address.includes(':') || a.address === host)
    && (a.kind === 'lan' || a.kind === 'vpn' || a.kind === 'public'));
  const line = c.dim('─'.repeat(56));
  console.log(`\n${line}`);
  console.log(`${mark.ok} ${c.bold('Server started')}   Open on this computer: ${c.cyan(localGameUrl(port, host))}`);
  if (addrs.length) {
    console.log('  Send to friends (they must be able to reach this computer over the network):');
    for (const a of addrs.slice(0, 4)) console.log(`    ${c.cyan(hostUrl(a.address, port))}  ${c.dim(KIND_LABEL[a.kind])}`);
  } else if (host === '::' || host === '0.0.0.0') {
    console.log(c.warn('  No address to share was found, so friends cannot connect yet (check your cable or Wi-Fi).'));
  }
  console.log(c.dim('  After creating a room, send friends the 4-character Alliance Key or the copied link (…/?room=KEY).'));
  console.log(c.dim('  Friends cannot open it? Run node tools/doctor.mjs to check the firewall. Press Ctrl+C to stop the server.'));
  console.log(`${line}\n`);
}

export async function prepareLaunch(o, { root = ROOT, probe = probeGamePort, running = runningInstance,
  update = applyPendingUpdate, beforeSetup = () => {},
  setup = () => spawnSync(process.execPath, [path.join(root, 'tools', 'setup.mjs'), '--quiet', ...o.setupArgs], { cwd: root, stdio: 'inherit', windowsHide: true }).status } = {}) {
  const before = await probe(o.port, o.host);
  if (before.state === 'invalid') return { state: 'failed', code: 1, error: `TLS: ${before.code}` };
  if (before.state !== 'free') {
    const instance = before.state === 'ours' ? await running(root, o.port) : null;
    return instance ? { state: 'existing', instance } : { state: 'blocked', code: before.code || before.state };
  }
  if (fs.existsSync(path.join(root, 'logs', 'release-update.lock'))) return { state: 'failed', code: 1, error: 'An update is being installed or needs recovery. Check logs/release-update-status.json first.' };
  try {
    const status = JSON.parse(fs.readFileSync(path.join(root, 'logs', 'release-update-status.json'), 'utf8'));
    if (status.state === 'recovery-required') return { state: 'failed', code: 1, error: 'The update needs offline recovery. Close the launch window and any external watchdog, then follow the recovery steps.' };
  } catch { /* no outstanding recovery */ }
  if (update(root).state === 'failed') return { state: 'failed', code: 1 };
  beforeSetup();
  const code = o.setup ? await setup() : 0;
  return code === 0 ? { state: 'ready' } : { state: 'failed', code: code || 1 };
}

export async function launch(argv = process.argv.slice(2)) {
  const o = parseArgs(argv);
  if (o.help) {
    const src = fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n');
    const end = src.findIndex((l, i) => i > 0 && !l.startsWith('//'));
    console.log(src.slice(1, end).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
    return 0;
  }
  if (o.scripts !== undefined && !SCRIPT_MODES.includes(o.scripts)) {
    console.error(`${mark.err} --scripts takes ${SCRIPT_MODES.join(' / ')} (plugin script mode, docs/PLUGINS.md §13)`);
    return 2;
  }
  if (o.testMode !== undefined && !TEST_MODE_FLAGS.includes(o.testMode)) {
    console.error(`${mark.err} --test-mode takes ${TEST_MODE_FLAGS.join(' / ')} (test rooms, docs/DEPLOY.md)`);
    return 2;
  }
  if (o.roomCode !== undefined && !ROOM_CODE_RE.test(String(o.roomCode).trim().toUpperCase())) {
    console.error(`${mark.err} --room-code takes ${ROOM_CODE_LEN} letters or digits (e.g. ARK1); omit it for a random Alliance Key`);
    return 2;
  }
  const localUrl = localGameUrl(o.port, o.host);

  const lease = acquireLease(ROOT, `launch-${o.port}`);
  if (!lease.owned) { console.log('This install is already starting. See the original launch window.'); return 0; }
  if (process.env.SP_DESKTOP_PROGRESS === '1') console.log('[launch-stage] prepare');
  let before;
  try {
    before = await prepareLaunch(o, { beforeSetup: () => {
      if (process.env.SP_DESKTOP_PROGRESS === '1') console.log('[launch-stage] setup');
    } });
  }
  catch (e) { lease.release(); throw e; }
  if (before.state === 'existing') {
    lease.release();
    console.log(`${mark.ok} The server is already running (port ${o.port}); opening the browser.`);
    if (o.scripts !== undefined) console.log(c.warn(`  --scripts ${o.scripts} does not change a server that is already running: stop it first (close its window), then start again.`));
    if (o.testMode !== undefined) console.log(c.warn(`  --test-mode ${o.testMode} does not change a server that is already running: stop it first (close its window), then start again.`));
    if (o.roomCode !== undefined) console.log(c.warn(`  --room-code does not change a server that is already running: stop it first (close its window), then start again.`));
    if (o.versions !== undefined || o.versionDefault !== undefined) console.log(c.warn('  Version options do not change a server that is already running; stop it normally and start again to apply them.'));
    if (fs.existsSync(path.join(ROOT, UPDATE_FILE))) {
      console.log(c.warn(`  An extracted update has not been applied: the old version is still running. Stop it (close its window; for the startup service use install-service-windows.ps1 -Restart), then start again.`));
    }
    printShare(o.port, o.host);
    if (o.open) openBrowser(localUrl);
    if (!o.tunnel) return 0;
    const tunnel = openTunnel({ root: ROOT, port: o.port, host: o.host, onUrl: (url) => console.log(`Public address: ${url}`) });
    if (tunnel.existing) return 0;
    const stop = () => tunnel.stop();
    let missingSince = 0, checking = false;
    const monitor = setInterval(async () => {
      if (checking) return;
      checking = true;
      try {
        if (await runningInstance(ROOT, o.port)) missingSince = 0;
        else {
          missingSince ||= Date.now();
          // Keep the tunnel through normal restarts and the installer's two-minute lock window.
          const grace = fs.existsSync(path.join(ROOT, 'logs', 'release-update.lock')) ? 150000 : 60000;
          if (Date.now() - missingSince > grace) { console.log('The local service is still offline; closing the public tunnel this window created.'); tunnel.stop(); }
        }
      } finally { checking = false; }
    }, 1000);
    process.once('SIGINT', stop); process.once('SIGTERM', stop);
    try { return await tunnel.closed; }
    finally { clearInterval(monitor); process.removeListener('SIGINT', stop); process.removeListener('SIGTERM', stop); tunnel.stop(); }
  }
  if (before.state === 'blocked') {
    lease.release();
    console.error(`${mark.err} Port ${o.port} is used by another program or not permitted (${before.code || before.state}).`);
    console.error(`  Use another port: ${IS_WIN ? 'scripts\\start-windows.bat --port 3001' : 'scripts/start.sh --port 3001'}`);
    return 1;
  }

  if (before.state === 'failed') { lease.release(); console.error(`${mark.err} ${before.error || 'A preparation step failed (see above).'}`); return before.code; }

  const env = serverEnv(o);
  warnTestMode(o, env);
  if (process.env.SP_DESKTOP_PROGRESS === '1') console.log('[launch-stage] server');
  const runtime = superviseServer({ root: ROOT, port: o.port, env, serverArgs: o.roomCode ? ['--room-code', String(o.roomCode).trim().toUpperCase()] : [],
    onHealthy: ({ first }) => { if (!first) console.log('The server is back; the public tunnel stayed connected.'); } });
  let tunnel;
  const stop = () => { runtime.stop(); tunnel?.stop(); };
  process.once('SIGINT', stop); process.once('SIGTERM', stop);
  try {
    await runtime.ready; lease.release(); printShare(o.port, o.host);
    if (o.open && !openBrowser(localUrl)) console.log(c.dim(`(Could not open the browser automatically; please open ${localUrl})`));
    if (o.tunnel) tunnel = openTunnel({ root: ROOT, port: o.port, host: o.host, onUrl: (url) => console.log(`Public address: ${url}\nWhen the temporary address changes, move your personal data with a backup.`) });
    return await runtime.done;
  } finally { lease.release(); stop(); process.removeListener('SIGINT', stop); process.removeListener('SIGTERM', stop); }
}

// Same convention as tools/setup.mjs: the helpers above are importable, but only running this file starts anything.
// Without the guard, importing launch.mjs would fall through to main() in the background and bind a port.
function isMain() {
  try { return !!process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url)); } catch { return false; }
}

if (isMain()) {
  (await import('../tools/cli-en.mjs')).useEnglishOutput();
  launch().then((code) => { process.exitCode = code; }, (e) => { console.error(e?.stack || e); process.exitCode = 1; });
}
