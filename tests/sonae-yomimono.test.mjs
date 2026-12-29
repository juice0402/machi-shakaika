import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { readYaml } from '../src/data.mjs';
import { calcConf, need } from '../src/calc.mjs';
import { sonaePages, sonaeShelf, YOMI_GROUPS } from '../src/pages/sonae.mjs';
import { yomimonoPages, checkYomimono, YOMIMONO, allYomimono, tail } from '../src/pages/sonae-yomimono.mjs';
import { sotoPages } from '../src/pages/sonae-soto.mjs';
import { sonaeLinks, derive } from '../src/stats.mjs';
import { readMunis } from '../src/munis.mjs';
import { PREFS } from '../src/areas.mjs';
import { bottles } from '../src/calc.mjs';

const items = readYaml('items.yml');
const sources = readYaml('sources.yml');
const cc = calcConf(items);
const pages = yomimonoPages({ cc, items, sources });
const text = (html) => html.replace(/<style[\s\S]*?<\/style>/g, '').replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<cite>[\s\S]*?<\/cite>/g, '').replace(/<[^>]+>/g, ' ');

test('読みもの：出典は題・URL・確認日がそろい、まちがったデータはエラー', () => {
  assert.deepEqual(checkYomimono(items, sources), []);
  assert.deepEqual(pages.map((p) => p.path), YOMIMONO.map((y) => y.path));
  assert.ok(checkYomimono({ ...items, jishin: { sources: ['nai'] } }, sources).some((e) => e.includes('nai')));
  assert.ok(checkYomimono({ ...items, zaitaku: undefined }, sources).some((e) => e.includes('zaitaku')));
  assert.throws(() => yomimonoPages({ cc, items: { ...items, akachan: { sources: [] } }, sources }));
});

test('読みもの：本文の数字は items.yml とそこから計算したものだけ', () => {
  const w = cc.by.mizu.per_day;
  const t = cc.by['keitai-toilet'].per_day;
  const { min, better } = items.days;
  const y = items.yohairyo_days;
  const m = cc.by.shushoku.per_day;
  const allowed = new Set([1, 2, 4, min, better, w, t, m, y, need(w, 4, better), need(t, 4, better), need(w, 2, y), ...[w, m, t].flatMap((v) => [need(v, 1, min), need(v, 1, better)]), ...Object.values(items.minaoshi.hi).flatMap((d) => d.match(/\d+/g).map(Number)), ...[items.kasai.tenken, items.kasai.koukan].flatMap((d) => d.match(/\d+/g).map(Number)), ...Object.values(items.dansui).filter((d) => typeof d === 'string').flatMap((d) => (d.match(/\d+/g) ?? []).map(Number)), ...[items.mochidashi.omosa, items.mochidashi.tenken].flatMap((d) => (d.match(/\d+/g) ?? []).map(Number)), ...Object.values(items.renraku).flat().filter((d) => typeof d === 'string').flatMap((d) => (d.match(/\d+/g) ?? []).map(Number)), ...items.checklists.map((c) => c.entries.length), ...Object.values(items.akachan.ekitai_kigen).flatMap((d) => d.match(/\d+/g).map(Number))]);
  // 世帯の人数と備蓄の量：国勢調査の値（小数1けた・割合）と、人数ごとの量・ボトルの本数・ボンベの例
  const mu = readMunis();
  const zz = derive(mu.areas['00000']);
  const dec = (v) => (Math.round(v * 10) / 10).toFixed(1).split('.').map(Number);
  const setai = new Set([...dec(zz.perHh), ...dec((zz.single / zz.ippan) * 100), ...PREFS.flatMap((q) => dec(mu.areas[`${q.code}000`].perHh)), ...[w, t, m].flatMap((v) => [1, 2, 4].map((n) => need(v, n, better))), need(w, Number((Math.round(zz.perHh * 10) / 10).toFixed(1)), better), bottles(w, 1, better, 2), bottles(w, 4, better, 2), items.items.find((it) => it.id === 'gas').example_qty, 5]);
  // 指定緊急避難場所と指定避難所のちがい：国土地理院のデータの全国の合計・市区町村の数・取得日と、items.yml の hinanbasho
  const hc = JSON.parse(readFileSync('data/hinan/counts.json', 'utf8'));
  const hm = JSON.parse(readFileSync('data/hinan/meta.json', 'utf8'));
  const hr = Object.values(hc.areas);
  const hb = items.hinanbasho;
  const hinan = new Set([hr.reduce((s, r) => s + r[0], 0), hr.reduce((s, r) => s + r[1], 0), hr.length, hb.shurui.length, ...hm.checked.split('-').map(Number), ...hb.seido.match(/\d+/g).map(Number)]);
  // 一戸建ての家の備え：国勢調査の一戸建て・共同住宅の割合（小数1けた）と、items.yml の ikkodate の年
  const ik = items.ikkodate;
  const ikko = new Set([...dec((zz.ikkodate / zz.housed) * 100), ...dec((zz.kyodo / zz.housed) * 100), 50, ...[ik.kyutaishin, ik.kyutaishin_wa].flatMap((d) => d.match(/\d+/g).map(Number))]);
  // 離れて暮らす親の備え：国勢調査の65歳以上のひとり暮らし・65歳以上の人がいる世帯の割合（小数1けた）と、1人の yohairyo_days 日分の量
  const hana = new Set([65, ...dec((zz.single65 / zz.age65) * 100), ...dec((zz.with65 / zz.ippan) * 100), need(w, 1, y), need(t, 1, y), bottles(w, 1, y, 2)]);
  for (const p of pages) {
    const ok = (n) => allowed.has(n) || (p.path === '/sonae/setai-ninzu/' && setai.has(n)) || (p.path === '/sonae/hinanbasho/' && hinan.has(n)) || (p.path === '/sonae/ikkodate/' && ikko.has(n)) || (p.path === '/sonae/hanarete/' && hana.has(n));
    const nums = (text(p.body).replace(/(\d),(\d)/g, '$1$2').replace(/（\d{4}年\d{1,2}月\d{1,2}日確認）/g, '').replace(/（\d{4}年\d{1,2}月\d{1,2}日現在・\d{4}年\d{1,2}月\d{1,2}日公表）/g, '').replace(/令和\d+年/g, '').match(/\d+/g) ?? []).map(Number);
    assert.ok(nums.length >= 3, p.path);
    for (const n of nums) assert.ok(ok(n), `${p.path}：${n} は items.yml にない数字`);
  }
});

test('読みもの：説明文80〜120文字・h1は1つ・はじめに計算への入口・出典と確認日', () => {
  const descs = new Set();
  for (const p of pages) {
    const n = [...p.description].length;
    assert.ok(n >= 80 && n <= 120, `${p.path} ${n}文字`);
    descs.add(p.description);
    assert.equal((p.body.match(/<h1[\s>]/g) ?? []).length, 1);
    // 題 → 1行 → 計算の入口の順（最初の1画面）
    const iH1 = p.body.indexOf('<h1'), iLead = p.body.indexOf('class="lead"'), iCalc = p.body.indexOf('href="/dougu/keisan/');
    assert.ok(iH1 < iLead && iLead < iCalc && iCalc < p.body.indexOf('<table'), p.path);
    const lead = p.body.match(/<p class="lead">([^<]*)<\/p>/)[1];
    assert.ok([...lead].length <= 24, `${p.path} の1行が長い`);
    const key = YOMIMONO.find((y) => y.path === p.path).key;
    for (const id of items[key].sources) {
      const s = sources.sources.find((x) => x.id === id);
      assert.ok(p.body.includes(s.url.replace(/&/g, '&amp;')), `${p.path}：${id}`);
    }
    assert.ok(/\d{4}年\d{1,2}月\d{1,2}日確認/.test(p.body));
  }
  assert.equal(descs.size, YOMIMONO.length);
  // ひとり暮らしは1人分で計算を開く
  assert.ok(pages.find((p) => p.path === '/sonae/hitorigurashi/').body.includes('href="/dougu/keisan/?n=1"'));
});

test('読みもの：商品は置かず品目ページ6つへのリンクだけ。使わない言葉・絵文字なし', () => {
  const hinmoku = items.items.filter((x) => x.hinmoku).map((x) => x.id);
  for (const p of pages) {
    const hrefs = [...p.body.matchAll(/href="(\/[^"]*)"/g)].map((m) => m[1]);
    for (const id of hinmoku) assert.ok(hrefs.includes(`/hinmoku/${id}/`), `${p.path}：${id}`);
    for (const h of hrefs.filter((h) => h.startsWith('/hinmoku/'))) assert.ok(hinmoku.some((id) => h === `/hinmoku/${id}/`), h);
    assert.ok(!/rakuten|class="shop"|円/.test(p.body));
    const shown = text(p.body);
    for (const w of ['今すぐ', '手遅れ', 'しましょう', 'ぜひ', '便利', '簡単', '安心', 'おすすめ', 'ポイント', 'コツ', '——', 'ペット']) assert.ok(!shown.includes(w), `${p.path}：${w}`);
    assert.ok(!/\p{Extended_Pictographic}/u.test(shown));
  }
});

test('入口：/sonae/ の棚・関係するページの末尾・市区町村の65歳以上の行', () => {
  const sp = sonaePages({ cc, items, sources });
  const shelf = sp.find((p) => p.path === '/sonae/').body;
  for (const y of YOMIMONO) assert.ok(shelf.includes(`href="${y.path}"`), y.path);
  assert.ok(sp.find((p) => p.path === '/sonae/bichiku/').body.includes('href="/sonae/akachan-koureisha/"'));
  assert.ok(sp.find((p) => p.path === '/sonae/keitai-toilet/').body.includes('href="/sonae/zaitaku-hinan/"'));
  assert.ok(sp.find((p) => p.path === '/sonae/keitai-toilet/').body.includes('href="/sonae/mansion/"'));
  assert.ok(sp.find((p) => p.path === '/sonae/rolling-stock/').body.includes('href="/sonae/hitorigurashi/"'));
  const hi = pages.find((p) => p.path === '/sonae/hitorigurashi/').body;
  assert.ok(hi.includes('href="/dougu/kigen/"') && hi.includes('href="/dougu/print/"'));
  const z = { pKyodo: 40, pSingle: 30, pWith65: 40 };
  const links = sonaeLinks({ code: '01100', pKyodo: 10, pSingle: 20, pWith65: 50 }, z);
  assert.equal(links[0].href, '/sonae/akachan-koureisha/');
  // 共同住宅の行はマンション、ひとり暮らしの行はひとり暮らしの備えへ
  const [k, s] = sonaeLinks({ code: '13101', pKyodo: 70, pSingle: 40, pWith65: 10 }, z);
  assert.equal(k.href, '/sonae/mansion/');
  assert.equal(s.href, '/sonae/hitorigurashi/');
});

test('/sonae/ の棚：見出し5つの下に今あるページが全部。読みものは group から入る', () => {
  const shelf = sonaePages({ cc, items, sources }).find((p) => p.path === '/sonae/').body;
  const must = [
    ...allYomimono().map((y) => y.path),
    '/sonae/bichiku/', '/sonae/rolling-stock/', '/sonae/keitai-toilet/', '/hinmoku/',
    '/dougu/keisan/', '/dougu/check/', '/dougu/kigen/', '/dougu/karte/', '/quiz/sonae/',
  ];
  for (const href of must) assert.ok(shelf.includes(`<li><a href="${href}">`), href);
  const heads = [...shelf.matchAll(/<h2>[\s\S]*?<\/svg>([^<]+)<\/h2>\n<ul class="list">/g)].map((m) => m[1]);
  assert.deepEqual(heads, ['量と品目', '災害の前に', '家族と住まい', '家の外', '道具とクイズ']);
  // group は4つの見出しのどれか
  for (const y of allYomimono()) assert.ok(YOMI_GROUPS.includes(y.group), y.key);
  // 1行足すだけで、その見出しの下に出る。知らない group はエラー
  const plus = sonaeShelf([...allYomimono(), { key: 'taifu', path: '/sonae/taifu/', name: '台風の前に足すもの', group: '災害の前に' }]);
  assert.match(plus, /災害の前に<\/h2>\n<ul class="list">[^\n]*href="\/sonae\/taifu\/"/);
  assert.throws(() => sonaeShelf([{ key: 'x', path: '/sonae/x/', name: 'x', group: 'なし' }]));
});

test('読みものの末尾：同じ group のほかの読みもの（4つまで）だけ', () => {
  const all = [...pages, ...sotoPages({ cc, items, sources })];
  for (const y of [...YOMIMONO, ...allYomimono().filter((x) => x.key === 'kitaku' || x.key === 'kuruma')]) {
    const body = all.find((p) => p.path === y.path).body;
    const end = body.slice(body.indexOf('品目と道具'));
    const same = allYomimono().filter((x) => x.key !== y.key && x.group === y.group).slice(0, 4);
    for (const x of allYomimono().filter((x) => x.key !== y.key)) {
      assert.equal(end.includes(`href="${x.path}"`), same.includes(x), `${y.path} → ${x.path}`);
    }
  }
  assert.ok(tail(items, 'jishin').includes('href="/sonae/fuyu-teiden/"'));
});

test('年に2回の備えの見直し：「見直す日を決める」の節にだけ備えのごよみへのリンク', () => {
  const hi = items.minaoshi.hi;
  const m = pages.find((p) => p.path === '/sonae/minaoshi/');
  assert.equal((m.body.match(/href="\/koyomi\/"/g) ?? []).length, 1);
  const iLink = m.body.indexOf('href="/koyomi/"');
  const iSec = m.body.indexOf('見直す日を決める</h2>');
  const iNext = m.body.indexOf(`${hi.bousai}に量を数える</h2>`);
  assert.ok(iSec > 0 && iSec < iLink && iLink < iNext);
  for (const p of pages.filter((x) => x.path !== '/sonae/minaoshi/')) assert.ok(!p.body.includes('href="/koyomi/"'), p.path);
});

test('/sonae/akachan-koureisha/：液体ミルクを使うときの節は赤ちゃんと高齢の家族のあいだ・出典3つ・外へのリンクなし', () => {
  const b = pages.find((p) => p.path === '/sonae/akachan-koureisha/').body;
  const heads = [...b.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => m[1].replace(/<[^>]+>/g, ''));
  assert.equal(heads.filter((h) => h === '液体ミルクを使うとき').length, 1);
  const iA = heads.indexOf('赤ちゃん'), iE = heads.indexOf('液体ミルクを使うとき'), iK = heads.indexOf('高齢の家族');
  assert.ok(iA >= 0 && iA < iE && iE < iK);
  const sec = b.slice(b.search(/<h2[^>]*>(<[^>]+>)*液体ミルクを使うとき/), b.search(/<h2[^>]*>(<[^>]+>)*高齢の家族/));
  assert.ok(sec.length > 0 && !sec.includes('<a href="http'));
  assert.ok(sec.includes(items.akachan.ekitai_kigen.kami) && sec.includes(items.akachan.ekitai_kigen.kan));
  for (const id of ['caa-ekitai-milk', 'nakahara-ekitai-milk', 'naikaku-junyu']) {
    assert.ok(items.akachan.sources.includes(id), id);
    assert.ok(b.includes(sources.sources.find((x) => x.id === id).url), id);
  }
});
