// 本文のうすいページに足した中身（夜 #47）：品目6と入口・クイズ5・道具4・トップ
//   本文600字以上（楽天の商品なし）・数字はデータから・品目ページは楽天以外へのリンクなし・クイズは広告なし・使わない言葉なし
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readYaml } from '../src/data.mjs';
import { readMunis } from '../src/munis.mjs';
import { calcConf, need, CALC_JS } from '../src/calc.mjs';
import { muniList } from '../src/stats.mjs';
import { kazuData } from '../src/machi-tools.mjs';
import { mtDiff } from '../src/machi-core.mjs';
import { machiData, METRICS } from '../src/quiz.mjs';
import { qDobonTopics } from '../src/quiz-core.mjs';
import { KYOU_ORDER } from '../src/kyou.mjs';
import { page } from '../src/layout.mjs';
import { honbunText, honbunCount, HONBUN_MIN, jinobunCount, jinobunMeyasu } from '../scripts/honbun.mjs';
import { douguPages } from '../src/pages/dougu.mjs';
import { allYomimono } from '../src/pages/sonae-yomimono.mjs';
import { printPages, PRINT_PATH } from '../src/pages/print.mjs';
import { hinmokuPages } from '../src/pages/hinmoku.mjs';
import { quizPages, DOCCHI_N, SONAE_N, SONAE_KINDS, DOKO_N, NARABE_N, HINT_N } from '../src/pages/quiz.mjs';
import { kyouPage } from '../src/pages/kyou.mjs';
import { toolPages } from '../src/pages/kurabe.mjs';
import { kigenPages, KIGEN_NOTICE_DAYS } from '../src/pages/kigen.mjs';
import { sonaePages } from '../src/pages/sonae.mjs';
import { YOMIMONO } from '../src/pages/sonae-yomimono.mjs';
import { topPage } from '../src/pages/top.mjs';
import { koyomiPick, koyomiLine } from '../src/koyomi.mjs';

const items = readYaml('items.yml');
const sources = readYaml('sources.yml');
const cc = calcConf(items);
const munis = readMunis();
const skip = !munis && 'data/estat/munis.json がない';
const list = munis ? muniList(munis.areas) : [];
const machi = munis ? machiData(munis.areas, () => null) : null;
const kazu = munis ? kazuData(munis.areas, () => null) : null;

const BANNED = ['しましょう', 'ぜひ', '便利', '簡単', '安心', 'おすすめ', 'ポイント', 'コツ', '今すぐ', '手遅れ', '——', '最安値', '定価', 'ワースト', '住みにくい'];
const count = (p) => honbunCount(honbunText(page(p)));
const shown = (html) => html.replace(/<cite>[\s\S]*?<\/cite>/g, '').replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ');
const sentences = (html) =>
  [...html.replace(/<cite>[\s\S]*?<\/cite>/g, '').matchAll(/<(p|h3|li|td)\b[^>]*>([\s\S]*?)<\/\1>/g)].flatMap((m) => m[2].replace(/<[^>]+>/g, '').split(/(?<=[。？])/).map((s) => s.trim()).filter(Boolean));
// 足した所だけを見る（mark の見出しから後ろ。前からある文は変えていないので見ない）
function wording(p, mark) {
  const at = mark ? p.body.indexOf(mark) : 0;
  assert.ok(at >= 0, `${p.path}：${mark} がない`);
  p = { ...p, body: p.body.slice(at) };
  const t = shown(p.body);
  for (const w of BANNED) assert.ok(!t.includes(w), `${p.path}：「${w}」`);
  assert.ok(!/<h2[^>]*>[\s\S]*?使い方/.test(p.body), `${p.path}：「使い方」の節`);
  for (const s of sentences(p.body)) {
    assert.ok([...s].length <= 60, `${p.path}：1文が長い「${s}」`);
    assert.ok((s.match(/（/g) ?? []).length <= 1 || /確認）$/.test(s), `${p.path}：かっこが2つ以上「${s}」`);
  }
}

test('品目6と入口：商品なしで本文600字以上・楽天以外へのリンクなし・言葉', () => {
  const pages = hinmokuPages({ items, sources, products: null, saigai: false });
  for (const p of pages) {
    assert.ok(count(p) >= HONBUN_MIN, `${p.path} ${count(p)}字`);
    for (const m of p.body.matchAll(/href="([^"]+)"/g)) assert.ok(m[1].startsWith('/'), `${p.path}：サイトの外へのリンク ${m[1]}`);
    wording(p);
  }
});

test('品目：「あわせて」にその品目の読みものが1行（水→断水・ライトとバッテリー→持ち出し袋。#155）', () => {
  const want = { mizu: 'dansui', light: 'mochidashi', battery: 'mochidashi' };
  const yomi = Object.fromEntries(YOMIMONO.map((y) => [y.key, y]));
  for (const saigai of [false, true]) {
    const pages = hinmokuPages({ items, sources, products: null, saigai });
    for (const it of items.items.filter((x) => x.hinmoku)) {
      const p = pages.find((x) => x.path === `/hinmoku/${it.id}/`);
      const at = p.body.indexOf('あわせて</h2>');
      assert.ok(at >= 0, `${p.path}：あわせて がない`);
      const ul = p.body.slice(at, p.body.indexOf('</ul>', at));
      const y = yomi[want[it.id]];
      if (y) {
        assert.equal(p.body.split(`href="${y.path}"`).length - 1, 1, `${p.path} saigai=${saigai}：${y.path} が1つ`);
        const li = `<li><a href="${y.path}">${y.name}</a></li>`;
        assert.ok(ul.includes(li), `${p.path} saigai=${saigai}：${li}`);
        assert.ok(ul.indexOf(li) < ul.indexOf('ほかの品目'), `${p.path}：ほかの品目より前`);
        assert.ok(ul.match(/<li>/g).length <= 4, `${p.path}：4行まで`);
      } else {
        for (const k of ['dansui', 'mochidashi']) assert.ok(!p.body.includes(`href="${yomi[k].path}"`), `${p.path} saigai=${saigai}：${yomi[k].path} がある`);
      }
    }
  }
});

test('品目：早見表は per_day のある品目だけ。数字は items.yml から', () => {
  const pages = hinmokuPages({ items, sources, products: null, saigai: false });
  const y = items.yohairyo_days;
  for (const it of items.items.filter((x) => x.hinmoku)) {
    const p = pages.find((x) => x.path === `/hinmoku/${it.id}/`);
    const hasTable = /<table class="tbl">/.test(p.body);
    assert.equal(hasTable, Boolean((it.calc && it.per_day) || it.per_person_week), it.id);
    if (hasTable && it.calc) {
      for (const n of [1, 6]) for (const d of [...items.days.choices, y]) assert.ok(p.body.includes(`>${need(it.per_day, n, d).toLocaleString('ja-JP')}${it.unit}<`), `${it.id} ${n}人${d}日`);
    }
  }
  // gas は1人1週間当たりの本数（maff-gas）に人数をかけた1〜6人の1週間分の表（夜 #169）
  const gas = items.items.find((x) => x.id === 'gas');
  assert.equal(gas.per_person_week, true);
  assert.ok(gas.sources.includes('maff-gas'));
  const g = pages.find((x) => x.path === '/hinmoku/gas/');
  assert.ok(g.body.includes(`${gas.example_qty}${gas.unit}`));
  const from = g.body.indexOf('出典の例</h2>');
  const to = g.body.indexOf('使う場面</h2>');
  assert.ok(from > 0 && to > from, 'gas：出典の例と使う場面の h2');
  const sec = g.body.slice(from, to);
  assert.ok(sec.includes('<th>1週間分</th>'));
  for (const n of [1, 2, 3, 4, 5, 6]) {
    const v = `<td>${n}人</td><td>${gas.example_qty * n}${gas.unit}</td>`;
    assert.ok(sec.includes(v), `gas ${n}人分`);
    assert.equal(g.body.indexOf(v), g.body.lastIndexOf(v));
  }
  assert.ok(sec.includes(`約${gas.example_qty}${gas.unit}`), '「約」を表の上の文に残す');
  assert.ok(!g.body.includes('確かめていない'));
  assert.ok(g.body.includes(`ボンベが${gas.kigen_bombe}`) && g.body.includes(`コンロが${gas.kigen_konro}`));
  assert.equal(gas.kigen_bombe, '約7年');
  assert.equal(gas.kigen_konro, '約10年');
  const maffGas = sources.sources.find((x) => x.id === 'maff-gas');
  assert.ok(maffGas && g.body.includes(maffGas.title), 'gas：maff-gas が出典に並ぶ');
  const top = pages.find((x) => x.path === '/hinmoku/');
  assert.ok(!top.body.includes('数え方を出典で確かめていません'));
  // 災害時モードでも同じ中身（楽天の文は外す）
  const off = hinmokuPages({ items, sources, products: null, saigai: true }).find((x) => x.path === '/hinmoku/');
  assert.ok(!/楽天/.test(off.body));
});

test('夜 #147：品目の一覧からわが家の人数で計算する道が1つ（災害時モードでも）', () => {
  for (const saigai of [false, true]) {
    const p = hinmokuPages({ items, sources, products: null, saigai }).find((x) => x.path === '/hinmoku/');
    assert.equal((p.body.match(/href="\/dougu\/keisan\/"/g) ?? []).length, 1, `saigai=${saigai}`);
    assert.ok(p.body.includes('<a class="go" href="/dougu/check/">チェックリスト</a><br><a class="go" href="/dougu/keisan/">わが家の人数で計算する</a>'), `saigai=${saigai}`);
    assert.ok(!/data-keep/.test(p.body), `saigai=${saigai}`);
  }
});

test('クイズ5：本文600字以上・広告なし・問題の数はページのスクリプトと同じ・答えは送らない', { skip }, () => {
  const ps = [...quizPages({ munis, items, sources, machi }), kyouPage({ munis, machi, start: '2026-10-29', urlOfRow: () => '/x/' })];
  for (const p of ps) {
    assert.equal(p.noAds, true, p.path);
    assert.ok(count(p) >= HONBUN_MIN, `${p.path} ${count(p)}字`);
    // 答えは送らない：読むのは /quiz/machi.json だけ、sendBeacon・XMLHttpRequest・POST を使わない
    for (const m of (p.script ?? '').matchAll(/fetch\(([^)]*)\)/g)) assert.equal(m[1], "'/quiz/machi.json'", `${p.path}：fetch(${m[1]})`);
    assert.ok(!/sendBeacon|XMLHttpRequest|method\s*:/.test(p.script ?? ''), `${p.path}：送る処理がある`);
    wording(p, /docchi|dobon|doko|narabe|hint/.test(p.path) ? 'しくみ</h2>' : '数字のもと</h2>');
  }
  const by = (x) => ps.find((p) => p.path === x);
  assert.ok(by('/quiz/docchi/').script.includes(`N=${DOCCHI_N};`));
  assert.ok(by('/quiz/sonae/').script.includes(`N=${SONAE_N},`));
  assert.ok(by('/quiz/doko/').script.includes(`N=${DOKO_N};`));
  assert.ok(by('/quiz/narabe/').script.includes(`N=${NARABE_N};`));
  assert.ok(by('/quiz/hint/').script.includes(`N=${HINT_N},`));
  for (const x of ['/quiz/doko/', '/quiz/narabe/', '/quiz/hint/']) assert.ok(by('/quiz/').body.includes(`href="${x}"`), `棚に ${x} がない`);
  assert.ok(by('/quiz/').body.includes(`>${SONAE_KINDS}種類の問題の型<`));
  assert.ok(by('/quiz/dobon/').body.includes(`お題は全部で${qDobonTopics(machi).length.toLocaleString('ja-JP')}あります`));
  // 今日の1問：題の順番は KYOU_ORDER のまま、今日の答えはページの下に書かない（例はきのうの1問）
  const k = by('/quiz/kyou/');
  const ol = [...k.body.matchAll(/<ol>([\s\S]*?)<\/ol>/g)].map((m) => m[1]).join('');
  assert.equal((ol.match(/<li>/g) ?? []).length, KYOU_ORDER.filter((i) => i < machi.m.length).length);
  assert.ok(k.body.includes('10月28日（水）の問題'));
  // 減り方・65歳以上はクイズの題にしない（くらべる数字に入っていない）
  const keys = METRICS.map((m) => m.key);
  for (const k of ['rate', 'popChange', 'popChangeRate', 'p65', 'age65', 'age75', 'single65', 'with65', 'pWith65']) assert.ok(!keys.includes(k), k);
  assert.ok(!machi.m.some((m) => /65歳|減/.test(m[0] + (m[1] ?? ''))));
});

test('道具：/kurabe/・/niteru/ の例はデータから作り、ページの計算と同じ', { skip }, () => {
  for (const p of toolPages({ munis, kazu })) {
    assert.ok(count(p) >= HONBUN_MIN, `${p.path} ${count(p)}字`);
    assert.ok(/住みやすさ/.test(p.body), `${p.path}：住みやすさではないと書く`);
    wording(p, 'しくみ</h2>');
  }
  const k = toolPages({ munis, kazu }).find((p) => p.path === '/kurabe/');
  const a = kazu.r.find((r) => r[1] === '堺市');
  const b = kazu.r.find((r) => r[1] === '岡山市');
  for (const d of mtDiff(a, b)) assert.ok(k.body.includes(`<td>${d.text}</td>`), d.label);
  assert.ok(k.body.includes(`<td>${a[3].toLocaleString('ja-JP')}人</td>`));
});

test('道具：/dougu/kigen/・/dougu/keisan/ と トップ', { skip }, () => {
  const [kg] = kigenPages({ items });
  assert.ok(count(kg) >= HONBUN_MIN, `kigen ${count(kg)}字`);
  assert.ok(kg.body.includes(`${KIGEN_NOTICE_DAYS}日以内`));
  wording(kg, 'しくみ</h2>');
  const ks = sonaePages({ cc, items, sources }).find((p) => p.path === '/dougu/keisan/');
  assert.ok(count(ks) >= HONBUN_MIN, `keisan ${count(ks)}字`);
  assert.ok(ks.body.includes(`<td>全国</td><td>${(Math.round(munis.areas['00000'].perHh * 10) / 10).toFixed(1)}人</td>`));
  wording(ks, 'しくみ</h2>');
  const top = topPage({ cc, munis, hinanMeta: { total: { basho: 1 }, checked: '2026-10-27' }, nMunis: list.length });
  assert.ok(count(top) >= HONBUN_MIN, `top ${count(top)}字`);
  // 1画面め（さがす・計算・地図）が先、足した2節はクイズの棚より下
  assert.ok(top.body.indexOf('data-find') < top.body.indexOf('id="map"') && top.body.indexOf('/quiz/sonae/') < top.body.indexOf('街の数字</h2>'));
  wording(top, '街の数字</h2>');
});

// 夜 #74（AdSense のやり直し E）：品目6は地の文900字・入口と道具とトップは600字。足した節は商品の一覧のあと、数字は items.yml から
test('夜 #74：品目・道具・トップの地の文がめやす以上', { skip }, () => {
  const jc = (p) => jinobunCount(page(p));
  const ps = [
    ...hinmokuPages({ items, sources, products: null, saigai: false }),
    ...douguPages({ cc, items, sources }),
    ...kigenPages({ items }),
    ...sonaePages({ cc, items, sources }).filter((p) => p.path === '/dougu/keisan/'),
    ...toolPages({ munis, kazu }),
    topPage({ cc, munis, hinanMeta: { total: { basho: 1 }, checked: '2026-10-27' }, nMunis: list.length }),
  ];
  for (const p of ps) {
    const m = jinobunMeyasu(p.path);
    assert.ok(m, `${p.path}：めやすがない`);
    assert.ok(jc(p) >= m, `${p.path} 地の文${jc(p)}字（めやす${m}）`);
  }
  const ck = douguPages({ cc, items, sources }).find((p) => p.path === '/dougu/check/');
  wording(ck, 'しくみ</h2>');
  assert.ok(ck.body.indexOf('しくみ</h2>') > ck.body.indexOf('data-reset'), 'チェックリストの説明は一覧の下');
});

test('夜 #74：品目ページの足した節は商品の一覧のあと・水の数は items.yml から', () => {
  const one = { url: 'https://item.rakuten.co.jp/x/', img: 'https://thumbnail.image.rakuten.co.jp/x.jpg', name: 'x', price: 1000, reviews: 10, rating: 4 };
  const products = { fetchedAt: '2026-11-09T00:00:00Z', items: Object.fromEntries(items.items.map((it) => [it.id, [one]])) };
  for (const p of hinmokuPages({ items, sources, products, saigai: false }).filter((x) => x.path !== '/hinmoku/')) {
    const shop = p.body.indexOf('class="shopb"');
    assert.ok(shop > 0, p.path);
    for (const h of ['えらび方の目安</h2>', 'まちがえやすいところ</h2>']) assert.ok(p.body.indexOf(h) > shop, `${p.path}：${h} が商品の一覧より前`);
  }
  const mizu = items.items.find((x) => x.id === 'mizu');
  const { bottle: bt, kumioki: km } = mizu;
  const d = items.days.better;
  const m = hinmokuPages({ items, sources, products: null, saigai: false }).find((x) => x.path === '/hinmoku/mizu/');
  const hon = Math.ceil(need(mizu.per_day, 4, d) / bt.liters);
  assert.ok(m.body.includes(`${bt.liters}Lのボトルが${bt.per_case}本入った箱を${bt.cases}箱`));
  assert.ok(m.body.includes(`${need(mizu.per_day, 4, d)}L、${hon}本です。${bt.per_case}本入りの箱なら${Math.ceil(hon / bt.per_case)}箱`));
  assert.ok(m.body.includes(`約${km.suzushii}日、冷蔵庫なら約${km.reizouko}日`));
  // 足した節の出典は、ページの下の出典にも並ぶ
  for (const id of ['nerima-kumioki']) assert.ok(m.body.includes(sources.sources.find((x) => x.id === id).title), id);
});

// 夜 #91（C-026）：/sonae/bichiku/ で、わが家の人数の量をその場で出す。計算のカードは1つめの段落の下・1つだけ、スクリプトは計算のページと同じ
test('夜 #91：/sonae/bichiku/ に計算のカードと CALC_JS・地の文はめやす以上', () => {
  const p = sonaePages({ cc, items, sources }).find((x) => x.path === '/sonae/bichiku/');
  const html = page(p);
  assert.equal((html.match(/id="calc"/g) ?? []).length, 1, 'id="calc" は1つだけ');
  assert.ok(html.includes(`<script>${CALC_JS}</script>`), 'CALC_JS が入っていない');
  assert.ok(p.body.indexOf('id="calc"') < p.body.indexOf('1人1日の量</h2>'), 'カードは「1人1日の量」の前');
  assert.ok(p.body.includes('<a class="go" data-keep href="/dougu/check/">この人数でチェックリストを見る</a>'));
  assert.ok(!p.body.includes('<a class="go" href="/dougu/keisan/">'));
  assert.ok(jinobunCount(html) >= jinobunMeyasu(p.path), `地の文${jinobunCount(html)}字`);
});

// 夜 #93：品目ページ（水・主食・携帯トイレ）に計算のカードと、その品目だけの答えの1行。水は2Lボトルの本数（切り上げ）
// CALC_JS を小さなにせの DOM で動かし、?n=&d= で開いたときの出力とリンクを見る
function runCalc(body, search = '') {
  const attrs = (s) => Object.fromEntries([...s.matchAll(/data-([a-z]+)(?:=(?:"([^"]*)"|'([^']*)'))?/g)].map((m) => [m[1], m[2] ?? m[3] ?? '']));
  const outs = [...body.matchAll(/<b ([^>]*data-out=[^>]*)>[^<]*<\/b>/g)].map((m) => ({ dataset: attrs(m[1]), textContent: '' }));
  const keeps = [...body.matchAll(/<a ([^>]*data-keep[^>]*)>/g)].map((m) => {
    const h = m[1].match(/href="([^"]+)"/)[1];
    return { pathname: h.split('?')[0], href: h };
  });
  const sec = body.match(/<section id="calc"([^>]*)>/);
  const c = { dataset: attrs(sec[1]), querySelectorAll: () => [], addEventListener() {} };
  const doc = {
    getElementById: (id) => (id === 'calc' ? c : null),
    querySelectorAll: (q) => {
      const k = q.match(/data-out="([^"]+)"/);
      if (k) return outs.filter((o) => o.dataset.out === k[1]);
      return q === 'a[data-keep]' ? keeps : [];
    },
  };
  new Function('document', 'location', CALC_JS)(doc, { search });
  return { outs: outs.map((o) => [o.dataset.out, o.dataset.ceil ?? null, o.textContent]), keeps: keeps.map((a) => a.href) };
}

test('夜 #93：品目ページ3つに計算のカードと答えの1行・水は2Lボトルの本数', () => {
  const pages = hinmokuPages({ items, sources, products: null, saigai: false, cc });
  const want = { mizu: ['水', 'L'], shushoku: ['主食', '食'], 'keitai-toilet': ['携帯トイレ', '回分'] };
  for (const it of items.items.filter((x) => x.hinmoku)) {
    const p = pages.find((x) => x.path === `/hinmoku/${it.id}/`);
    const html = page(p);
    if (!want[it.id]) {
      // gas・light・battery は今と同じ（カードもスクリプトもない）
      assert.ok(!html.includes('id="calc"') && !p.body.includes('class="ans"') && !p.script, it.id);
      continue;
    }
    assert.equal((html.match(/id="calc"/g) ?? []).length, 1, `${it.id}：id="calc" は1つだけ`);
    assert.ok(html.includes(`<script>${CALC_JS}</script>`), `${it.id}：CALC_JS`);
    assert.ok(!p.body.includes('href="/dougu/keisan/"'), `${it.id}：計算のページへのリンクはカードに置きかえ`);
    const [nm, unit] = want[it.id];
    const ans = p.body.match(/<p class="ans">([\s\S]*?)<\/p>/)[1].replace(/<[^>]+>/g, '');
    const k = cc.out[it.id];
    const base = `${nm}${need(cc.per[k], 4, items.days.min)}${unit}`;
    assert.equal(ans, it.id === 'mizu' ? `${base}（2Lボトル${Math.ceil(need(cc.per[k], 4, items.days.min) / 2)}本）` : base, it.id);
    // カードは量のめやすの下・早見表の上。商品の並びは今の場所のまま
    assert.ok(p.body.indexOf('class="feat"') < p.body.indexOf('id="calc"') && p.body.indexOf('id="calc"') < p.body.indexOf('人数と日数の早見表</h2>'), it.id);
  }
  // 本数（4人・3日 → 36L・18本、1人・7日 → 21L・11本）。?n=&d= で開いたとき
  const mz = pages.find((x) => x.path === '/hinmoku/mizu/').body;
  assert.equal(items.items.find((x) => x.id === 'mizu').bottle.liters, 2);
  assert.deepEqual(runCalc(mz, '?n=4&d=3').outs, [['mizu', null, '36'], ['mizu', '2', '18']]);
  assert.deepEqual(runCalc(mz, '?n=1&d=7').outs, [['mizu', null, '21'], ['mizu', '2', '11']]);
  assert.deepEqual(runCalc(mz, '').outs, [['mizu', null, '36'], ['mizu', '2', '18']]);
  const sh = pages.find((x) => x.path === '/hinmoku/shushoku/').body;
  assert.deepEqual(runCalc(sh, '?n=2&d=7').outs, [['shoku', null, String(need(cc.per.shoku, 2, 7))]]);
});

test('夜 #93：商品があるときも計算のカードは1つ・スクリプトは SHOP_JS と CALC_JS・楽天以外の外のリンクなし', () => {
  const one = { url: 'https://item.rakuten.co.jp/x/', img: 'https://thumbnail.image.rakuten.co.jp/x.jpg', name: 'x', price: 1000, reviews: 10, rating: 4 };
  const products = { fetchedAt: '2026-11-09T00:00:00Z', items: Object.fromEntries(items.items.map((it) => [it.id, [one]])) };
  for (const saigai of [false, true]) {
    for (const p of hinmokuPages({ items, sources, products, saigai, cc }).filter((x) => x.path !== '/hinmoku/')) {
      const id = p.path.split('/')[2];
      const calc = ['mizu', 'shushoku', 'keitai-toilet'].includes(id);
      assert.equal((p.body.match(/id="calc"/g) ?? []).length, calc ? 1 : 0, p.path);
      assert.equal(p.script.includes(CALC_JS), calc, p.path);
      for (const m of p.body.matchAll(/href="([^"]+)"/g)) assert.ok(m[1].startsWith('/') || m[1].startsWith('https://item.rakuten.co.jp/'), `${p.path}：外へのリンク ${m[1]}`);
      // 商品の並びは早見表のあと（入れかえない）
      if (!saigai) assert.ok(p.body.indexOf('class="shopb"') > p.body.indexOf('id="calc"'), p.path);
    }
  }
});

test('夜 #93：計算のページと /sonae/bichiku/ から、人数と日数をつけたまま品目ページへ', () => {
  const ps = sonaePages({ cc, items, sources });
  const ks = ps.find((p) => p.path === '/dougu/keisan/').body;
  const bi = ps.find((p) => p.path === '/sonae/bichiku/').body;
  const three = '<a data-keep href="/hinmoku/mizu/">備蓄の水</a>・<a data-keep href="/hinmoku/shushoku/">備蓄の主食</a>・<a data-keep href="/hinmoku/keitai-toilet/">携帯トイレ</a>';
  for (const b of [ks, bi]) assert.ok(b.includes(three));
  assert.ok(ks.indexOf(three) > ks.indexOf('この人数でチェックリストを見る'));
  assert.deepEqual(runCalc(ks, '?n=2&d=7').keeps, ['/dougu/check/?n=2&d=7', '/dougu/karte/?n=2&d=7', '/hinmoku/mizu/?n=2&d=7', '/hinmoku/shushoku/?n=2&d=7', '/hinmoku/keitai-toilet/?n=2&d=7']);
  // 品目ページを同じ ?n=&d= で開くと、計算のページと同じ量
  const mz = hinmokuPages({ items, sources, products: null, saigai: false, cc }).find((x) => x.path === '/hinmoku/mizu/').body;
  assert.equal(runCalc(mz, '?n=2&d=7').outs[0][2], runCalc(ks, '?n=2&d=7').outs.find((o) => o[0] === 'mizu')[2]);
});

// 夜 #119（C-026・C-027）：計算のページから、同じ人数と日数で防災カルテへ。リンクは /dougu/keisan/ だけ・1つ・チェックリストの次
test('夜 #119：/dougu/keisan/ に data-keep つきの /dougu/karte/ へのリンクが1つ', () => {
  const ps = sonaePages({ cc, items, sources });
  const ks = ps.find((p) => p.path === '/dougu/keisan/').body;
  const link = '<a class="go" data-keep href="/dougu/karte/">この人数で防災カルテを作る</a>';
  assert.equal(ks.split(link).length - 1, 1);
  assert.equal((ks.match(/href="\/dougu\/karte\/"/g) ?? []).length, 1);
  assert.ok(ks.includes(`この人数でチェックリストを見る</a><br>${link}<br>`));
  assert.ok(runCalc(ks, '?n=2&d=7').keeps.includes('/dougu/karte/?n=2&d=7'));
  for (const p of ps.filter((x) => !['/dougu/keisan/', '/sonae/bichiku/', '/sonae/keitai-toilet/'].includes(x.path))) assert.ok(!p.body.includes('data-keep href="/dougu/karte/"'), p.path);
});

// 夜 #149（C-026・C-027）：/sonae/bichiku/ の早見表の下のチェックリストの行にも、同じ人数と日数で防災カルテへ。1つ・チェックリストのすぐ後ろ
test('夜 #149：/sonae/bichiku/ に data-keep つきの /dougu/karte/ へのリンクが1つ', () => {
  const ps = sonaePages({ cc, items, sources });
  const bk = ps.find((p) => p.path === '/sonae/bichiku/').body;
  const link = '<a class="go" data-keep href="/dougu/karte/">この人数で防災カルテを作る</a>';
  assert.equal(bk.split(link).length - 1, 1);
  assert.equal((bk.match(/data-keep href="\/dougu\/karte\/"/g) ?? []).length, 1);
  assert.ok(bk.includes(`この人数でチェックリストを見る</a><br>${link}`));
  assert.ok(bk.indexOf(link) < bk.indexOf('yohairyo'));
  assert.ok(runCalc(bk, '?n=2&d=7').keeps.includes('/dougu/karte/?n=2&d=7'));
});

// 夜 #159（C-026・C-027）：/sonae/bichiku/ の「めやすが2つある理由」から、読みもの『世帯の人数と備蓄の量』へ。1つ・その節の中
test('夜 #159：/sonae/bichiku/ に /sonae/setai-ninzu/ へのリンクが1つ・「めやすが2つある理由」の節の中', () => {
  const bk = sonaePages({ cc, items, sources }).find((p) => p.path === '/sonae/bichiku/').body;
  const setai = allYomimono().find((y) => y.key === 'setaininzu');
  assert.equal((bk.match(/href="\/sonae\/setai-ninzu\/"/g) ?? []).length, 1);
  const at = bk.indexOf('href="/sonae/setai-ninzu/"');
  assert.ok(bk.includes(`<a href="/sonae/setai-ninzu/">${setai.name}</a>に。</p>`));
  assert.ok(at > bk.indexOf('めやすが2つある理由') && at < bk.indexOf('まちがえやすいところ'));
});

// 夜 #153（C-026・C-027）：/sonae/keitai-toilet/ のいちばん下のチェックリストの行にも、同じ人数と日数で防災カルテへ。1つ・チェックリストのすぐ後ろ・A8 の広告より前
test('夜 #153：/sonae/keitai-toilet/ に data-keep つきの /dougu/karte/ へのリンクが1つ', () => {
  const ps = sonaePages({ cc, items, sources });
  const kt = ps.find((p) => p.path === '/sonae/keitai-toilet/').body;
  const link = '<a class="go" data-keep href="/dougu/karte/">この人数で防災カルテを作る</a>';
  assert.equal(kt.split(link).length - 1, 1);
  assert.equal((kt.match(/data-keep href="\/dougu\/karte\/"/g) ?? []).length, 1);
  assert.ok(kt.includes(`この人数でチェックリストを見る</a><br>${link}`));
  assert.ok(kt.indexOf(link) < kt.indexOf('<p class="pr">'), 'A8 の広告より前');
  assert.ok(runCalc(kt, '?n=2&d=7').keeps.includes('/dougu/karte/?n=2&d=7'));
  assert.ok(!ps.find((p) => p.path === '/sonae/rolling-stock/').body.includes('href="/dougu/karte/"'));
});

// 夜 #176（C-029・C-026）：/sonae/keitai-toilet/ に「使ったあとの袋」の節。集合住宅の節のあと・いっしょに置くものの前・外へのリンクなし・出典に4つ
test('夜 #176：/sonae/keitai-toilet/ に「使ったあとの袋」の節が1つ・出典に堺市・千葉市・新宿区・江東区', () => {
  const kt = sonaePages({ cc, items, sources }).find((p) => p.path === '/sonae/keitai-toilet/').body;
  const head = '使ったあとの袋</h2>';
  assert.equal(kt.split(head).length - 1, 1);
  const at = kt.indexOf(head);
  const prev = kt.indexOf('マンションなど集合住宅の場合</h2>');
  const next = kt.indexOf('いっしょに置くもの</h2>');
  assert.ok(prev > 0 && prev < at && at < next, '集合住宅の節のあと・いっしょに置くものの前');
  assert.ok(!kt.slice(at, next).includes('<a href="http'), '節の中に外へのリンクがない');
  const by = new Map(sources.sources.map((s) => [s.id, s]));
  const list = kt.slice(kt.indexOf('出典</h2>'));
  let pos = -1;
  for (const id of ['sakai-toilet-gomi', 'chiba-city-toilet', 'shinjuku-toilet', 'koto-toilet']) {
    const i = list.indexOf(`href="${by.get(id).url}"`);
    assert.ok(i > pos, `${id} が出典にこの順で並ぶ`);
    pos = i;
  }
});

// 夜 #104（C-026）：/sonae/keitai-toilet/ と /sonae/rolling-stock/ でも、わが家の人数の量をその場で出す。カードは1つめの段落の下・1つだけ
test('夜 #104：携帯トイレの備え・ローリングストックに計算のカードと CALC_JS・地の文はめやす以上', () => {
  const ps = sonaePages({ cc, items, sources });
  for (const [path, firstH2] of [['/sonae/keitai-toilet/', 'どれだけ要るか</h2>'], ['/sonae/rolling-stock/', '災害用の食品とのちがい</h2>']]) {
    const p = ps.find((x) => x.path === path);
    const html = page(p);
    assert.equal((html.match(/id="calc"/g) ?? []).length, 1, `${path} の id="calc" は1つだけ`);
    assert.ok(html.includes(`<script>${CALC_JS}</script>`), `${path} に CALC_JS が入っていない`);
    assert.ok(p.body.indexOf('id="calc"') < p.body.indexOf(firstH2), `${path} のカードは最初の h2 の前`);
    assert.ok(p.body.includes('<a class="go" data-keep href="/dougu/check/">この人数でチェックリストを見る</a>'), path);
    assert.ok(!p.body.includes('<a class="go" href="/dougu/keisan/">'), path);
    assert.ok(jinobunCount(html) >= jinobunMeyasu(p.path), `${path} の地の文${jinobunCount(html)}字`);
  }
  const kt = ps.find((x) => x.path === '/sonae/keitai-toilet/');
  assert.equal((kt.body.match(/<p class="pr">/g) ?? []).length, 1, 'A8 の広告は1つのまま');
  assert.ok(kt.body.includes('<a data-keep href="/hinmoku/keitai-toilet/">携帯トイレの品目と商品</a>'));
});

// 夜 #142（C-025・C-026）：/sonae/rolling-stock/ のチェックリストの行から、同じ人数と日数で品目ページ（水・主食）へ。携帯トイレ・ガスは足さない
test('夜 #142：/sonae/rolling-stock/ に data-keep つきの /hinmoku/mizu/ と /hinmoku/shushoku/ へのリンクが1つずつ', () => {
  const rs = sonaePages({ cc, items, sources }).find((p) => p.path === '/sonae/rolling-stock/').body;
  for (const id of ['mizu', 'shushoku']) assert.equal(rs.split(`<a data-keep href="/hinmoku/${id}/">`).length - 1, 1, id);
  assert.ok(rs.includes('この人数でチェックリストを見る</a><br><a data-keep href="/hinmoku/mizu/">備蓄の水</a>・<a data-keep href="/hinmoku/shushoku/">備蓄の主食</a></p>'));
  assert.ok(!rs.includes('href="/hinmoku/keitai-toilet/"'));
  assert.ok(!rs.includes('data-keep href="/hinmoku/gas/"'));
  assert.ok(rs.indexOf('/hinmoku/mizu/') > rs.indexOf('配慮のいる家族の食品'));
  assert.deepEqual(runCalc(rs, '?n=2&d=7').keeps, ['/dougu/check/?n=2&d=7', '/hinmoku/mizu/?n=2&d=7', '/hinmoku/shushoku/?n=2&d=7']);
});

// 夜 #157（C-027）：/dougu/check/ の「まちがえやすいところ」から、読みもの『非常用持ち出し袋と家の備蓄のちがい』へ。1つ・名前は YOMIMONO から・出典より前
test('夜 #157：/dougu/check/ に /sonae/mochidashi/ へのリンクが1つ', () => {
  const ck = douguPages({ cc, items, sources }).find((p) => p.path === '/dougu/check/').body;
  const yo = YOMIMONO.find((y) => y.key === 'mochidashi');
  const link = `<a href="${yo.path}">${yo.name}</a>`;
  assert.equal(yo.path, '/sonae/mochidashi/');
  assert.equal((ck.match(/href="\/sonae\/mochidashi\/"/g) ?? []).length, 1);
  assert.ok(ck.includes(`携帯トイレが両方に出てくるのは、そのためです。2つのちがいは${link}に。</p>`));
  const at = ck.indexOf(link);
  assert.ok(at > ck.indexOf('まちがえやすいところ</h2>'), '「まちがえやすいところ」より後ろ');
  assert.ok(at < ck.indexOf('出典</h2>'), '出典より前');
  const pr = printPages({ cc, items, sources }).find((p) => p.path === PRINT_PATH);
  assert.ok(pr, '冷蔵庫に貼る紙のページがある');
  assert.equal((pr.body.match(/href="\/sonae\/mochidashi\/"/g) ?? []).length, 0, '冷蔵庫に貼る紙には足さない');
});

// 夜 #167（C-026）：/dougu/kigen/ の「使う場面の例」から、読みもの『年に2回の備えの見直し』へ。1つ・名前は YOMIMONO から・よくある問いより前
test('夜 #167：/dougu/kigen/ に /sonae/minaoshi/ へのリンクが1つ', () => {
  const yo = YOMIMONO.find((y) => y.key === 'minaoshi');
  const link = `<a href="${yo.path}">${yo.name}</a>`;
  assert.equal(yo.path, '/sonae/minaoshi/');
  const cur = koyomiPick(readYaml('koyomi.yml').periods, '2026-11-20');
  const ima = koyomiLine(cur, items);
  assert.ok(ima.includes('class="ima"'), '「いまの備え」の1行がある');
  for (const [label, [kg]] of [['ふだん', kigenPages({ items })], ['いまの備えあり', kigenPages({ items, ima })]]) {
    const b = kg.body;
    assert.equal((b.match(/href="\/sonae\/minaoshi\/"/g) ?? []).length, 1, label);
    assert.ok(b.includes(`使った分を買い足します。見直す日の決め方は${link}に。</p>`), label);
    const at = b.indexOf(link);
    assert.ok(at > b.indexOf('使う場面の例</h2>'), `${label}：「使う場面の例」より後ろ`);
    assert.ok(at < b.indexOf('よくある問い</h2>'), `${label}：「よくある問い」より前`);
  }
});

// 夜 #172（C-029・C-026）：/hinmoku/light/ に「懐中電灯とランタン」の節。横浜市泉区の資料（izumi-lantern）だけで書く・「えらび方の目安」より前・外へのリンクなし
test('夜 #172：/hinmoku/light/ に「懐中電灯とランタン」の節が1つ', () => {
  const src = sources.sources.find((s) => s.id === 'izumi-lantern');
  assert.ok(src, 'izumi-lantern が sources.yml にある');
  {
    const products = null;
    const lt = hinmokuPages({ items, sources, products, saigai: false }).find((x) => x.path === '/hinmoku/light/');
    const b = lt.body;
    assert.equal(b.split('懐中電灯とランタン</h2>').length - 1, 1, '見出しが1つ');
    const at = b.indexOf('懐中電灯とランタン</h2>');
    assert.ok(at > b.indexOf('使う場面</h2>'), '「使う場面」より後ろ');
    assert.ok(at > b.indexOf('どの備えに入るか</h2>'), '「どの備えに入るか」より後ろ');
    const end = b.indexOf('えらび方の目安</h2>');
    assert.ok(end > at, '「えらび方の目安」より前');
    const sec = b.slice(at, end);
    assert.ok(!sec.includes('<a href="http'), '節の中に外へのリンクがない');
    assert.ok(sec.includes(src.publisher), '節で発行元を出す');
    assert.ok(b.slice(b.lastIndexOf('出典</h2>')).includes(`${src.publisher}<cite>「${src.title}」</cite>`), 'izumi-lantern が出典に並ぶ');
    wording({ ...lt, body: b.slice(at, end) });
  }
});

// 夜 #181（C-029）：/hinmoku/shushoku/ に「主食のほかに足すもの」の節。農林水産省のストックガイド（3）（maff-erabikata）・「えらび方の目安」と「まちがえやすいところ」のあいだ・外へのリンクなし
test('夜 #181：/hinmoku/shushoku/ に「主食のほかに足すもの」の節が1つ', () => {
  const src = sources.sources.find((s) => s.id === 'maff-erabikata');
  assert.ok(src, 'maff-erabikata が sources.yml にある');
  const sh = hinmokuPages({ items, sources, products: null, saigai: false }).find((x) => x.path === '/hinmoku/shushoku/');
  const b = sh.body;
  assert.equal(b.split('主食のほかに足すもの</h2>').length - 1, 1, '見出しが1つ');
  const at = b.indexOf('主食のほかに足すもの</h2>');
  assert.ok(at > b.indexOf('えらび方の目安</h2>'), '「えらび方の目安」より後ろ');
  const end = b.indexOf('まちがえやすいところ</h2>');
  assert.ok(end > at, '「まちがえやすいところ」より前');
  const sec = b.slice(at, end);
  assert.ok(!sec.includes('<a href="http'), '節の中に外へのリンクがない');
  assert.equal(sec.split('<a ').length - 1, 1, 'サイトの中のリンクは1つ');
  assert.ok(sec.includes('<a href="/dougu/check/">チェックリスト</a>の「おかずになる缶詰など」'), 'チェックリストの行の名前');
  assert.ok(items.checklists.some((c) => c.entries.some((r) => r.name === 'おかずになる缶詰など')), 'チェックリストに同じ名前の行がある');
  assert.ok(sec.includes(src.publisher), '節で発行元を出す');
  assert.ok(b.slice(b.lastIndexOf('出典</h2>')).includes(`${src.publisher}<cite>「${src.title}」</cite>`), 'maff-erabikata が出典に並ぶ');
  wording({ ...sh, body: sec });
});
