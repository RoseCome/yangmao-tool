// Freebie Radar 来源拉取 · 零外部依赖（Node 20+ 原生 fetch）
// 来源：ZiChuanLan/freebie-radar（MIT）docs/data-sources.md 2026-11-10/11 实测过的源，
// 经 @grgerwcwetwet 2026-11-14 的帖子介绍，用户 2026-11-15 要求接进羊毛空间。
// 只做“拉取 + 标题筛选”，不编造条目，不提交注册，不填任何个人信息。
// 与 PerkRadar 的分工（避免重复拉同一源）：
// - 不拉 PerkRadar 已有的 7 源（LINUX DO / V2EX / Epic / NodeSeek / 小众软件 / 果核剥壳 / 异次元）。
// - 只拉新增源：福利吧、52pojie、GamerPower、Reddit 免费类、Slickdeals、HeyItsFree、
// Keylol、GiveawayOfTheDay、什么值得买。
// 关键口径（用户 2026-11-15 定稿）：
// - 只收免费/白嫖：标题必须含免费信号，且不得含付费/折扣/推广/试用/拼车/二手/新闻信号。
// - 抽奖要收（用户明确：抽奖参加免费，也是一种白嫖）。抽奖条目在 notes 里写明
// “抽奖：凭运气，中奖不保证”，conditions 里同样注明，与直接领取区分开。
// - 论坛类源（52pojie / Reddit / Keylol）：帖链接不进 link 字段，只进 notes
// （原帖地址），link=null，供 6 小时轮次核对官方领取页后再补官方链接。
// - 只收 7 天内发布的（有发布时间的才判断；无发布时间的保留，由去重兜底）。
// - Reddit 极易 429：串行拉取，每路间隔 3 秒，单源失败不影响其他源。
// - Telegram 频道不拉：Freebie Radar 文档自述缺真实频道清单（blocked），无源可拉。
// - 知乎/小红书/小黑盒不拉：需登录态 + 签名，无法匿名拉取。
// - Steam 免费不拉：HTML 抓取脆弱，Freebie Radar 实测当前仅 1 条 100% off，性价比低。
// 本文件不写库：返回候选数组，由 discover.js 去重入库、写 candidates 文件。
export const SOURCES = [
{ id: 'fuliba', name: '福利吧', kind: 'rss', forum: false,
url: 'https://fuliba.net/feed'},
{ id: 'wupojie', name: '52pojie 吾爱破解', kind: 'rss-gbk', forum: true,
url: 'https://www.52pojie.cn/forum.php?mod=rss'},
{ id: 'gamerpower', name: 'GamerPower 免费游戏', kind: 'gamerpower', forum: false,
url: 'https://www.gamerpower.com/api/giveaways?type=game'},
{ id: 'reddit-freegames', name: 'Reddit FreeGameFindings', kind: 'rss', forum: true, reddit: true,
url: 'https://www.reddit.com/r/FreeGameFindings/hot.rss'},
{ id: 'reddit-efreebies', name: 'Reddit efreebies', kind: 'rss', forum: true, reddit: true,
url: 'https://www.reddit.com/r/efreebies/hot.rss'},
{ id: 'reddit-freebies', name: 'Reddit freebies', kind: 'rss', forum: true, reddit: true,
url: 'https://www.reddit.com/r/freebies/hot.rss'},
{ id: 'reddit-apphookup', name: 'Reddit AppHookup', kind: 'rss', forum: true, reddit: true,
url: 'https://www.reddit.com/r/AppHookup/hot.rss'},
{ id: 'reddit-freeebooks', name: 'Reddit freeebooks', kind: 'rss', forum: true, reddit: true,
url: 'https://www.reddit.com/r/freeebooks/hot.rss'},
{ id: 'heyitsfree', name: 'HeyItsFree', kind: 'rss', forum: false,
url: 'https://heyitsfree.net/feed'},
{ id: 'keylol', name: 'Keylol 其乐', kind: 'rss', forum: true,
url: 'https://keylol.com/forum.php?mod=rss'},
// 官网 /feed/ 302 跳到 FeedBurner 且 15 秒超时，改用跳转目标（curl 实测 200，10 条）
{ id: 'giveawayoftheday', name: 'Giveaway of the Day', kind: 'rss', forum: false, freeSite: true,
url: 'https://feeds.feedburner.com/giveawayoftheday/feed'},
{ id: 'smzdm', name: '什么值得买', kind: 'rss', forum: false,
url: 'https://www.smzdm.com/rss/'},
];

const FREE_RE = /免费|白嫖|限免|0元|免费领|免费送|免费额度|永久免费|免费用|免费玩|免费下载|免费获取|不要钱|免费注册|免费体验|free/i;
// 抽奖不在排除列表里（用户 2026-11-15：抽奖要收）；试用/推广/拼车/二手/新闻/折扣仍排除。
const EXCLUDE_RE = /折扣|打折|低至|立减|优惠|年卡|充值|购买|付费|试用|试玩|修改版|破解|绿色精简|激活|盗版|移植|求助|吵架|收[^，。]{0,3}$|拼.{0,2}车|想拼|求.{0,4}推荐|推荐.{0,4}哪个|现在推荐|我想|为什么|怎么办|掉了吗|你们的|有人吗|怎么选|选哪个|求大佬|求推荐|中转站|号池|住宅\s*IP|住宅IP|代理服务|流量放送|IP流量|防封防降智|满血中转|推广|引流|广告|二手|出.{0,2}售|转让|评测|教程|资讯|新闻|开箱|上手/;
const PRICE_RE = /[1-9]\d*\s*元|¥\s*[1-9]|￥\s*[1-9]|\$\s*[1-9]/;
const QUESTION_RE = /[?？]\s*$/;
const LOTTERY_RE = /抽奖|抽取|随机抽|开奖|中奖|抽\d+名|抽\d+位/;

export function isFreeOffer(title, summary = '', titleOnly = false) {
const t = String(title || '').trim();
if (t.length < 4 || t.length > 300) return false;
if (titleOnly?!FREE_RE.test(t): (!FREE_RE.test(t) &&!FREE_RE.test(summary))) return false;
if (EXCLUDE_RE.test(t)) return false;
if (QUESTION_RE.test(t)) return false;
if (PRICE_RE.test(t) &&!/0\s*元/.test(t)) return false;
return true;
}

export function isLottery(title, summary = '') {
return LOTTERY_RE.test(`${title || ''} ${summary || ''}`);
}

export function inferCategory(title, sourceId) {
const t = String(title || '');
if (sourceId === 'gamerpower' || sourceId.startsWith('reddit-freegames')) return 'game';
if (sourceId.startsWith('reddit-freeebooks')) return 'other';
if (/eSIM|esim/i.test(t)) return 'esim';
if (/Claude|GPT|Gemini|DeepSeek|大模型|AI|模型|Codex|Cursor|ChatGPT/i.test(t)) return 'ai';
if (/VPS|云|服务器|Oracle|甲骨文|免费号/i.test(t)) return 'cloud';
if (/银行|开户|立减金|返现|信用卡|储蓄卡/i.test(t)) return 'bank';
if (/开源|工具|软件|插件|终端|编辑器|浏览器|App|应用/i.test(t)) return 'scripts';
if (/游戏|领游戏|免费玩/i.test(t)) return 'game';
return 'other';
}

function strip(s) {
return String(s || '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<')
.replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
.replace(/&#x([0-9a-fA-F]+);/g, (_, h) => { try { return String.fromCodePoint(parseInt(h, 16)); } catch { return ''; } })
.replace(/&#(\d+);/g, (_, d) => { try { return String.fromCodePoint(Number(d)); } catch { return ''; } })
.replace(/&nbsp;/g, ' ').trim();
}
function parseDate(v) {
if (!v) return null;
const d = new Date(String(v).trim());
return Number.isNaN(d.getTime())? null: d.getTime();
}
function parseXmlItems(txt) {
const items = [];
for (const m of txt.matchAll(/<(?:item|entry)>([\s\S]*?)<\/(?:item|entry)>/g)) {
const b = m[1];
const title = strip((b.match(/<title[^>]*>([\s\S]*?)<\/title>/) || [])[1] || '');
const link = strip((b.match(/<link[^>]*href="([^"]+)"/) || b.match(/<link>([\s\S]*?)<\/link>/) || [])[1] || '')
.replace(/#reply\d+$/, '');
const desc = strip((b.match(/<(?:description|summary|content)[^>]*>([\s\S]*?)<\/(?:description|summary|content)>/) || [])[1] || '').slice(0, 160);
const date = parseDate((b.match(/<(?:pubDate|published|updated)>([\s\S]*?)<\/(?:pubDate|published|updated)>/) || [])[1] || '');
if (title) items.push({ title, link: link || null, summary: desc, publishedAt: date});
}
return items;
}
function parseGamerPower(arr) {
const out = [];
if (!Array.isArray(arr)) return out;
for (const g of arr) {
if (String(g?.status || '').toLowerCase()!== 'active') continue;
const title = strip(g.title || '');
if (!title) continue;
out.push({
title: `免费领游戏 ${title}`,
link: g.open_giveaway_url || g.gamerpower_url || null,
summary: strip(g.description || '').slice(0, 160),
publishedAt: parseDate(g.published_date),
expiresAt: g.end_date? String(g.end_date).slice(0, 10): null,
worth: g.worth? String(g.worth): null,
sourceUrl: g.gamerpower_url || null,
});
}
return out;
}

async function fetchText(url, isGbk = false) {
const res = await fetch(url, {
headers: {
'User-Agent': 'Mozilla/5.0 (compatible; yangmao-tool/1.0)',
Accept: 'application/rss+xml, application/xml, text/xml, */*',
},
signal: AbortSignal.timeout(15000),
});
if (!res.ok) throw new Error(`HTTP ${res.status}`);
if (!isGbk) return await res.text();
// 52pojie 返回 GBK 编码：优先用 GBK 解码，解不出再回退 UTF-8。
const buf = Buffer.from(await res.arrayBuffer());
try {
return new TextDecoder('gbk').decode(buf);
} catch {
return buf.toString('utf8');
}
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// 拉全部 12 个源，返回 { candidates, perSource}；单个源失败不影响其他源。
// Reddit 各路串行、间隔 3 秒（Reddit 同 IP 连抓极易 429）。
export async function fetchFreebieRadar() {
const candidates = [];
const perSource = [];
const now = Date.now();
const sevenDays = 7 * 24 * 3600 * 1000;
for (const src of SOURCES) {
let raw = [];
let error = null;
try {
if (src.reddit) await sleep(3000);
if (src.kind === 'gamerpower') {
const res = await fetch(src.url, {
headers: { 'User-Agent': 'Mozilla/5.0 (compatible; yangmao-tool/1.0)'},
signal: AbortSignal.timeout(15000),
});
if (!res.ok) throw new Error(`HTTP ${res.status}`);
raw = parseGamerPower(await res.json());
} else {
raw = parseXmlItems(await fetchText(src.url, src.kind === 'rss-gbk'));
}
} catch (e) {
error = String(e?.message || e);
}
let passed = 0;
for (const it of raw) {
// Giveaway of the Day 是日供、只当天有效（2026-11-15 核对：同批 11 月 8–13 日的 6 个软件已过期，只剩当天的 OnlineTV 20）：
// 只收 1 天内的，7 天口径会把过期日供误当新货入库。
const maxAge = src.id === 'giveawayoftheday' ? 1 * 24 * 3600 * 1000 : sevenDays;
if (it.publishedAt && now - it.publishedAt > maxAge) continue;
// 非论坛的博客/软件站：免费信号必须在标题里，不能靠简介蹭进来。
// 什么值得买尤其严格：多为评测资讯，无免费信号的标题一律不要。
const titleOnly =!src.forum;
// 专做免费的站（Giveaway of the Day 每天一款正版软件限免）不用再验标题含免费信号。
if (!src.freeSite && !isFreeOffer(it.title, it.summary, titleOnly)) continue;
passed++;
const lottery = isLottery(it.title, it.summary);
const forum = src.forum;
// 只有 GamerPower、专做免费的站和非论坛站标题明确写限免/免费领/永久免费/白嫖的才自动入库；
// 论坛帖一律只进候选文件，等 6 小时轮次核对官方领取页后再导入空间。
const autoInsert = src.id === 'gamerpower' || src.freeSite || (!forum && /限免|免费领|永久免费|白嫖/.test(it.title));
const lotteryNote = lottery? '抽奖：凭运气，中奖不保证；': '';
// Giveaway of the Day 的英文标题加中文前缀，空间里一眼能看懂。
const displayTitle = src.id === 'giveawayoftheday' ? '免费领软件 ' + it.title : it.title;
candidates.push({
title: (lottery ? '【抽奖】' + displayTitle : displayTitle).slice(0, 300),
platform: src.name,
category: inferCategory(it.title, src.id),
benefit: it.worth
? `${it.summary || '免费游戏（见标题），以原文为准'}（原价 ${it.worth}）`
: (lottery
? '抽奖：免费参加，凭运气，中奖不保证；以官方页面为准'
: (it.summary || '免费 / 白嫖（见标题），以原文为准')),
conditions: forum
? `${lotteryNote}论坛帖：点开原帖找官方领取入口，以官方页面为准`
: (lottery
? '抽奖：免费参加，凭运气，中奖不保证；见原文链接，以官方页面为准'
: '见原文链接，以官方页面为准'),
link: forum? null: (it.link || null),
notes: `来源：Freebie Radar / ${src.name}${forum && it.link? `；原帖：${it.link}`: ''}${it.sourceUrl? `；聚合页：${it.sourceUrl}`: ''}；${lotteryNote}仅标题筛选通过，未逐条人工核实官方领取页。`,
expiry_date: it.expiresAt || null,
published_at: it.publishedAt || null,
source_id: src.id,
auto_insert: autoInsert,
});
}
perSource.push({ id: src.id, name: src.name, fetched: raw.length, passed, error});
}
return { candidates, perSource};
}
