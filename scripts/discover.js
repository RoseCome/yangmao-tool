// 发现脚本 · 四步拉取（合并版 2026-12-16）：PerkRadar + Freebie Radar + 免Key源 + 空投多源
// 空投多源步并自 GitHub 版（2026-11-09）：airdrops.io 多页 + TG airdrops_io/airdropalertcom/zuanke8，
// 入库先试 POST /api/saveDiscoveredDeals，服务端不在时写 data/airdrop-candidates.json，不算失败。
// 四步各自失败隔离；discovery_runs 只在结尾统一更新一次。
// 每 6 小时由 POST /api/discoverNow 触发：先拉 PerkRadar 的 7 个固定公开源，
// 再单独拉 Freebie Radar 的 12 个新增源（两个步骤分开跑、分开写候选文件，
// Freebie Radar 的新增数据在提交/导出到 GitHub 之前先进库，壮大羊毛空间）。
// 按“只收免费/白嫖”标题规则筛选后去重入库；单个源失败不影响其他源。
// 抽奖要收（用户 2026-11-15：抽奖参加免费，也是一种白嫖），抽奖条目标题带
// 前缀，notes/conditions 注明“凭运气，中奖不保证”。
// 不编造条目：候选全部来自源站标题/摘要；FDV 三参数缺失时留空（收益待定）。
// 论坛源的帖链接不进 link 字段，只进 notes（沿用既定口径）。
// 候选同时写到 data/perkradar-candidates.json 和 data/freebie-radar-candidates.json，
// 供 6 小时代理轮次核对后用 saveDiscoveredDeals / 空间 adddeal 导入羊毛空间
// （空间是导出到 GitHub 的源头）。
import { DatabaseSync} from 'node:sqlite';
import path from 'node:path';
import fs from 'node:fs';
import { fetchPerkRadar} from './perkradar.js';
import { fetchFreebieRadar} from './freebie-radar.js';
import { fetchKeylessSources} from './keyless-sources.js';

const DB_PATH = path.resolve(process.env.DATABASE_PATH || './data/app.db');
const runId = process.env.DISCOVERY_RUN_ID? Number(process.env.DISCOVERY_RUN_ID): null;
const PORT = Number(process.env.PORT || 3000);
const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0 Safari/537.36';

function inferPlayTypes(text) {
const t = String(text || '');
const out = [];
if (t.includes('挂机') || t.includes('节点')) out.push('node');
if (t.includes('水龙头')) out.push('faucet');
if (t.includes('插件')) out.push('extension');
if (t.includes('铸造')) out.push('mint');
if (t.includes('推荐') || t.includes('拉人')) out.push('referral');
if (t.includes('测试网')) out.push('testnet');
if (t.includes('积分')) out.push('points');
if (t.includes('钱包连接') || t.includes('连接钱包')) out.push('wallet');
if (out.length === 0) out.push('claim');
return out;
}

const db = new DatabaseSync(DB_PATH);
const now = Date.now();
let added = 0, skipped = 0;
const perSourcePerk = [];
const perSourceFreebie = [];
const perSourceKeyless = [];
const perSourceAirdrop = [];
// 记下本轮实际新入库的标题，供日志和汇报用
const addedTitles = [];

function writeCandidates(filename, candidates, perSource) {
try {
fs.mkdirSync(path.resolve('./data'), { recursive: true});
fs.writeFileSync(path.resolve(`./data/${filename}`),
JSON.stringify({ fetched_at: new Date(now).toISOString(), candidates, perSource}, null, 2));
} catch (e) { console.log(`写 ${filename} 失败：`, String(e?.message || e));}
}

const insert = db.prepare(`INSERT INTO deals
(title, platform, category, benefit, conditions, link, notes, expiry_date, status,
pinned, visited, visited_at, created_at, updated_at, published_at,
tags, play_types, est_earn_low, est_earn_high, fdv_usd, pool_ratio, active_addresses, worth_cny)
VALUES (?,?,?,?,?,?,?,?, 'todo', 0, 0, NULL,?,?,?,?,?, NULL, NULL, NULL, NULL, NULL, NULL)`);

// 归一化标题：去空格/标点/大小写，用于跨源近似去重（见 autoInsert）。
function normTitle(s) {
return String(s || '').toLowerCase().replace(/[\s\p{P}]/gu, '');
}
const existingNorm = db.prepare('SELECT title FROM deals').all().map((r) => normTitle(r.title));

function autoInsert(candidates) {
let roundAdded = 0;
for (const d of candidates) {
// 论坛候选不自动入库：只进 candidates 文件，等 6 小时轮次核对官方领取页后再导入空间
if (!d.auto_insert) { skipped++; continue;}
let exists = null;
if (d.link) exists = db.prepare(`SELECT 1 FROM deals WHERE link =? LIMIT 1`).get(d.link);
if (!exists) exists = db.prepare(`SELECT 1 FROM deals WHERE title =? LIMIT 1`).get(d.title);
if (exists) { skipped++; continue;}
// 归一化标题去重：不同源同一羊毛标题常差几个字/空格（如福利吧 InstaBox 与小众软件
// InstaBox），精确标题 + 链接都查不到时再比归一化前后缀，命中也算重复。
const n = normTitle(d.title);
if (n.length >= 12 && existingNorm.some((e) => e && (e.startsWith(n) || n.startsWith(e)))) { skipped++; continue;}
const play = inferPlayTypes(`${d.title} ${d.benefit} ${d.conditions}`);
insert.run(d.title, d.platform, d.category, d.benefit, d.conditions, d.link, d.notes,
d.expiry_date, now, now, d.published_at?? null,
JSON.stringify(play), JSON.stringify(play));
existingNorm.push(n);
added++;
roundAdded++;
addedTitles.push(d.title);
}
return roundAdded;
}


// ---------- 空投多源解析工具（并自 GitHub 版 2026-11-09） ----------
// ---------- airdrops.io ----------
const ACTION_ZH = [
  [/^(telegram|t\.me)$/i, '加入官方电报群（Telegram）'],
  [/^(discord)$/i, '加入官方 Discord 服务器'],
  [/^(x|twitter|x\/twitter)$/i, '关注官方 X（推特）账号'],
  [/join (the )?(community|discord|telegram)/i, '加入官方社群（Discord / Telegram）'],
  [/follow .*x|follow on x|follow twitter/i, '关注官方 X（推特）账号'],
  [/retweet|repost|quote/i, '转发官方推文'],
  [/like|comment/i, '点赞并留言'],
  [/link wallet|connect wallet|connect/i, '连接钱包'],
  [/stake|staking/i, '质押代币'],
  [/deposit/i, '存入资产'],
  [/trade|swap/i, '做一笔交易（兑换）'],
  [/bridge/i, '跨链桥接资产'],
  [/refer|invite/i, '邀请好友赚推荐奖励'],
  [/leaderboard/i, '冲排行榜提高积分'],
  [/earn xp|xp/i, '做任务攒经验值'],
  [/badge|role/i, '领取身份徽章 / 角色'],
  [/claim/i, '领取空投'],
  [/mint/i, '铸造 NFT / 徽章'],
  [/testnet/i, '参与测试网交互'],
  [/hold/i, '持有代币满足快照'],
  [/vote|governance/i, '参与治理投票'],
  [/quiz|answer/i, '完成问答'],
  [/register|sign ?up|create account/i, '注册账号'],
  [/complete quests?/i, '完成平台任务（Quests）'],
  [/complete social tasks?/i, '完成社交任务（关注、转发等）'],
  [/fund wallet|deposit funds?/i, '给钱包充值（入金）'],
  [/sign ?in|log ?in/i, '登录平台账号'],
  [/create post|post about/i, '发布一条帖子'],
  [/play games?/i, '玩平台小游戏'],
  [/collect .*points/i, '收集平台积分'],
  [/mine /i, '挖矿攒积分 / 代币'],
  [/use the .+ platform/i, '使用该平台完成一次交互'],
  [/join .+ drop/i, '参加官方空投活动页'],
  [/quest/i, '完成平台任务（Quests）'],
];
function zhAction(raw) {
  for (const [re, zh] of ACTION_ZH) if (re.test(raw)) return zh;
  return `完成「${raw}」操作（详情见项目页）`;
}
function parseAirdropsIo(html) {
  // split 后每段开头还带着 article 的属性串，先切掉第一个 '>' 之后才是正文
  const arts = html.split('<article').slice(1).map((a) => a.slice(a.indexOf('>') + 1));
  const items = [];
  for (const a of arts) {
    const h = a.match(/<h\d[^>]*>([\s\S]*?)<\/h\d>/);
    if (!h) continue;
    const name = h[1].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim();
    if (!name || /latest airdrops/i.test(name)) continue;
    const link = a.match(/href="(https:\/\/airdrops\.io\/[a-z0-9-]+\/)"/i);
    if (!link || /\/(visit|blog|airdrop-alert)\//.test(link[1])) continue;
    const plain = a.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
    const am = plain.match(/Actions:\s*([^]*?)CLAIM AIRDROP/i);
    const actions = am ? am[1].split(/,|&/).map((x) => x.trim()).filter(Boolean).slice(0, 6) : [];
    const brief = plain.replace(/^[^A-Za-z\u4e00-\u9fff]{0,20}/, '').slice(0, 140);
    items.push({ name, url: link[1], actions, confirmed: /Confirmed/i.test(plain), ongoing: /Ongoing/i.test(plain), brief });
  }
  return items;
}

// ---------- Telegram 频道预览页 ----------
function unescapeText(s) {
  return s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#036;/g, '$').replace(/&#39;/g, "'");
}
function tgCleanText(body) {
  let t = body.replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, '');
  t = unescapeText(t);
  return t.replace(/\n{2,}/g, '\n').trim();
}
function parseTelegram(html) {
  const blocks = html.split('<div class="tgme_widget_message ');
  const items = [];
  for (const b of blocks.slice(1)) {
    const pid = b.match(/data-post="([^"]+)"/);
    if (!pid) continue;
    const m = b.match(/tgme_widget_message_text js-message_text" dir="auto">([\s\S]*?)<\/div>/);
    if (!m) continue;
    const ext = b.match(/href="(https?:\/\/(?!t\.me\/|telegram\.me\/)[^"]+)"/);
    items.push({ id: pid[1], text: tgCleanText(m[1]), extLink: ext ? ext[1] : null });
  }
  return items;
}

// 中文线报分类（按内容关键词，与服务端 recategorize 规则一致）
function classifyZh(text) {
  const rules = [
    [/空投/i, 'airdrop'], [/eSIM|esim/i, 'esim'],
    [/话费|流量|运营商|移动|联通|电信/i, 'telecom'],
    [/银行|工行|建行|农行|中行|信用卡/i, 'bank'],
    [/ChatGPT|GPT|Gemini|Claude|人工智能/i, 'ai'],
    [/云服务器|VPS|免费服务器|甲骨文|Oracle/i, 'cloud'],
    [/抽奖|免单|优惠券|红包|立减|满减|京东|淘宝|拼多多|美团|外卖/i, 'shopping'],
    [/脚本|插件|工具|接码/i, 'scripts'],
  ];
  for (const [re, cat] of rules) if (re.test(text)) return cat;
  return 'other';
}

function fetchTxt(url) {
  return fetch(url, { headers: { 'user-agent': UA, 'Accept-Language': 'en,zh;q=0.8' }, signal: AbortSignal.timeout(20000) })
    .then(async (r) => { if (!r.ok) throw new Error(`${url} HTTP ${r.status}`); return r.text(); });
}

// ---------- 第四步：空投多源（并自 GitHub 版 2026-11-09，解析/分类/中文动作翻译保留原逻辑） ----------
// 口径适配：TG 消息链接不进 link 字段，只进 notes；link 只放消息里的项目外链（没有则 null）。
async function fetchAirdropDeals() {
  const deals = [];
  const seen = new Set();
  const add = (d) => {
    const key = d.link || d.title;
    if (d && key && !seen.has(key)) { seen.add(key); deals.push({ ...d, auto_insert: false }); return 1; }
    return 0;
  };
  const summary = [];

  // 1) airdrops.io（9 个页面）
  const ioPages = [
    'https://airdrops.io/latest/', 'https://airdrops.io/latest/page/2/', 'https://airdrops.io/latest/page/3/',
    'https://airdrops.io/latest/page/4/', 'https://airdrops.io/latest/page/5/',
    'https://airdrops.io/confirmed/', 'https://airdrops.io/telegram/', 'https://airdrops.io/hot/', 'https://airdrops.io/testnet/',
  ];
  let ioOk = 0, ioFetched = 0, ioPassed = 0;
  await Promise.allSettled(ioPages.map(async (u) => {
    const items = parseAirdropsIo(await fetchTxt(u));
    if (items.length) ioOk++;
    ioFetched += items.length;
    for (const it of items) {
      ioPassed += add({
        title: `空投 ${it.name}${it.confirmed ? '（已确认）' : it.ongoing ? '（进行中）' : ''}`,
        platform: `${it.name} / airdrops.io`,
        category: 'airdrop', status: 'todo',
        benefit: it.brief || (it.confirmed ? '官方已确认的空投活动' : 'airdrops.io 收录的空投活动'),
        conditions: it.actions.length ? it.actions.map(zhAction).join('；') : '打开活动页按提示完成任务',
        link: it.url, expiry_date: null, tags: ['airdrops.io'],
        notes: '来源：airdrops.io 活动页',
      });
    }
  }));
  summary.push(`airdrops.io ${ioOk}/9 页`);
  perSourceAirdrop.push({ id: 'airdrops-io', fetched: ioFetched, passed: ioPassed });

  // 2) Telegram 空投频道
  const AIRDROP_KW = /airdrop|claim|confirmed|reward|points|testnet|tge|snapshot|air drop|空投/i;
  const tgChannels = ['airdrops_io', 'airdropalertcom'];
  let tgOk = 0, tgFetched = 0, tgPassed = 0;
  await Promise.allSettled(tgChannels.map(async (ch) => {
    const msgs = parseTelegram(await fetchTxt(`https://t.me/s/${ch}`));
    tgFetched += msgs.length;
    const kept = msgs.filter((m) => m.text.length >= 40 && AIRDROP_KW.test(m.text));
    if (kept.length) tgOk++;
    for (const m of kept) {
      const first = m.text.split('\n')[0].replace(/\s+/g, ' ').trim().slice(0, 60);
      tgPassed += add({
        title: `空投速报：${first}`,
        platform: `Telegram @${ch}`,
        category: 'airdrop', status: 'todo',
        benefit: m.text.slice(0, 300),
        conditions: m.extLink ? `打开消息中的项目链接参与：${m.extLink}` : '打开消息查看参与方式',
        link: m.extLink || null, expiry_date: null, tags: ['telegram', ch],
        notes: `来源：Telegram @${ch} https://t.me/${m.id}`,
      });
    }
  }));
  summary.push(`电报空投频道 ${tgOk}/2`);
  perSourceAirdrop.push({ id: 'tg-airdrop', fetched: tgFetched, passed: tgPassed });

  // 3) 赚客吧中文线报频道
  const ZK_KW = /http|#小程序|#公众号|红包|优惠券|立减|免单|抽奖|羊毛|白嫖|活动|领取|注册/;
  try {
    const msgs = parseTelegram(await fetchTxt('https://t.me/s/zuanke8'));
    const kept = msgs.filter((m) => m.text.length >= 20 && ZK_KW.test(m.text));
    summary.push(`赚客吧 ${kept.length}/${msgs.length} 条`);
    let zkPassed = 0;
    for (const m of kept) {
      const first = m.text.split('\n')[0].replace(/\s+/g, ' ').trim().slice(0, 60);
      zkPassed += add({
        title: `线报：${first}`,
        platform: 'Telegram @zuanke8',
        category: classifyZh(m.text), status: 'todo',
        benefit: m.text.slice(0, 300),
        conditions: m.extLink ? `打开链接参与：${m.extLink}` : '按线报内容操作（详见消息）',
        link: m.extLink || null, expiry_date: null, tags: ['telegram', 'zuanke8'],
        notes: `来源：Telegram @zuanke8 https://t.me/${m.id}`,
      });
    }
    perSourceAirdrop.push({ id: 'tg-zuanke8', fetched: msgs.length, passed: zkPassed });
  } catch (e) {
    summary.push(`赚客吧失败(${String(e?.message || e).slice(0, 40)})`);
    perSourceAirdrop.push({ id: 'tg-zuanke8', fetched: 0, passed: 0, error: String(e?.message || e).slice(0, 120) });
  }

  return { deals, summary };
}

async function stepAirdrop() {
  const { deals, summary } = await fetchAirdropDeals();
  console.log(`[空投多源] 抓取汇总：${summary.join('，')}，去重后待入库 ${deals.length} 条`);
  for (const s of perSourceAirdrop) console.log(` [Airdrop] ${s.id}: 拉到 ${s.fetched} 条，通过筛选 ${s.passed} 条${s.error ? `，失败：${s.error}` : ''}`);
  if (!deals.length) return { candidates: 0, added: 0, note: `空投多源：${summary.join('，')}，无待入库条目` };
  try {
    const resp = await fetch(`http://127.0.0.1:${PORT}/api/saveDiscoveredDeals`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ deals }),
      signal: AbortSignal.timeout(5000),
    });
    const data = await resp.json();
    if (!resp.ok || data.ok === false) throw new Error('saveDiscoveredDeals HTTP ' + resp.status + ' ' + JSON.stringify(data).slice(0, 200));
    const apiAdded = Number(data.added ?? 0);
    const apiSkipped = Number(data.skipped ?? 0);
    added += apiAdded;
    skipped += apiSkipped;
    console.log(`[空投多源] 服务端入库 ${apiAdded} 条，跳过重复 ${apiSkipped} 条`);
    return { candidates: deals.length, added: apiAdded, note: `空投多源：${summary.join('，')}，服务端入库 ${apiAdded}、跳过 ${apiSkipped}` };
  } catch (e) {
    // 服务端不在（本地 cron 独立跑时常见）或入库失败：写候选文件等核对，不算整轮失败
    writeCandidates('airdrop-candidates.json', deals, perSourceAirdrop);
    console.log(`[空投多源] 服务端入库不可用（${String(e?.message || e).slice(0, 120)}），${deals.length} 条已写 data/airdrop-candidates.json，等核对后导入`);
    return { candidates: deals.length, added: 0, note: `空投多源：${summary.join('，')}，服务端不在，${deals.length} 条写 data/airdrop-candidates.json` };
  }
}

// ---------- 四步主流程：每步失败隔离，结尾统一更新 discovery_runs 一次 ----------
const stepNotes = [];
let stepFailures = 0;
let totalCandidates = 0;

async function runStep(name, fn) {
  try {
    const r = await fn();
    totalCandidates += r.candidates || 0;
    stepNotes.push(r.note);
    return r;
  } catch (e) {
    stepFailures++;
    console.error(`[${name}] 本步失败（不影响其他步）：`, String(e?.message || e));
    stepNotes.push(`${name}失败：${String(e?.message || e).slice(0, 160)}`);
    return { candidates: 0, added: 0 };
  }
}

await runStep('PerkRadar', async () => {
  const perk = await fetchPerkRadar();
  perSourcePerk.push(...perk.perSource);
  writeCandidates('perkradar-candidates.json', perk.candidates, perk.perSource);
  const perkAdded = autoInsert(perk.candidates);
  console.log(`PerkRadar 拉取完成：候选 ${perk.candidates.length} 条，本地库新增 ${perkAdded} 条`);
  for (const s of perk.perSource) console.log(` [PerkRadar] ${s.id}: 拉到 ${s.fetched} 条，通过筛选 ${s.passed} 条${s.error ? `，失败：${s.error}` : ''}`);
  return { candidates: perk.candidates.length, added: perkAdded,
    note: `PerkRadar 7 源：${perSourcePerk.map((s) => `${s.id} ${s.passed}/${s.fetched}${s.error ? '(失败)' : ''}`).join(', ')}` };
});

await runStep('Freebie Radar', async () => {
  const freebie = await fetchFreebieRadar();
  perSourceFreebie.push(...freebie.perSource);
  writeCandidates('freebie-radar-candidates.json', freebie.candidates, freebie.perSource);
  const freebieAdded = autoInsert(freebie.candidates);
  console.log(`Freebie Radar 拉取完成：候选 ${freebie.candidates.length} 条，本地库新增 ${freebieAdded} 条`);
  for (const s of freebie.perSource) console.log(` [FreebieRadar] ${s.id}: 拉到 ${s.fetched} 条，通过筛选 ${s.passed} 条${s.error ? `，失败：${s.error}` : ''}`);
  return { candidates: freebie.candidates.length, added: freebieAdded,
    note: `Freebie Radar 12 源：${perSourceFreebie.map((s) => `${s.id} ${s.passed}/${s.fetched}${s.error ? '(失败)' : ''}`).join(', ')}` };
});

await runStep('免Key源', async () => {
  // 全部 auto_insert=false，只写候选文件等核对官方领取页，不直接入库。
  const keyless = await fetchKeylessSources();
  perSourceKeyless.push(...keyless.perSource);
  writeCandidates('keyless-candidates.json', keyless.candidates, keyless.perSource);
  const keylessAdded = autoInsert(keyless.candidates);
  console.log(`免Key源拉取完成：候选 ${keyless.candidates.length} 条，本地库新增 ${keylessAdded} 条`);
  for (const s of keyless.perSource) console.log(` [Keyless] ${s.id}: 拉到 ${s.fetched} 条，通过筛选 ${s.passed} 条${s.error ? `，失败：${s.error}` : ''}`);
  return { candidates: keyless.candidates.length, added: keylessAdded,
    note: `免Key源 4 源：${perSourceKeyless.map((s) => `${s.id} ${s.passed}/${s.fetched}${s.error ? '(失败)' : ''}`).join(', ')}` };
});

await runStep('空投多源', stepAirdrop);

console.log(`发现完成：四步合计候选 ${totalCandidates} 条，新增 ${added} 条，跳过 ${skipped} 条，失败步数 ${stepFailures}`);

if (runId) {
  db.prepare(`UPDATE discovery_runs SET status = 'done', finished_at = ?, added = ?, skipped = ?,
  note = ? WHERE id = ?`).run(now, added, skipped,
  `${stepNotes.join('；')}；候选写 data/perkradar-candidates.json、data/freebie-radar-candidates.json、data/keyless-candidates.json（服务端不在时另有 data/airdrop-candidates.json）`,
  runId);
  console.log(`discovery run ${runId} 已标记为 done（added ${added}, skipped ${skipped}）。`);
} else {
  console.log('没有正在运行的发现轮次，无需更新。');
}
process.exit(stepFailures === 4 ? 1 : 0);
