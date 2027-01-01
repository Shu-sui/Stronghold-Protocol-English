// i18n-ignore-file: checks the Chinese → English display layer of the host console and the terminal tools.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { en } from '../tools/cli-en.mjs';

/** Run server/admin-en.js against a page with no content and return its translator. */
function translator() {
  const element = { nodeType: 1, getAttribute: () => null, querySelectorAll: () => [] };
  const window = { alert() {}, confirm() {}, prompt() {} };
  vm.runInNewContext(fs.readFileSync(new URL('../server/admin-en.js', import.meta.url), 'utf8'), {
    window, Node: { TEXT_NODE: 3, ELEMENT_NODE: 1 }, NodeFilter: { SHOW_TEXT: 4 }, MutationObserver: class { observe() {} },
    CanvasRenderingContext2D: class { fillText() {} strokeText() {} measureText() {} },
    document: { documentElement: element, createTreeWalker: () => ({ nextNode: () => null }) },
  });
  return window.adminEnglish;
}

test('host console: whole phrases, rounds and names added later', () => {
  const { tr, add } = translator();
  assert.equal(tr('房间列表'), 'Room List');
  assert.equal(tr('回到第 12 回合'), 'Return to Round 12');
  assert.equal(tr('离线 · 第 3 回合'), 'Offline · Round 3');
  assert.equal(tr('Lobby 3'), 'Lobby 3');
  assert.equal(tr('甲乙条丙'), '甲乙条丙', 'a single-character word inside an unknown name stays');
  add({ '能天使': 'Exusiai', '第三期下半': 'Season 3 · Part 2' });
  assert.equal(tr('独立模拟 · 第三期下半'), 'Solo Simulation · Season 3 · Part 2');
  assert.equal(tr('能天使 · 离线'), 'Exusiai · Offline');
});

test('host console: every Chinese text in the page markup has English', () => {
  const { tr } = translator();
  for (const page of ['admin.html', 'admin-login.html', 'monitor.html', 'live.html', 'replay.html']) {
    const html = fs.readFileSync(new URL(`../server/${page}`, import.meta.url), 'utf8');
    const body = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, '');
    const texts = [...body.matchAll(/>([^<]+)</g), ...body.matchAll(/(?:title|aria-label|placeholder|alt)="([^"]*)"/g)].map((m) => m[1].trim());
    assert.deepEqual(texts.filter((s) => s !== '日本語' && /[\u4e00-\u9fff]/.test(tr(s))), [], page);
  }
});

test('host console: every confirmation is English throughout, also around a name', () => {
  const { tr } = translator();
  const html = fs.readFileSync(new URL('../server/admin.html', import.meta.url), 'utf8');
  const confirms = [...html.matchAll(/data-confirm="([^"]*)"/g)].map((m) => m[1].replace(/\$\{[^}]*\}/g, '7'));
  assert.ok(confirms.length >= 8);
  assert.deepEqual(confirms.filter((s) => /[\u4e00-\u9fff]/.test(tr(s))), []);
  assert.equal(tr('移除 Amiya？不退金币。'), 'Remove Amiya? No Funds are refunded.');
  assert.equal(tr('将 Wide 移出房间？对局中按离开规则处理。'), 'Remove Wide from the room? During a match, the rules for leaving apply.');
  assert.equal(tr('关闭房间 YTLB？里面的玩家会被送回大厅。'), 'Close Room YTLB? Its players will be sent back to the lobby.');
});

test('host console: the stock filter keeps its Chinese values when the labels are translated', () => {
  const html = fs.readFileSync(new URL('../server/admin.html', import.meta.url), 'utf8');
  const options = html.match(/<select data-stock-kind>(.*?)<\/select>/)[1];
  assert.deepEqual([...options.matchAll(/<option value="([^"]*)">/g)].map((m) => m[1]), ['', '干员', '装备', '自选']);
});

test('terminal tools: a composed status line', () => {
  assert.equal(en('已有 3 个分组、5 项'), 'Present: 3 groups, 5 items');
  assert.equal(en('plain'), 'plain');
});
