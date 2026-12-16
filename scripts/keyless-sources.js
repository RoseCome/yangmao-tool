// 免 Key 线报源拉取 · 零外部依赖（Node 20+ 原生 fetch）
// 2026-12-16 用户提供 11 组白嫖渠道，逐个实查后只接真免登录免 Key、且与
// “只收免费/白嫖”口径相合的 4 个 feed；其余（需注册拿 Key、购物比价类、
// 条款禁止灌入其他优惠站、需安装的工具）只登记在 data/source-registry.json，
// 不硬塞进发现流。已集成的 freebie-radar / LINUX DO 不在这里重复拉。
// 接入的 4 源（均 2026-12-16 实测 200、免登录免 Key）：
// - v2ex-free：V2EX 官方 JSON，free（免费赠送）节点。现有 perkradar 拉的是
// promotions 推广 RSS，这是另一个节点，不重复。
// - xianbao：线报酷 REST /api/v1/search，公共版免登录（响应头限额 60 次/分，
// 本脚本每轮只发 2 次）。页面宣称的 30 个 MCP 工具 = 公共 12 + 登录个人版 18，
// 这里只用公共 REST，不登录、不碰个人版令牌。
// - icb-radar：羊毛雷达 icb.qd.je /api.php JSON（10 分类，CORS 全开，未公布限额）。
// 它本身聚合线报酷/什么值得买/0818团，与 xianbao 重叠，靠跨源标题去重兜底。
// - tg-baipiaotg：Telegram 公开频道网页版 t.me/s/baipiaotg 的 HTML 预览解析，
// 每页约 20 条，多为论坛帖搬运，噪音大（共享代理凭据、账号转让等），
// 靠额外排除规则过滤。
// 关键口径（沿用既定规则）：
// - 只收免费/白嫖 + 0 元/0.01 撸：标题筛选复用 freebie-radar 的 isFreeOffer，
// 价格字段 > 0.01 元的一律不要，普通购物优惠不收。
// - 抽奖要收（用户 2026-11-15），标题加抽奖前缀、notes 注明凭运气不保证。
// - 全部 auto_insert=false：这 4 源都是论坛/聚合/搬运，链接不进 link 字段，
// 只进 notes（原帖地址），等 6 小时轮次核对官方领取页后再导入空间。
// - 只收 7 天内发布的；单个源失败不影响其他源；不编造条目，不提交注册，
// 不填任何个人信息。
// 本文件不写库：返回 { candidates, perSource}，由 discover.js 写候选文件。
import { isFreeOffer, inferCategory, isLottery} from './freebie-radar.js';

export const SOURCES = [
{ id: 'v2ex-free', name: 'V2EX 免费赠送', kind: 'v2ex-json',
url: 'https://www.v2ex.com/api/topics/show.json?node_name=free'},
{ id: 'xianbao', name: '线报酷', kind: 'xianbao-search',
url: 'https://new.xianbao.fun/api/v1/search'},
{ id: 'icb-radar', name: '羊毛雷达', kind: 'icb-json',
url: 'http://icb.qd.je/api.php?action=deals&format=json'},
{ id: 'tg-baipiaotg', name: 'Telegram 白嫖推送', kind: 'tg-html',
url: 'https://t.me/s/baipiaotg'},
];

// 这几源特有的噪音：共享代理/住宅 IP 凭据、账号买卖转让、学生付费优惠等，
// 不是正规免费领取，一律排除（freebie-radar 的通用排除表覆盖不到小写 ip 等写法）。
const EXTRA_EXCLUDE_RE = /住宅\s*ip|静态\s*ip|代理\s*(ip|服务)|共享账号|账号转让|转让|出售|卖号|收号|求购|付费账号|学生优惠|共享密钥|密钥分享|^收[一个张份]|求收|不懂就问|疑问|多少出/i;

function strip(s) {
return String(s || '').replace(/<[^>]+>/g, ' ')
.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ')
.replace(/\s+/g, ' ').trim();
}

async function fetchJson(url, timeoutMs = 20000) {
const res = await fetch(url, {
headers: { 'User-Agent': 'Mozilla/5.0 (compatible; yangmao-tool/1.0)'},
signal: AbortSignal.timeout(timeoutMs),
});
if (!res.ok) throw new Error(`HTTP ${res.status}`);
return res.json();
}

async function fetchText(url, timeoutMs = 20000) {
const res = await fetch(url, {
headers: { 'User-Agent': 'Mozilla/5.0 (compatible; yangmao-tool/1.0)'},
signal: AbortSignal.timeout(timeoutMs),
});
if (!res.ok) throw new Error(`HTTP ${res.status}`);
return res.text();
}

// 各源统一成 { title, summary, url, publishedAt(ms|null), price(元|null),
// categoryHint, titleOnly}，再走同一套筛选。
async function fetchV2exFree() {
const arr = await fetchJson(SOURCES[0].url);
if (!Array.isArray(arr)) return [];
return arr.map((t) => ({
title: strip(t.title),
summary: strip(t.content).slice(0, 160),
url: t.url || null,
publishedAt: t.created? t.created * 1000: null,
price: null,
categoryHint: null,
titleOnly: false,
})).filter((it) => it.title);
}

async function fetchXianbao() {
// 关键词检索 + 7 天时间窗；价格区间参数只覆盖微博/好单频道，不用，
// 靠标题筛选 + price 字段过滤购物单。每轮 2 次请求，远低于 60 次/分限额。
const since = Math.floor((Date.now() - 7 * 24 * 3600 * 1000) / 1000);
const out = [];
for (const q of ['免费', '白嫖']) {
const j = await fetchJson(`${SOURCES[1].url}?q=${encodeURIComponent(q)}&limit=50&since=${since}`);
for (const it of j?.data?.items || []) {
out.push({
title: strip(it.title),
summary: '',
url: it.url || null,
publishedAt: it.published_at? it.published_at * 1000: null,
price: typeof it.price === 'number'? it.price: null,
categoryHint: null,
// 检索是全文匹配，简介蹭“免费”的购物单很多：免费信号必须在标题里。
titleOnly: true,
});
}
}
return out.filter((it) => it.title);
}

async function fetchIcbRadar() {
// 两路：关键词“免费” + 免费实物分类。deals 接口偶有慢响应（实测一次
// 20 秒超时、之后约 0.3~0.5 秒），超时放宽到 30 秒，失败只丢这一源。
const out = [];
const queries = [
`${SOURCES[2].url}&limit=100&q=${encodeURIComponent('免费')}`,
`${SOURCES[2].url}&limit=30&cat=free`,
];
for (const url of queries) {
const j = await fetchJson(url, 30000);
for (const it of j?.items || []) {
const price = it.price === '' || it.price == null? null: Number.parseFloat(it.price);
out.push({
title: strip(it.title),
summary: strip(it.content).slice(0, 160),
url: it.url || null,
publishedAt: it.published_at? it.published_at * 1000: null,
price: Number.isFinite(price)? price: null,
categoryHint: it.category?.slug || null,
titleOnly: false,
});
}
}
return out.filter((it) => it.title);
}

function parseTgHtml(html) {
const out = [];
// 每条消息一个 tgme_widget_message_wrap 块；块内取 data-post（频道/消息号）、
// datetime、正文。结构是 Telegram 公开预览页的固定标记，变了就整源失败，
// 不影响其他源（perSource 会报 fetched 0）。
for (const block of html.split('tgme_widget_message_wrap').slice(1)) {
const post = (block.match(/data-post="([^"]+)"/) || [])[1] || null;
const dt = (block.match(/<time[^>]+datetime="([^"]+)"/) || [])[1] || null;
const textHtml = (block.match(/tgme_widget_message_text[^>]*>([\s\S]*?)<\/div>/) || [])[1] || '';
const origLink = (textHtml.match(/href="(https?:\/\/[^"]+)"/) || [])[1] || null;
let title = strip(textHtml.replace(/<br\s*\/?>/gi, ' '));
// 标题去掉裸链接本身，剩下的才是线报标题；太长截断到一句。
if (origLink) title = title.replace(origLink, '').trim();
title = title.replace(/\s*https?:\/\/\S+\s*$/, '').trim();
if (!title) continue;
out.push({
title: title.slice(0, 120),
summary: '',
url: post? `https://t.me/${post}`: 'https://t.me/s/baipiaotg',
origLink,
publishedAt: dt? Date.parse(dt) || null: null,
price: null,
categoryHint: null,
titleOnly: false,
});
}
return out;
}

async function fetchTgBaipiaotg() {
return parseTgHtml(await fetchText(SOURCES[3].url));
}

const FETCHERS = {
'v2ex-free': fetchV2exFree,
'xianbao': fetchXianbao,
'icb-radar': fetchIcbRadar,
'tg-baipiaotg': fetchTgBaipiaotg,
};

function categoryOf(it, sourceId) {
if (it.categoryHint === 'bank') return 'bank';
if (it.categoryHint === 'phone') return 'telecom';
if (/话费|流量卡|运营商|移动|联通|电信/.test(it.title)) return 'telecom';
if (/会员|音乐|影视|看剧/.test(it.title)) return 'other';
return inferCategory(it.title, sourceId);
}

function normTitle(s) {
return String(s || '').toLowerCase().replace(/[\s\p{P}]/gu, '');
}

// 拉全部 4 个免 Key 源，返回 { candidates, perSource}；单个源失败不影响其他源。
// 跨源按归一化标题去重（羊毛雷达聚合线报酷、TG 搬运论坛帖，重复很多），
// perSource.passed 是该源实际贡献的候选数。
export async function fetchKeylessSources() {
const candidates = [];
const perSource = [];
const now = Date.now();
const sevenDays = 7 * 24 * 3600 * 1000;
const seen = new Set();
for (const src of SOURCES) {
let raw = [];
let error = null;
try {
raw = await FETCHERS[src.id]();
} catch (e) {
error = String(e?.message || e);
}
let passed = 0;
for (const it of raw) {
if (it.publishedAt && now - it.publishedAt > sevenDays) continue;
if (it.price!= null && it.price > 0.01) continue;
if (EXTRA_EXCLUDE_RE.test(it.title)) continue;
const lottery = isLottery(it.title, it.summary);
// 抽奖参加免费（用户口径）：标题只有“抽奖”没写免费的也算免费信号。
// 免费实物分类同理，分类本身就是免费信号。
let summary = it.summary;
if (lottery) summary += ' 免费抽奖';
// 免费实物分类只作取数池，不作免费信号：该分类里混有领券购物单，
// 仍须标题/正文自带免费或抽奖信号才通过。
if (!isFreeOffer(it.title, summary, it.titleOnly)) continue;
const n = normTitle(it.title);
if (n && seen.has(n)) continue;
if (n) seen.add(n);
passed++;
const lotteryNote = lottery? '抽奖：凭运气，中奖不保证；': '';
candidates.push({
title: (lottery && !it.title.startsWith('\u3010\u62bd\u5956\u3011')? '\u3010\u62bd\u5956\u3011' + it.title: it.title).slice(0, 300),
platform: src.name,
category: categoryOf(it, src.id),
benefit: lottery
? '抽奖：免费参加，凭运气，中奖不保证；以官方页面为准'
: (it.summary || '免费 / 白嫖（见标题），以原文为准'),
conditions: `${lotteryNote}论坛/聚合帖：点开原帖找官方领取入口，以官方页面为准`,
link: null,
notes: `来源：免Key源 / ${src.name}；原帖：${it.url || src.url}${it.origLink? `；搬运自：${it.origLink}`: ''}；${lotteryNote}仅标题筛选通过，未逐条人工核实官方领取页。`,
expiry_date: null,
published_at: it.publishedAt || null,
source_id: src.id,
auto_insert: false,
});
}
perSource.push({ id: src.id, name: src.name, fetched: raw.length, passed, error});
}
return { candidates, perSource};
}
