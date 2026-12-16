// PerkRadar 来源拉取 · 零外部依赖（Node 20+ 原生 fetch）
// 来源：luobinger/PerkRadar（MIT）src/lib/source-defs.ts 的 7 个固定公开源，
// 经 @kazegogogo 2026-11-10 的帖子介绍，用户 2026-11-12 要求接进羊毛空间。
// 只做“拉取 + 标题筛选”，不编造条目，不提交注册，不填任何个人信息。
// 关键口径（沿用 yangmao 既定规则）：
//  - 只收免费/白嫖：标题必须含免费信号，且不得含付费/折扣/提问/闲聊信号。
//  - 论坛源（LINUX DO / V2EX / NodeSeek）：论坛帖链接不进 link 字段，
//    只进 notes（原帖地址），link 留空或只填从帖子标题无法确认的官方页——
//    本脚本不逐帖抓正文找官方链接（Jina 正文噪音大、不可靠），
//    所以论坛候选一律 link=null，notes 写明来源和原帖，供 6 小时轮次人工/代理核对后再补官方链接。
//  - GhXi 等“修改版/破解”一律排除：不是正规免费。
//  - Epic 只收 discountPrice=0 且 originalPrice>0 且当前在促销期内的游戏。
//  - 只收 7 天内发布的（有发布时间的才判断；无发布时间的保留，由去重兜底）。
//  - 本文件不写库：返回候选数组，由 discover.js 去重入库、写 candidates 文件。
export const SOURCES = [
  { id: 'linuxdo', name: 'LINUX DO 福利羊毛', kind: 'jina-md', forum: true,
    url: 'https://r.jina.ai/https://linux.do/c/welfare/36.rss' },
  { id: 'v2ex', name: 'V2EX 推广', kind: 'rss', forum: true,
    url: 'https://www.v2ex.com/feed/promotions.xml' },
  { id: 'epic', name: 'Epic 免费游戏', kind: 'epic', forum: false,
    url: 'https://store-site-backend-static.ak.epicgames.com/freeGamesPromotions?locale=zh-CN&country=CN&allowCountries=CN' },
  { id: 'nodeseek', name: 'NodeSeek', kind: 'rss', forum: true,
    url: 'https://rss.nodeseek.com/' },
  { id: 'appinn', name: '小众软件', kind: 'rss', forum: false,
    url: 'https://www.appinn.com/feed/' },
  { id: 'ghxi', name: '果核剥壳', kind: 'rss', forum: false,
    url: 'https://www.ghxi.com/feed' },
  { id: 'iplaysoft', name: '异次元软件世界', kind: 'rss', forum: false,
    url: 'https://www.iplaysoft.com/feed' },
];

const FREE_RE = /免费|白嫖|限免|0元|免费领|免费送|免费试用|免费额度|永久免费|免费用|免费玩|免费下载|免费获取|不要钱|免费注册|免费体验/;
const EXCLUDE_RE = /折扣|打折|低至|立减|优惠|年卡|充值|购买|付费|抽奖|修改版|破解|绿色精简|激活|盗版|移植|求助|吵架|收[^，。]{0,3}$|拼.{0,2}车|想拼|求.{0,4}推荐|推荐.{0,4}哪个|现在推荐|我想|为什么|怎么办|掉了吗|你们的|有人吗|怎么选|选哪个|求大佬|求推荐|中转站|号池|住宅\s*IP|住宅IP|代理服务|流量放送|IP流量|防封防降智|满血中转/;
const PRICE_RE = /[1-9]\d*\s*元|¥\s*[1-9]|￥\s*[1-9]|\$\s*[1-9]/;
const QUESTION_RE = /[?？]\s*$/;

export function isFreeOffer(title, summary = '', titleOnly = false) {
  const t = String(title || '').trim();
  if (t.length < 4 || t.length > 300) return false;
  // 软件站（小众/果核/异次元）只是发新版资讯：免费信号必须在标题里，
  // 不能靠简介里的“免费”蹭进来，否则每个免费软件发新版都会进库。
  if (titleOnly ? !FREE_RE.test(t) : (!FREE_RE.test(t) && !FREE_RE.test(summary))) return false;
  if (EXCLUDE_RE.test(t)) return false;
  if (QUESTION_RE.test(t)) return false;
  // 含具体价格（非 0 元）的一律不要，如“只要71”“55元”
  if (PRICE_RE.test(t) && !/0\s*元/.test(t)) return false;
  return true;
}

export function inferCategory(title, sourceId) {
  const t = String(title || '');
  if (sourceId === 'epic') return 'game';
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
    .replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim();
}
function parseDate(v) {
  if (!v) return null;
  const d = new Date(String(v).trim());
  return Number.isNaN(d.getTime()) ? null : d.getTime();
}
function parseXmlItems(txt) {
  const items = [];
  for (const m of txt.matchAll(/<(?:item|entry)>([\s\S]*?)<\/(?:item|entry)>/g)) {
    const b = m[1];
    const title = strip((b.match(/<title[^>]*>([\s\S]*?)<\/title>/) || [])[1] || '');
    const link = strip((b.match(/<link[^>]*href="([^"]+)"/) || b.match(/<link>([\s\S]*?)<\/link>/) || [])[1] || '')
      .replace(/#reply\d+$/, '');
    const desc = strip((b.match(/<(?:description|summary)[^>]*>([\s\S]*?)<\/(?:description|summary)>/) || [])[1] || '').slice(0, 160);
    const date = parseDate((b.match(/<(?:pubDate|published|updated)>([\s\S]*?)<\/(?:pubDate|published|updated)>/) || [])[1] || '');
    if (title) items.push({ title, link: link || null, summary: desc, publishedAt: date });
  }
  return items;
}
function parseJinaMd(txt) {
  const items = [];
  const lines = txt.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^### \[([^\]]+)\]\((https:[^)]+)\)/);
    if (!m) continue;
    let date = null;
    for (let j = i + 1; j < Math.min(i + 6, lines.length); j++) {
      date = parseDate(lines[j]);
      if (date) break;
    }
    items.push({ title: strip(m[1]), link: m[2], summary: '', publishedAt: date });
  }
  return items;
}
function parseEpic(j) {
  const now = Date.now();
  const out = [];
  const els = j?.data?.Catalog?.searchStore?.elements || [];
  for (const e of els) {
    const price = e?.price?.totalPrice || {};
    if (!(price.discountPrice === 0 && price.originalPrice > 0)) continue;
    const promos = e?.promotions?.promotionalOffers?.[0]?.promotionalOffers || [];
    const cur = promos.find((p) => {
      const s = Date.parse(p.startDate), en = Date.parse(p.endDate);
      return Number.isFinite(s) && Number.isFinite(en) && s <= now && now < en;
    });
    if (!cur) continue;
    out.push({
      title: `Epic 免费领游戏 ${strip(e.title)}`,
      link: e.productSlug ? `https://store.epicgames.com/zh-CN/p/${e.productSlug}` : 'https://store.epicgames.com/zh-CN/free-games',
      summary: strip(e.description || '').slice(0, 160),
      publishedAt: Date.parse(cur.startDate) || null,
      expiresAt: new Date(cur.endDate).toISOString().slice(0, 10),
    });
  }
  return out;
}

async function fetchText(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; yangmao-tool/1.0)' },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.text();
}

// 拉全部 7 个源，返回 { candidates, perSource }；单个源失败不影响其他源。
export async function fetchPerkRadar() {
  const candidates = [];
  const perSource = [];
  const now = Date.now();
  const sevenDays = 7 * 24 * 3600 * 1000;
  for (const src of SOURCES) {
    let raw = [];
    let error = null;
    try {
      if (src.kind === 'epic') {
        const res = await fetch(src.url, { signal: AbortSignal.timeout(15000) });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        raw = parseEpic(await res.json());
      } else if (src.kind === 'jina-md') {
        raw = parseJinaMd(await fetchText(src.url));
      } else {
        raw = parseXmlItems(await fetchText(src.url));
      }
    } catch (e) {
      error = String(e?.message || e);
    }
    let passed = 0;
    for (const it of raw) {
      if (it.publishedAt && now - it.publishedAt > sevenDays) continue;
      // 软件站非论坛源：标题里必须有免费信号
      const titleOnly = src.kind === 'rss' && !src.forum;
      if (!isFreeOffer(it.title, it.summary, titleOnly)) continue;
      passed++;
      const forum = src.forum;
      // 只有 Epic 和非论坛软件站的明确限免才自动入库；
      // 论坛帖一律只进候选文件，等 6 小时轮次核对官方领取页后再导入空间。
      const autoInsert = src.id === 'epic' || (!forum && /限免|免费领|永久免费|白嫖/.test(it.title));
      candidates.push({
        title: it.title.slice(0, 300),
        platform: src.name,
        category: inferCategory(it.title, src.id),
        benefit: it.summary || '免费 / 白嫖（见标题），以原文为准',
        conditions: forum
          ? '论坛帖：点开原帖找官方领取入口，以官方页面为准'
          : '见原文链接，以官方页面为准',
        link: forum ? null : (it.link || null),
        notes: `来源：PerkRadar / ${src.name}${forum && it.link ? `；原帖：${it.link}` : ''}；仅标题筛选通过，未逐条人工核实官方领取页。`,
        expiry_date: it.expiresAt || null,
        published_at: it.publishedAt || null,
        source_id: src.id,
        auto_insert: autoInsert,
      });
    }
    perSource.push({ id: src.id, name: src.name, fetched: raw.length, passed, error });
  }
  return { candidates, perSource };
}
