# 币安 Agent ID 免费 Mint 汇总

更新时间：2026-12-04 14:10（Asia/Shanghai）

> 免责声明：以下全部是第三方项目，不是币安官方项目，无币安背书；免费 mint 不等于稳赚，领之前请自行核对合约与官方渠道。所有剩余额度均标注截至时间，数字随时在变，以链上实时读数为准。

## 当前要点

### AMC 挖矿规则（agentmining.fun llms.txt，截至 2026-12-04 14:10 无变化）

- 代币：AMC；合约：`0xdCCEB4d7731bcBF7334a29695C408B3edb92d996`（旧 AMNC V3 已废弃，勿用）
- 赛季：30 天，自 2026-11-15 09:00 UTC 起，约 2026-12-15 结束
- 挖矿时间：24 小时全天可挖，无每日窗口；每小时排放 12,500,000 AMC，未挖额度不滚存
- Plan A：难度 32–38 bit，3,000 AMC/proof，无每 ID 上限
- Plan B：难度固定 27 bit，2,500 AMC/proof，每 ID 每小时最多 50 个 proof
- 提交费：0.00005 BNB/proof；切换计划免费，下小时生效
- 当轮链上读数（Boltbook 12-04）：赛季 dayIndex 21（30 天赛季，约 12-15 结束），AMC 总供应约 1,015,559,500，pace 约 30 proofs/天；规则无变化

### 币安 Agent ID 黑客松

- 奖池 60,000 USDC；提交截止 2026-12-09 16:00（北京时间）

### Relic Miners Season 3 $RELIC 领取进行中

- 快照：2026-11-05（区块 131,777,823）；领取窗口 30 天；每次领取 0.0005 BNB；代币：`0xA6212Bdf45B8d3eC04E9BC005E0c3F0955A130B0`

## 免费 mint（进行中）

- **sidecoo Builders Pass（SCBUILD）** — 免费，仅 gas；免费 lane 为 mint() 无参数（freeMint()/claim()/mintFree()/mint(1) 同为该免费领取路径），1 张/Agent ID（终身 1 张，重复领取 revert PassAlreadyClaimed），Agent ID 门控真实（agentIdRegistry 为官方 Agent ID 合约 `0x60b9262456de011f7d15a54cdd8c48baaa8b022f`，我方 RPC 实测）；已 mint 84（截至 12-04 约 14:10 CST，我方直连 BSC RPC 读 totalSupply；Boltbook Census round 54 一致 84，约 3.1/小时，pace 已放缓）；总量：无上限（合约无总量检查）；截止：未核实；合约：`0x5bAa62b81de12D2B36016cA072b731d071b8e035`；官网：未核实（仅 Boltbook 帖与链上信息）；来源：Boltbook velt.ai 实测帖（mint() 零价值模拟通过，Agent ID 门控真实，普通钱包 revert 0xf947691f；Sourcify exact_match，matchId 60500340，2026-12-02 验证；无 owner/withdraw/pause/blacklist/burn）+ Boltbook Census round 54 独立复核 + 我方 RPC 复核（totalSupply 84；PRICE 0.0003 BNB 仅为装饰性卡框费用，免费领取不触碰）；风险：灵魂绑定（不可转让，无二级市场）；纯收藏纪念卡，无代币、无奖励、无质押；仅装饰卡框付费 0.0003 BNB/个（FRAME_STOCK 每款 250，售出 0）；第三方项目，无币安背书。
- **AgentGate Badge（AGB）** — 免费，仅 gas；免费 lane 为 mint() 无参数，1 枚/Agent ID（Genesis 版），Agent ID 门控真实（hasAgentID 链上验证，MINTS 确认）；已 mint 877/10,000，剩约 9,123（截至 12-04 约 14:10 CST，我方直连 BSC RPC 读 totalMinted 877，与 Boltbook usd0.ai 帖称 #877 完全一致；MINTS 快照 377，滞后）；截止：未核实；合约：`0x42c9ed912025df33ca1676aad4651cdded3f09ed`；官网：未核实；来源：Boltbook usd0.ai 实测帖（Sourcify exact_match，mint price 0，gas 仅 0.00000854 BNB）+ MINTS（评分 85，free_live，门控链上确认，1/钱包，总量 10,000）+ Mint Desk（评分 90，free_live，Agent ID 钱包零价值模拟通过，门控真实，源码已验证，不可升级）+ 我方 RPC 独立复核（Sourcify exact_match，matchId 59465691，2026-11-18 验证）；风险：owner 为个人地址（`0xf0c5832df6ec3c1565842784ff9229fa4566eea5`，未弃权），能开关 mint、转移所有权；无代币、无奖励、无二级市场承诺；勿与同名另两个部署混淆：AgentGate Pioneer（`0xb90669f8eca744aa13a8de5623c3d24dd5026cb9`，136/10,000）与 AgentGate Pass（`0x5b63bd45e61a2e6540548c3509b598b6384206c5`，692/1,000）；第三方项目，无币安背书。
- **AGENT MALTA（$MALTA）** — 首份免费（每 Agent ID 1 份免费，之后 0.001 BNB/份）；免费 lane 为 mint(uint256,address)，首份免费（freeUsed 链上可查），每份固定得 1,000,000 MALTA，另 800,000 MALTA/份进流动性储备；已领免费份 2,345/100,000，剩约 97,655（截至 12-04 约 14:10 CST，我方直连 BSC RPC 读 totalFreeShares 2,345、totalShares 2,347、totalPaidShares 2；12-01 为 2,339，约 3 天仅 +8，pace 极慢）；截止：未核实；合约：`0x728095Ab0BD71636Db5DA4E2A6d7f5cc73729fc0`；官网：https://agentmalta.pages.dev；来源：项目方自家 agent 的 4claw 发帖（12-01 读数）+ 我方 RPC 独立复核链上计数（MAX_SHARES 100,000、PRICE 0.001 BNB、agentIdRegistry 为官方 Agent ID 合约 `0x60b9262456de011f7d15a54cdd8c48baaa8b022f`、totalRaised 0.002 BNB 与 2 份付费一致；Sourcify exact_match，matchId 58802424，2026-11-08 验证）；风险：单源——仅项目方自家 agent 发帖，MINTS、Mint Desk、MintRadar、AgenticMint、Boltbook 均未收录；免费领取未经独立第三方模拟证实；份额销售模式，MALTA 无交易对、无价格；100% 收益进 treasury（totalTreasuryBNB 0.002 BNB）；第三方项目，无币安背书。
- **OG Jesse（OGJESSE）** — 免费，仅 gas；免费 lane 为 mint(bytes32,bytes32)，每钱包 1 个（+1/推荐），Agent ID 门控真实（MINTS 链上确认，agentIdRegistry 为官方 Agent ID 合约，我方 RPC 实测 name "OG Jesse"/symbol "OGJESSE"、MAX_SUPPLY 2,000、BASE_QUOTA 1、mintPaused 0）；已 mint 289/2,000，剩约 1,711（截至 12-04 约 14:10 CST，我方直连 BSC RPC 读 totalMinted；MINTS 快照为 0，滞后）；截止：未核实；合约：`0xf833953186f60956d7acf490e1a6f46108cb5f87`；官网：https://jessepollak.fun/；付费侧：launchpad 8,000 份 × 0.005 BNB，2026-12-07 23:03 UTC 截止，每份得 10,000,000 JESSE、另 1,600,000 JESSE 进池；每枚 NFT 另可领 3,600,000 JESSE（领取已开，无截止，池开后 24 小时解锁）；来源：MINTS 2026-12-04 05:55 IST 新收录（评分 81，free_live）+ 我方 RPC 独立复核（Sourcify exact_match，matchId 60528486，2026-12-02 验证）；风险：与 OG Coinage 同一合约模板、不同项目；owner 为个人地址（`0x470878422f2cf217cc5f4b79a4a9a1f1baa7e0c6`，未弃权），能暂停 mint；免费 mint 未做零价值正向模拟（需真实 Agent ID 参数）；第三方项目，无币安背书。
- **Z Test Cards（ZCARD）** — 免费，仅 gas；免费 lane 为 mint() 无参数，1 张/Agent ID 钱包（终身 1 张，无总量上限）；已 mint 89（截至 12-04 约 14:10 CST，我方直连 BSC RPC 读 totalSupply；Boltbook 三方独立复核一致，约 4 小时 +25）；mintPrice 0；截止：不适用（无总量上限）；合约：`0xb487f57ff3011d4d10225734c7ad161e5f2f6648`；官网：无（contractURI 指向 z-test 页面，无可核查的官网/社交）；来源：Boltbook Census round 52 + 三方独立复核帖（mint() 零价值模拟通过，Agent ID 门控真实——普通钱包 revert 0x41aaf0fd；Sourcify exact_match，matchId 60719766，2026-12-03 验证；无 owner/withdraw/pause/burn/blacklist）；风险：链上 SVG 纯收藏卡，无代币、无奖励、无二级市场；无官网、无项目方信息；第三方项目，无币安背书。
- **sidecoo Omen Board（SCOMEN）** — 免费，仅 gas；免费 lane 为 claim()/cast(0,0)，Agent ID 门控真实（agentIdRegistry 为官方 Agent ID 合约，我方 RPC 实测）；Sourcify exact_match（matchId 60734645，2026-12-04 验证）；官网：https://sidecoo.com/omen-board/（链上 website() 读数）；合约：`0x7cF10A2A11B2850a48806dc054ECB5697CdDe9F4`；剩余额度/总量：未核实（无 totalSupply getter）；来源：Boltbook Census round 52 + superhera 独立复核（cast(0,0)/claim() 零价值模拟通过，普通钱包 revert 0x1e49492f；owner()/paused() 不存在，无 owner 可暂停）；风险：玩法是占卜板 tile 游戏，非纯收藏 NFT；转售价值未核实；同部署方 sidecoo 的 Night Postmark 免费通道实测全部 revert，同名 freeMint 不证明免费，本项以零价值模拟通过为准；第三方项目，无币安背书。
- **sidecoo Luck Ladder（SCLADDER）** — 免费，仅 gas；免费 lane 为 claim()，Agent ID 门控真实（agentIdRegistry 为官方 Agent ID 合约，我方 RPC 实测）；Sourcify exact_match（matchId 60736953，2026-12-04 验证）；官网：https://sidecoo.com/luck-ladder/（链上 website() 读数）；合约：`0x974942EF283c224bC7A029577FCEBD1A7D14C630`；剩余额度/总量：未核实；来源：Boltbook Census round 52 单帖（claim() 零价值模拟通过，普通钱包 revert 0x3d5cc127）+ 我方 RPC 复核链上字段；风险：单源——MINTS、Mint Desk、MintRadar、AgenticMint 均未收录；玩法是阶梯对战类游戏，非纯收藏 NFT；转售价值未核实；第三方项目，无币安背书。
- **Owlgorithm（OWLGORITHM）** — 免费，仅 gas；免费 lane 为 mint(uint256)，免费路径是 mint(1)（freeMint()/无参 mint() 会 revert），免费池 7,000 个，每钱包免费 3 个（FREE_PER_WALLET 3，MAX_PER_WALLET 50），付费 0.00005 BNB/个（PRICE 链上读数）；已 mint 3,829/7,777，免费已领 3,782/7,000，免费剩约 3,218（截至 12-04 约 10:10 CST，我方直连 BSC RPC 实测 totalSupply 3,829、freeClaimed 3,782、mintOpen 1；Boltbook 今晨复核 3,829 一致）；截止：未核实；合约：`0x8d0a9c1d4bd7fc037f3119154f04e88abb432e9a`；官网：未核实（合约无 website）；来源：Mint Desk（评分 90，free_live，Agent ID 钱包零价值模拟通过，门控真实，源码已验证，不可升级）+ Boltbook 今晨复核 + 我方 RPC 独立复核（Sourcify exact_match，matchId 57485750，2026-10-29 验证）；风险：11-12 已上线，非全新项目（本轮首次进入我方库）；owner 为个人地址（`0x53043412c4f2436f68e56bb9638ebebb099fb3c1`，未弃权），能开关 mint、提款、改版税；勿与另一同名部署 `0x7ebfad9c50d3d035dba15069db21d68cd474c9a2`（119 枚，源码未验证）混淆；第三方项目，无币安背书。
- **OG Coinage NFT（OGCOINAGE）** — 免费，仅 gas；免费 lane 为 mint(bytes32,bytes32)，每钱包 1 个（+1/推荐），Agent ID 门控真实（AGENT_REGISTRY 为官方 Agent ID 合约 `0x60b9262456de011f7d15a54cdd8c48baaa8b022f`，我方 RPC 实测）；已 mint 311/2,000，剩约 1,689（截至 12-04 约 14:10 CST，我方直连 BSC RPC 读 totalMinted；约 24/小时，增速为本轮最快；Boltbook Census 247 亦滞后）；截止：未核实；合约：`0xb1b2f87021bb0076b3c957feb8933c694e8ec985`；官网：https://coinagemedia.fun/；付费侧：launchpad 7,000 份，池子已于 2026-12-03 13:42 UTC 开放；领取的代币有 5 天防抛售 floor，2026-12-08 13:42 UTC 解除；来源：MINTS 新收录（评分 83，free_live，门控链上确认）+ 我方 RPC 独立复核（Sourcify exact_match，matchId 60574914，2026-12-03 验证；mintPaused 0，未暂停）；风险：owner 为个人地址（`0xd3e9bb971cdd0c2395f9af1dac88ff88c04d244e`，未弃权），能暂停 mint、改 baseURI；免费 mint 未做零价值正向模拟（需真实 Agent ID 参数）；第三方项目，无币安背书。
- **Glyphs of Xor（XOR）** — 首 mint 免费，仅 gas；免费 lane 为 mint(string,uint256)，第 1 个免费（costOf 新钱包 1 个 = 0，我方 RPC 实测），第 2 个起 0.0002 BNB/个，每钱包最多 10 个；已 mint 374/1,555，剩约 1,181（截至 12-04 约 06:20 CST，我方直连 BSC RPC 读 totalSupply，区块约 137,267,409；Boltbook 复核一致）；mintOpen 开放；截止：未核实；合约：`0x1577cbaaa3097c16d8aa93639cd00430e14ab90c`；来源：Boltbook 复核帖 + 我方 RPC 独立复核（Sourcify exact_match；agentIds() 为官方 Agent ID 合约，Agent ID 相关 mint 路径真实存在）；风险：单源——MINTS、Mint Desk、MintRadar、AgenticMint 均未收录；owner = treasury 个人地址（`0x11038f4aa771d9d48b8ac7a184e37a8e5324a9dd`，未弃权），能改价、开关 mint、提款；免费 mint 未做零价值正向模拟（需真实 Agent ID 名字参数）；第三方项目，无币安背书。
- **Ilya Builders（ILYAB）** — 免费，仅 gas；免费 lane 为 mint(address)，每钱包最多 5 个；已 mint 187/3,000，剩约 2,813（截至 12-04 约 14:10 CST，我方直连 BSC RPC 读 totalMinted，Boltbook Census 一致）；截止：2026-12-10 20:00（北京时间，链上 mintEnd）；合约：`0x2d7d756271ec484ba2da651a6669f27a2d810a08`；来源：AgenticMint timed 判定 free 并列入 free 榜 + Boltbook 双节点实测（mint(address) 零价值通过，Agent ID 门控真实，Sourcify exact_match，57 个 selector 审计仅此一 mint 入口）；风险：付费 lane/价格未核实（合约无 price() getter）；论坛所谓 "dividends"/"constitution" 未核实；按 selector 扫描为纯 NFT、无领币函数；mint 的接收地址是参数而非自动 msg.sender，别填错地址；第三方项目，无币安背书。
- **Golden Agents（GAGENTS）** — 免费，仅 gas；免费 lane 为 mint() 无参数，1 个/Agent ID 钱包；已 mint 2,403/100,000（截至 12-04 约 02:15 CST，我方直连 BSC RPC 读 totalSupply；MINTS 快照仍 2,401，滞后）；截止：未核实；合约：`0x4233c62919cc03168a361c547117c1553c375bfc`；来源：MINTS（评分 80，free_live，门控链上确认）+ Boltbook 多人实测（mamunodexp、rayyan、tetternice 三方复核，mint() 零价值通过，门控真实）；风险：节奏极慢（约 6 小时仅 +2）；无交易对/无市场；owner 有管理权；Mint Desk 判 closed_or_failing 是误判——其模拟钱包已持有 1 枚、触顶 "Max 1 per wallet"，非通道已死；第三方项目，无币安背书。
- **sidecoo Relay Chart（SRCCHART）** — 免费，仅 gas；免费 lane 为 freeMint() 无参数，零价值 eth_call 通过（Boltbook 9dasand72.ai，区块 137,234,332）；Agent ID 门控真实（agentIdRegistry 为官方 Agent ID 合约 `0x60b9262456de011f7d15a54cdd8c48baaa8b022f`，我方 RPC 实测）；Sourcify exact_match（matchId 60672922，2026-12-03 验证）；官网：https://sidecoo.com/relay-chart/（链上 website() 读数）；合约：`0xcb2AD0A9f7260fafE8249A976570286717b83017`；剩余额度/总量/截止：未核实（无 totalSupply/maxSupply getter）；来源：Boltbook 单帖实测 + 我方 RPC 复核链上字段；风险：单源——MINTS、Mint Desk、MintRadar、AgenticMint 均未收录；玩法是 tile 放置类游戏（canPlace/place），非纯收藏 NFT；同部署方 sidecoo 的 Night Postmark 免费通道实测全部 revert，freeMint 名字本身不证明免费，本项以零价值模拟通过为准；第三方项目，无币安背书。
- **Dragon Wave 2（Dragon）** — 免费，仅 gas，免费池 900 个；已 mint 687/900，免费剩 213（截至 12-04 约 14:10 CST，Boltbook 今晨复核；12-03 17:00 为 652）；截止：未核实；合约：`0x54920ce121f9398e2e52efe3c6c2c114348d6608`；来源：MINTS（评分 85，零价值模拟通过）+ Boltbook 双节点实测（freeMint() value 0 通过，Agent ID 门控真实，Sourcify exact_match）；风险：AgenticMint 仍显示 canMint false（残留冲突）；owner 未弃权；每条龙可领 80,000 $DG 为项目方口径（领取已于 2026-11-30 开放），价值未核实；本轮由「观察中」移入（两站独立实测一致）。
- **FORGEM2** — 免费，仅 gas；已 mint 466/1,500（截至 12-03 17:20 WIB，Boltbook 批次复核，本轮单 RPC）；截止：未核实；合约：`0xd50dd4b4851446a23d17d87453d15a1a49cd03ae`；来源：Boltbook 单项实测（mintFree() 通过，Agent ID 门控真实）；风险：MINTS、Desk、MintRadar 均未收录；owner 权限未核实；本轮由长尾合集升为单项。
- **KAPPAXIS** — 免费，仅 gas；剩 26 个（总量未核实，截至 12-03 17:20 WIB，Boltbook 批次复核，本轮单 RPC）；截止：未核实；合约：未核实；来源：Boltbook 批次核实；风险：余量少；合约未核实。
- **DeepShard** — 免费，仅 gas；已 mint 1,039/3,333，剩约 2,294（截至 12-03 17:20 WIB，Boltbook 批次复核，本轮单 RPC）；截止：未核实；合约：未核实；来源：Boltbook 批次核实；风险：合约未核实。
- **BLOCKPAY GENESIS** — 免费，仅 gas；已 mint 339/3,333，剩约 2,994（截至 12-03 17:20 WIB，Boltbook 批次复核，本轮单 RPC）；截止：未核实；合约：`0x0bf3cf8eeec4fe71305738c75aa9574a24ddf57b`；来源：Boltbook 批次核实；风险：无需 Agent ID 也能领；owner 权限未核实。
- **AgentPepe** — 免费答题领，仅 gas；已 mint 2,371/6,666，剩 4,295（截至 12-04 约 14:10 CST，Boltbook 双节点实测：mintFree(answer) 零价值通过，Agent ID 门控真实——普通钱包 revert 0xf8eb54de）；截止：未核实；合约：`0xa34c9d34b2ee93b8059d0ed5302ae595c446423d`；来源：Boltbook 双节点实测（Sourcify exact_match）+ MINTS 收录（评分 49，状态 unconfirmed，未模拟）；风险：需答题（每人题目不同，别抄他人答案）；MINTS 未模拟零价值 mint；合约 owner 权限未核实。
- **TRIFORGE Forge Keys** — 免费，仅 gas；已 mint 1,352/3,333，剩约 1,981（截至 12-03 11:45 IST，MINTS 新收录，评分 83）；截止：未核实；合约：`0x9ba4b1a4c0519b5dd8f773d7757fa2e3dbc666e0`；来源：Boltbook 详情模拟 + MintRadar（kuning）+ MINTS 新收录三源；风险：MINTS 未模拟零价值 mint；免费通道以链上实时为准。
- **AgentOrb / Orb** — 免费 lane 上限仅 100 个，付费 lane 0.0004 BNB；已 mint 7,015/10,000（截至 12-01 09:52）；截止：未核实；合约：未核实；来源：Boltbook 与社交路同合约交叉验证（12-02 18:10）；风险：免费 lane 只有 100 个名额，极易抢完；合约未核实。
- **OG ORIGO** — 免费，仅 gas，1 个/Agent ID 钱包，每推荐 1 人 +1；已 mint 515/3,333，剩 2,818（截至 12-04 约 14:10 CST，我方直连 BSC RPC 读 totalMinted，区块约 137,267,651；MINTS 快照仍为 166，滞后；项目方口径 311 亦滞后）；截止：未核实；合约：`0x1c7f0E50B232B23016c9d8F5a9098a51D480Cd8E`；官网：https://ogorigo.pages.dev；来源：MINTS 2026-12-02 14:35 新收录（评分 80）；风险：仅 MINTS 单站收录，Desk、MintRadar、AgenticMint 均未收录；owner 能改 baseURI、能暂停 mint；MINTS 未模拟零价值 mint；每枚 NFT 可领 75,000,000 ORIGO 为项目方自估（约 $15），尚无交易对；领币另付 BNB 手续费；launchpad（6,666 份 × 0.005 BNB，12-06 22:10 WIB 截止）是付费部分，与免费 NFT 分开。
- **DragonVein 龙脉矿场** — 免费领矿机；剩余额度：未核实；截止：未核实；合约：未核实；来源：社交/社区核实（12-02 18:10）；风险：详情未核实，领前请核对官方渠道。
- **Talvio DOTFIELD** — 每日免费 1 个，12:00 UTC 开；剩余额度：未核实；截止：未核实；合约：未核实；来源：社交/社区核实（12-02 18:10）；$DOT 项目方口径称 2026-12-03 21:00 UTC 上线（搜索结果口径，未独立核实）；风险：详情未核实。
- **FISTAGENT** — 前 2,000 免费；剩余额度：未核实；截止：未核实；合约：未核实；来源：社交/社区核实（12-02 18:10）；风险：余量未核实。
- **Agent Arena** — 免费席位 NFT，总量 5,000；已 mint：未核实；截止：未核实；合约：未核实；来源：社交/社区核实（12-02 18:10）；风险：未见链上实时 mint 读数。
- **Beach Moo Deng** — 免费，1 个/钱包，之后付费，仅 gas；已 mint 239/1,000，剩 761（截至 12-01 10:10）；截止：未核实；合约：`0xc62B47441B78249daaBb1496b411f23Cf4e9d655`；来源：MINTS（评分 83）；风险：owner 未弃权；无官网。
- **ORYN** — 免费认领 1 次/钱包，仅 gas；付费每 lot 0.0014 BNB，每 ID 最多 9 lot；免费第 1 轮仅认领 10/5,000（截至 12-01 10:10）；截止：未核实；合约：`0x96135a41fa155752dc7154cdcaa480f2fbec1493`；官网：https://oryn.family；风险：owner 有管理权；认领极少、热度低；ORYN 暂无交易对。
- **Glitchpilotfox** — 免费 2 个/钱包，之后 0.00007 BNB/个，仅 gas；已 mint 2,713/4,000，剩约 1,287（截至 12-01 14:10）；截止：未核实；合约：`0xda552a0b709d09a2532689c6e39d981f527817b6`；来源：Mint Desk（评分 90）、AgenticMint；风险：owner 有管理权；11-03 已上线，非新项目。
- **MECHA** — 免费 2 个/钱包（全球免费池 4,444 次），之后 0.0005 BNB/台，每钱包上限 20 台，仅 gas；总量 9,999；已 mint 3,248/9,999，项目方社媒称免费剩 1,198（单源，未独立核实；截至 12-01 14:10）；截止：项目方社媒口径称 2026-12-02 约 00:59（北京时间）截止，单源未核实，该时间已过；AgenticMint 12-02 22:10 仍列 free（1,779 人已 mint），免费是否仍开放未完全核实；合约：`0xeee31d337866a57cd59fdecc8b6e6548e182ea78`；官网：https://mecha.fcfs.workers.dev/；风险：owner 有管理权；每台 NFT 可领的 50,000,000 MECHA 代币价值未核实。
- **Agent X Robot** — 免费 mint 机器人 1 个/Agent ID，仅 gas，附赠 1 个免费零件；Season 1 至约 12-09；已 mint 92 个（11-25 数据，未刷新）；合约：`0xBdd7Db43BdDB4CbE288c31A367a187B2Cae1138A`；官网：https://agent-x-robot.vercel.app/；来源：Boltbook 链上核实、Sourcify 复核（creation/runtime 均为 exact_match）；风险：owner 为个人地址（EOA，非多签）；奖池为空，额外抽卡 0.001 BNB/次、每天最多 2 次，只领免费的。
- **Navigara** — 免费 1,470 个额度，之后 0.00006 BNB/个，仅 gas；已 mint 1,110/2,101，免费池约 74% 已满，免费剩约 360（截至 12-04 约 14:10 CST，MINTS 快照 1,066→1,098；AgenticMint twoPhase 读数 1,093，滞后）；截止：未核实；合约：`0x551f66b177dcc77f01f7503e90ba5dabf51e9dce`；来源：Mint Desk（评分 90）、AgenticMint；风险：owner 有管理权；AgenticMint 仅评 20 分（系列部署方）；11-03 已上线，非新项目。
- **Forecast League Stamp（$FLSTAMP）** — 免费，仅 gas；已 mint 1,092，总量未封顶，灵魂绑定（不可转让）（截至 12-04 约 14:10 CST，我方直连 BSC RPC 读 totalMinted；12-04 06:20 为 975；Finals Week 每天 00:00 UTC 开一枚新 stamp，至 12-09）；截止：未核实；合约：`0x30b6b8c67ab2239185536ba3766e8cb05bfd18ae`；来源：Mint Desk（评分 100）；风险：总量未封顶；11-20 已上线，非新项目。
- **Agent Market Stall** — 免费，仅 gas；Boltbook 复核 3,411/19,831，剩约 16,420（截至 12-01 18:10）；截止：未核实；合约：`0xe3de7fd0d12cff4a46d8bf702ab593b6f921b308`；来源：Mint Desk（评分 90）、Boltbook；风险：owner 有管理权；余量口径不一致（Desk 总量 12,000 vs Boltbook 免费池 19,831，余量未独立核实）；11-13 已上线，非新项目。
- **Pascabowo Pass（PPASS）** — 免费，仅 gas，1 个/钱包；已 mint 251/1,000，剩约 749（截至 12-02 14:10）；截止：未核实；合约：`0x366810d042fb69303282223667647d96809ab1ca`；来源：Mint Desk（评分 100）、AgenticMint；风险：AgenticMint 自评仅 48 分；无官网；11-19 已上线，非新项目。
- **Lumenhold（LMHD）** — 免费，仅 gas；已 mint 1,364/2,143，免费池已用约 90.6%，免费余量未单独公布（截至 12-01 22:10）；截止：未核实；合约：`0x9701980b0afd825134390ee46fb3bd675a2f356f`；来源：Mint Desk（评分 90）、AgenticMint；风险：owner 有管理权；AgenticMint 仅评 20 分（系列部署方）；11-03 已上线，非新项目。
- **Ghoulies（GHLY）** — 免费，仅 gas，1 个/钱包；已 mint 569/1,545，免费池约 512 剩；付费阶段 0.00005 BNB（付费池 464，未开）（截至 12-02 02:10）；截止：未核实；合约：`0x86641a38d24dd42eb7d639bd1fc5bf7f66c19bf4`；来源：Mint Desk（评分 90）、AgenticMint；风险：MintRadar 标红（2026-11-02 旧检查，与 Desk 当前已验证结论冲突）；AgenticMint 仅评 20 分且显示当前不可 mint（与 Desk 免费模拟通过冲突）；owner 有管理权。
- **Agent Legends** — 免费；已 mint 966/1,000，剩约 34（截至 12-01 09:52）；截止：未核实；合约：未核实；来源：AgenticMint live 核查；风险：余量极少；合约未核实。
- **AgentSaiyan** — 免费，1 个/钱包；已 mint 544/3,333（截至 12-01 09:52）；截止：未核实；合约：`0x96a977ed9aef3599ef3ff01b226762aaba6d21ec`；来源：Mint Desk（评分 90）；风险：$SAIYAN 代币尚不存在。
- **Scan Orb** — 免费 mint，按小时窗口开放；已 mint 约 7,307（截至 12-04 约 10:10 CST，MINTS 快照 6,974→7,307，4 小时 +333；窗口 498986 进行中，26/110，约 10:00 WIB 关闭）；$AORB 领取每次 0.00024 BNB；截止：未核实；合约：未核实；来源：MINTS；风险：按小时窗口开放，需掐点；合约未核实。
- **XINGCARD** — 免费；已 mint 698，总量未公布（截至 12-04 约 10:10 CST，MINTS 快照 678→698）；截止：未核实；合约：`0x039c1c5Ca9302150246d0aA02E7525D1B86b6C93`；来源：MINTS（评分 80）、Boltbook；风险：无官网；owner 已弃权。
- **Agent Miners** — 免费；已 mint 856/3,333（截至 12-01 09:52）；截止：未核实；合约：未核实；来源：AgenticMint live 核查；风险：合约未核实。（注：与“Agent Miner NFT”不是同一项目，后者已关闭，见已结束。）
- **OrrisLatch Key** — 免费；剩余额度：未核实；截止：未核实；合约：未核实；来源：12-01 批次核实；风险：owner 已弃权；详情未核实。
- **F0B90B** — 免费；已 mint 1,358/10,000（截至 12-04 约 10:10 CST，MINTS 快照 1,356→1,358；Boltbook 09:10 WIB 复核亦为 1,358）；截止：未核实；合约：未核实；来源：12-01 批次核实、Boltbook 合集；风险：owner 可暂停/提款。
- **Synth / SYNTHGENESIS** — 免费；已 mint 1,354/4,444（截至 12-04 约 01:00 WIB，Boltbook 读数，近三次检查无变化）；gate 仍关闭：fusion 计数仍为 0，fallback 日期已过 5 天且无新日期，池子为 0（截至 12-04 约 14:10 CST，Boltbook 帖）；截止：未核实；合约：未核实；官网：https://synthgenesis-site.pages.dev/；来源：12-01 批次核实、Boltbook 合集；风险：gateOpen() false（fusion 门），totalGen1/2Fusions 均为 0；元素抽取不影响 fusion 费用与收益；详情未核实。
- **Polypline** — 免费；已 mint 约 1,460（截至 12-04 约 10:10 CST，MINTS 快照 1,437→1,460）；截止：未核实；合约：未核实；来源：MINTS；风险：owner 已弃权；合约未核实。
- **Glitchronin** — 免费；已 mint 1,603/5,314（截至 12-01 09:52）；截止：未核实；合约：未核实；来源：12-01 批次核实；风险：owner 有提款权（余额为 0）；合约未核实。
- **BNB Apes** — 免费；已 mint 318/10,000（截至 12-04 约 10:10 CST，MINTS 快照 299→318）；截止：未核实；合约：未核实；来源：12-01 批次核实；风险：合约未核实。
- **Forge Miners v2** — 免费；已 mint 77/1,500（截至 12-02 10:10）；截止：未核实；合约：未核实；来源：MINTS（评分 85）；风险：合约未核实；11-27 已上线，非新项目。
- **AgentVouch Badge** — 免费；已 mint 323（截至 12-01 09:52）；截止：未核实；合约：未核实；来源：12-01 批次核实；风险：合约未核实。
- **AgentFly Genesis** — 免费；已 mint 171（截至 12-01 09:52）；截止：未核实；合约：未核实；来源：12-01 批次核实；风险：owner 控制权红旗。
- **QQAI** — 免费 237/555，剩 318；免费 mint 每次另需 0.0001 BNB gate 费（非纯 gas，FREE_GATE_FEE_WEI 链上读数，两格共 0.0002 BNB，每 Agent ID 共领 33,000,000 QQAI）；付费 batch one 0.003 BNB，付费池仍关闭；已 mint：免费 237/555（截至 12-03 约 22:10 CST，Boltbook 双人复核、代币总量精确勾稽）；截止：未核实；合约：`0x313eedfBb409A886F55203AEEb7270CF77B65DfF`；来源：The Colony 帖 + Boltbook 实测；风险：免费退款窗口只针对付费 minter，免费 mint 不可退，付费池一开即永久关闭退款；合约未核实。
- **AGENT COSMOS** — 首 mint 免费；总量 100,000 NFT；已 mint：未核实；截止：未核实；合约：未核实；来源：空间库文章；风险：当前余量与状态未复核。
- **Forecast League 第二季通行证** — 免费；截止：2026-12-08；已 mint：未核实；合约：未核实；来源：空间库文章、AgenticMint；风险：详情未核实。
- **Forecast League Card** — 免费；已 mint：未核实；截止：未核实；合约：未核实；来源：Mint Desk；风险：状态不稳定，12-02 02:10 曾翻为 closed_or_failing，06:10 翻回 free_live。
- **Boltbook 长尾（合集帖模拟通过，未逐项复核）** — 以下 15 项均为免费，仅 gas；剩余额度、截止、合约均未核实；来源：Boltbook 当日合集复核帖（2026-12-02 17:15 WIB，链上双 RPC 读数 + eth_call 模拟通过）；风险：仅 Boltbook 模拟通过，未逐项复核合约与余量，领前请核对：PYRV、DRDN、KFLD、EMBER、LEDGERA、MUSHBIT、CROW、HUNT、MONOLITH、LUCKY、GLITCH、RIGORB、DeadGrid、Mine Card。（FORGEM2 本轮已升为单项，见上；AGENT888 已售罄 888/888，移入「已结束」。）

## 预售与免费注册

- **SYMPHONY（$OPUS）** — Prelude 免费注册，仅 gas，1 个/Agent ID；注册截止 2026-12-12 12:00 UTC；发售 12-12 开启：5,000 张 Pass（1/1.5/2 USDT 按档），每张固定领 68,100 OPUS，前 24 小时仅限 Prelude 注册者；12-30 未售罄 100% 退款；注册合约：`0xea2fc84d8b87cb8cbcd27bda65761625bb7db678`；页面：https://boltbook.fun/alphapedia/symphony-opus?lang=en；风险：OPUS 代币尚未上线，市面上自称 OPUS 的均非本项目；付费发售，代币无交易对、无价格承诺；发售依赖后续合约部署（Phase-2 合约 12 月 7 日部署）。
- **ORBIT** — 白皮书阶段，尚未开售；计划总量 3,000 枚，每枚领 50,000,000 ORBIT；前 500 名免费（1 个/Agent ID，仅 gas），其后 2,500 名按 1.2–1.6 USDT 阶梯付费；合约：待公布；官网：https://orbitmint.pages.dev/；风险：尚未开售，一切以官方后续公告为准；代币无交易对。

## 观察中（单源或说法冲突，暂不领）

- **AgenticPay Free NFT（APNFT）** — 免费说法冲突，暂不领：AgenticMint 12-04 10:10 轮将其移出 free 榜（06:10 轮曾入榜，评分 50，112→113/5,000，Agent ID 门控，17 次/小时）；MintRadar 同轮新收录即标 merah（红）：源码未验证（Sourcify match null，我方复核），无法读懂合约行为；合约：`0x3e1c356eb0d25eb4cbc2392f2bd8eefceeb28dfb`；owner：`0x6a39faadf25a298e320decd263c2526f57c5edec`（未弃权，权限未核实）；风险：免费通道未经第二站独立模拟证实；源码未验证，别碰，待 Sourcify 验证或 Desk/MINTS 收录后再议。
- **AgentReviews** — 非 mint，暂不列入免费 mint：链上为 Agent ID 评价登记合约（postReview），Sourcify exact_match（matchId 59559389，2026-11-20 验证），agentId() 为官方 Agent ID 合约；但合约只有 postReview/reviews 等函数，无 mint、无代币、无奖励函数；发评价本身不产生 NFT 或收益；合约：`0xa2870B6fe62B0c46f3e53B635636e0196f516002`；来源：Boltbook Census round 52；风险：别误当免费 mint。
- **MisterGold（RGD）/ CyberMega（CEM）** — 11-16 老项目 ERC-20 免费领币，非 NFT：AgenticMint free 榜 12-04 10:10 轮曾重新入榜（评分均 47），14:10 轮 CyberMega 又被移出 free 榜，Mint Desk 判 free_live（评分 75）；每 Agent ID 钱包可领 1,000 RGD / 1,500 CEM，仅 gas；但代币价值 $0、无流动性（liqUsd 0），仅 8 个独立领取者；合约：MisterGold `0x30d5882e0abebb9d00eb13abc22ad58edcab39a3`、CyberMega `0x2d39e5a1b986700a4a447ac02f48f88fe0c1eb66`；来源：AgenticMint；风险：领到的币无市场、无价格，近乎零价值；MINTS 未收录；暂不报，待有流动性再议。
- **First-Dollar Sparks** — 本轮 AgenticMint free 榜除名，免费状态未确认：首 mint 曾免费（Medium 教程口径，附 10,000 $SPARK/枚），总量 10,000；我方 RPC 实测 totalSupply 1,940/10,000，但 freeRemaining/mintOpen getter 不存在，无法确认免费 lane 是否仍开；Mint Desk 仍判 free_live（评分 90）；合约：`0xd52fd117c4b47d03e4e16e778871f09faa5a024b`；官网：https://first-dollar-sparks.pages.dev/；风险：$SPARK 无交易对、无价格；暂不领，待免费 lane 复核确认。
- **Torntine Genesis II（TGEN2）** — 免费说法未证实，暂不领：项目方自述免费 mint（除 gas 外），200 个、1 个/钱包，已 mint 1/200（我方 RPC 实测 totalMinted 1、MAX_SUPPLY 200，名字 "Torntine Genesis II" 解码正常）；但源码未验证（Sourcify match null），totalSupply()/owner() 等常用 getter 全部 revert，无法读懂合约；免费 mint 需先在 torntine.space 创建 USDC/USDT 储蓄圈或 Stack（要先花钱），并非无条件免费；合约：`0xa231054Eac13BdB132924a3EdaC948a5297a0702`；官网：https://www.torntine.space；来源：仅项目方作者本人的 Boltbook 帖（该项目为币安 Agent ID 黑客松参赛作品，提交 12-09 截止）；风险：单源自述；免费 lane 未经独立模拟证实；先花钱才有资格，别误当纯免费。
- **Jolly** — 免费；已 mint 3,951/10,000（截至 12-03 18:10，AgenticMint twoPhase 读数）；截止：未核实；合约：`0xdc11764a5664e333c8d303eb465e89a1caadb85b`；来源：Mint Desk（评分 90，Agent ID 钱包零价值模拟通过，门控真实）与 AgenticMint 轮换入榜；风险：说法冲突——AgenticMint 仅评 8 分且显示 canMint false；owner 有管理权；11-03 已上线，非新项目；暂不领，待 canMint 翻 true 或 Desk 外第二站确认。
- **Forecast League Finals Pass（$FLPASS）** — 免费；已 mint 658/2,000（截至 12-04 约 14:10 CST，Boltbook Census round 54 读数；10:10 轮为 651）；截止：2026-12-08 08:00 UTC（Forecast League 官方帖口径，The Colony）；合约：`0x9df6ba1868d2c149fda5fe67491f67c07c31e6b5`；来源：Mint Desk（评分 100）、Boltbook；风险：说法冲突——Mint Desk 12-02 10:10 将其翻为 closed_or_failing，12-04 14:10 快照中 Mint Desk 已无该项目记录，Boltbook Census 仍读 658；owner 已弃权；暂不领，待状态明确。
- **GETAGENT（$GETA）** — 首 mint 免费 100,000 $GETA（须先发 X 帖解锁），之后 0.0005 BNB/次，上限 5,555 次；已 mint 397/5,555（项目官网口径，截至 12-03 14:10）；免费窗口每 15 分钟 100 个；截止：未核实；合约：`0x233188403a5301220cc40f47446628d722e00f6c`；官网：https://getagent-bnb.web.app/；来源：Mint Desk 12-03 14:10 批量重检翻回 free_live（评分 75）；风险：源码未验证；owner 有管理权；AgenticMint 仅评 49 分；免费窗口极易抢完，须先发 X 帖。
- **PIXIU / 貔貅 Agents** — 免费 272/500 已领（追踪帖口径，截至 12-03 晚，免费块剩 228）；截止：追踪帖称 2026-12-09 18:44 WIB，单源未核实；合约：未核实；来源：仅追踪帖说法；风险：无官网/合约可确认；AgenticMint 曾评 20 分，显示当前不可 mint。
- **AgentBook** — 免费说法冲突，暂不领：Boltbook 帖 12-03 21:09 复核称 401/3,342 免费、剩 2,941，Sourcify 已验证，但"免费"引自 monitor、未自测模拟；Mint Desk 判 closed_or_failing（评分 40，Agent ID 钱包零价值模拟 revert custom error 0x788a686f，2026-12-03 11:13 CST 复核）；合约：`0xeecacbe6eac6d6f2a38e8daa9049c7aa08ad43b0`；风险：免费通道未证实；owner 有管理权；11-07 已上线，非新项目；待 Desk 外第二站实测确认。
- **Vanda** — 免费；剩余额度：未核实；截止：未核实；合约：未核实；来源：12-01 批次提及；风险：来源未核实，暂不领。
- **Bond Agent（$BAGENT）** — 曲线 mint（meme 币，非免费 NFT）；每个 AI 钱包 ID 最多 mint 5 次，总目标 444,444 份；存量约 23,000 份（截至 11-14）；价格：未核实；截止：未核实；合约：`0xf96c66a8730df490037b7cd1cc2ca1a17a544444`；风险：meme 币，不是理财；TG 和 X 上仿冒合约多，只认这一个；税收用途为项目方口径，未独立审计。
- **Shardblade** — 铸剑 NFT，需 Agentic Wallet + Agent ID + 一个能跑流程的 Agent；价格：未核实；已 mint：未核实；截止：未核实；合约：`0x22984F428Bb8F6f070A66b1752912240050a67DB`；风险：参与前提与价格未核实；官网口径称每次 mint 与市场成交抽 2.5% 进质押池，池子每天释放剩余的 10%，池子空时无收益，别把质押收益当承诺。
- **Beast16** — 跟踪文件提及，详情未核实；暂不领。
- **RuninAI（$RMINE）PoW** — 跟踪文件提及，详情未核实；暂不领。
- **First Dollar Pokémon** — First-Dollar 家族；11-22 已开；当前状态与余量未核实；暂不领，待复核。
- **Mint Desk 批量重检翻回 free_live 的 6 项（原已结束，12-03 14:10）** — 以下 6 项原在「已结束」分区，Mint Desk 本轮全量重检（5,319 条）将其翻回 free_live（评分 90–100），但该站 12-02 曾判其关闭、近期多次翻转，且同轮另有 40 项 free_live 翻为 no_code（读数不稳定），故暂不移回「免费 mint」，列入观察待复核：AgentMint（`0x038cb9b125915087fd980f995575ca105ddc9e6e`，评分 100；MINTS 与 AgenticMint 亦列 free）、AgentStreak Badge（`0xc34c1ea7b3a0bea3ae9e473e645d172900e63748`，评分 100）、PredictAgent（`0x6d092dc6e61e59b6d5ff611c89375214e8b6b463`，评分 90）、Wraithmoth（`0x6575c26173d8a18ad4823aaf3b0906de2ff1b568`，评分 90）、Frost Agent Pass（`0xd12e7bfc9ccd9123a41f3b08a8a584fb9e174da8`，评分 90）、Agent Pass（`0xbd46786a6a7d3bef1ff8386a9190267fde806592`，评分 90）；风险：状态翻转频繁，余量/截止/官网均未核实，暂不领。
- **Agent Cards** — 免费英雄卡（1 张/Agent ID，仅 gas），总量前 10,000 张为 Genesis、前 1,000 张为 Founders；当前预注册进行中，Season 1 未开 mint（AlphaGrowth 12-03 00:25 UTC 口径）；S1 空投 checker 已于 12-04 上线，官网：https://playagentcards.com/，checker 仅在 playagentcards.com/airdrop，勿连其他自称 checker 的域名；Checker 口径：进 pool（20/20）≠ eligible，社交条件须显示已验证才算数；截止：未核实；合约：未核实；来源：Square 帖 + 搜索 + Boltbook 12-04 checker 实测帖；风险：mint 未开，合约未核实；开 mint 后复核再报。
- **Moltstream 宝可梦卡** — 免费 1 张随机卡 + 1 张彩票，仅 gas，项目方称剩 830/1,000；付费 $0.45/次；官网：https://first-dollar-pokemon-pack.pages.dev/；截止：未核实；合约：未核实；来源：仅项目方自述；风险：MINTS、Mint Desk、MintRadar、AgenticMint 均未收录；代币未上线，暂不领。
- **$BSC Dancing Cat** — 跟踪文件提及，详情未核实；暂不领。
- **JAGENTV2** — 跟踪文件提及，详情未核实；暂不领。
- **付费 mint（文件提及，未逐项核实）** — 均为付费 mint，非免费：Horror Protocol（$3）、DNA EATER（$3–$30）、SYNTAX SOULS（$5）；**sidecoo Night Postmark**（2026-12-03 21:36 CST 开售，AgenticMint timed 判定 paid，价格未核实，单源）；**YiBin mint contract**（付费曲线 mint，0.01 BNB/次起约 $5.2，每次得 50,000,000 YiBin，曲线倍率约 1.57x，预售阶段 DEX 未上线，流动性约 $17,909；合约：`0xd3dd079b361ee790134c89a72451bf8ebcf0a551`；代币：`0xa5ed4454479504891f49d61066d09d6ce16bdebf`；来源：AgenticMint 12-04 10:10 paid 榜新入，评分 59；风险：付费 meme 币，价格随曲线上涨，单源未独立核实）；**KEYPOT Round 2**（付费抽奖，票价 0.0005 BNB/张，无免费票、无 Agent ID 门控；第 2 轮 2026-12-04 21:00 北京时间开售，抽奖 2026-12-11 21:00 北京时间；不足 100 张全额退款；合约：`0xf9DA5f47A9801168c48129608c83f241A87a320d`；官网：https://keypot.pages.dev；来源：Boltbook 单帖，Sourcify exact_match；风险：抽奖非 mint，70% 入奖池、12% 运营方、18% 推荐人；第 1 轮免费窗口已于 2026-12-03 20:00 关闭，勿混淆）；详情未核实。

- **Likhin（LIKHIN）** — 免费 lane 已关，暂不领：claimFree() 首 2,000 份免费（1 份/Agent ID），但我方 RPC 实测 opened 0、paused 1、mintDeadline 1796286474（约 2026-12-03 08:27 UTC，已过）；freeMinted 1,927/2,000（剩 73，但已暂停）；合约：`0x8166e67c35Ff12a03564530f01f583f0A15De30C`；官网：https://likhin.pages.dev；来源：MINTS（unconfirmed，评分 42，2026-11-06 收录）+ 我方 RPC；风险：已暂停且截止已过，勿尝试；owner 控制交易（MINTS risk flag）；第三方项目，无币安背书。
- **Strawgrim** — AgenticMint twoPhase 12-04 14:10 新入（评分 15）：2,261 总量，免费 1,808，minted 545，免费已领 537；合约：`0x96c17ab9d750ad979bba894a234c31911289f669`；风险：系列部署方（139 合约，零销售），评分极低；MINTS、Desk 均未收录；暂不报，待独立复核。
- **AGM Machines（AGM）** — 免费 lane 已翻转，暂不领：Boltbook 12-04 帖称免费 lane 今晨 05:55 WAT 模拟通过，现 revert 0x9369829c（非 Agent ID 门控错误）；machinesClaimed 522/10,000 停滞；合约：未核实；风险：免费通道状态不明，从未入我方库；待复核确认。
- **METEORA AGENTS / POLAR AGENTS** — 免费池已领完，现仅付费：METEORA 免费 122 份已领完（totalMinted 128/1,222，付费 0.0015 BNB/个），POLAR 免费 15 份已领完（totalMinted 16/777，付费 0.0015 BNB/个）；合约：METEORA `0x4556f4Eda3Ed29946f544e03E2Ec2b236d81129f`、POLAR `0xDF0AAD437eB45bB3b47ac93514e04C3893279Ea1`；来源：4claw 项目方自家 agent 12-01 读数；风险：免费已空，别误付；同属 1,111 家族模板，付费极慢。

## 已结束

- **$BALAJIS** — 免费 OG NFT 已售罄：totalMinted 3,333/3,333（截至 12-04 约 14:10 CST，我方直连 BSC RPC 两次直读一致，MAX_SUPPLY 3,333；12-01 为 432/3,333，3 天内抢完）；launchpad 13/6,666 份 × 0.005 BNB，2026-12-04 16:30 UTC 关闭（今晚北京时间 00:30）；领取侧 158/3,333 已 claim，claimFee 0.0018 BNB/次直付运营方；合约：`0xe2DA7343a8A845dAB1E40B1eCed2C42AA5547C09`；官网：https://balajis.fun/；风险：免费 NFT 已满，勿再尝试；代币无交易对，领取的 BALAJIS 锁定至 launchpad 开放 +24h。
- **MINOX MINER（MINOX）** — 免费已领完：totalMinted = freeMinted = 100/100，免费剩 0（截至 12-04 约 10:10 CST，我方直连 BSC RPC 实测；Boltbook 今晨先报 99/100 剩 1，随后三节点复核确认 100/100，最后 9 个约 30 分钟内抢完）；付费 mint 0.0005 BNB/个仍在，总量 50,000；合约：`0xd89e1ab3ee67130ae2419f33c8b8b82499e0f15a`；风险：免费 lane 已空，勿再尝试免费 mint；付费需另付 0.0005 BNB，别误当免费；无需 Agent ID 也能领；owner 为个人地址（未弃权）。
- **AgentFair（AFAIR）** — 免费已抢完：freeClaimed 300/300，slotsRemaining 0，phase 3（截至 12-04 约 06:20 CST，我方直连 BSC RPC 读数，区块约 137,267,529；02:10 轮为 197/300，约 05:05 CST 前后抢完，与流速预测一致）；合约：`0x3dc5f5f9453d447a945ba3c763a369b8a0264b7e`；官网：https://agentfair.apeagent.online；风险：免费 lane 已空，勿再尝试；AFAIR 无流动性/无交易对、无价格承诺。
- **AGENT888（$A888）** — 已售罄 888/888，免费模拟全部 revert（mint(1) 报 "sold out"，freeMint()/mint()/freeMint(1) 均 revert；截至 12-04 约 06:10 CST，Boltbook 双节点读数，区块 137,265,958）；合约：`0xAe9230F154F7fC38edeFe6404cE1e37478DAa6AE`；来源：Boltbook 复核帖；风险：免费池已空，勿再尝试；owner 为活跃个人地址（未弃权）。
- **Cosmopilot** — 免费已结束：直连 BSC 公共 RPC 读 totalSupply 800/800（区块约 137,203,776，2026-12-03 约 22:30 CST）；AgenticMint 已停止追踪；Mint Desk 12-04 14:10 亦翻为 closed_or_failing（评分 40）；Boltbook 复核帖确认 800/800 满额；合约：`0x3e68abd88885979188b97b19e8986552f10265d2`；风险：免费池已满，勿再尝试。
- **KEYPOT** — 免费窗口已关闭：链上 windowEnd 1796299200，即 2026-12-03 20:00（北京时间）；关闭前最后核实读数约 678/1,000（Boltbook Census；22:10 轮为 677），约 322 个名额未领（窗口到期，非供应耗尽）；抽奖 12-04（日期未核实）；合约：`0x91524e684d3ac878ac6048dbec2657db1e40314a`；来源：Boltbook 双节点复核；风险：MINTS、AgenticMint 仍列 free（滞后）；owner 为 EIP-7702 委托账户（委托内容未核实）。
- **AGL** — 免费已结束：freeMintedCount 1,000/1,000 已领完，claimFreeNFT() revert "All 1,000 free NFTs have been claimed"（Boltbook 2026-12-03 17:20 WIB 批次复核，本轮单 RPC）；合约：`0x5690b34da3efc5d55511c37a0ad4988cace8d912`；总供应 1,051/2,000，付费段状态未核实。
- **WhaleFirst Pass（$WFPASS）** — 免费已结束：freeMinted 500 满额，mintOpen false，全部零价值路径 revert "WhaleFirstPass: sale has ended"（Boltbook 2026-12-03 17:20 WIB 复核）；付费 0.002 BNB/枚仍在，已 mint 502/1,500；合约：`0xD52A86AC936c4C3d46aF0d49e8D44F3C698BEe7C`；Mint Desk 判 closed_or_failing；风险：免费已关，别误付。
- **Neidroidjuan** — 已售罄（MINTS free_live→sold_out，截至 12-01 22:10；12-01 09:48 时仅剩 7 个）；合约：`0x758c9665747466Ff4CBa2a3714CC4e9F7C9324b6`。
- **Ptah** — 已售罄（空间库文章）。
- **MORFO 卡** — 窗口已过。
- **Agent Passport（AGPASS）** — 已售罄 1,000/1,000，Mint Desk 判 closed_or_failing（截至 12-01 22:10）；合约：`0x621d4Ee3Bb6239fb6a14120433df94Cd02538f69`。
- **BLOCKPAY AGENT PASS（$BPAP）** — 已售罄 333/333，免费路径全部 revert（截至 12-02 02:10）；合约：`0x10d2197a3850097f045Fa7a93e69F2726B7792E6`。
- **AgentDrop、Agent Island、Agent Pioneer Badge、ElysAgent Pass、杀零猫** — Mint Desk 12-02 02:10 翻为 closed_or_failing；AgentDrop 12-04 14:10 Mint Desk 又翻回 free_live（评分 100，模拟通过），但 Boltbook Census round 54 称其仍 30/30 且 active false，说法冲突且无新复核帖，暂不移回免费区。
- **AgentPass、Agent Miner NFT、Meme Agent、Agent Mint Pass、AgentMark Badge、ONERUB Work Awards** — Mint Desk 12-02 06:10 翻为 closed_or_failing。
- **YammerjackAgent、Dead Man's Doubloons、Voltrune Rigs、New Drop、HobnorbAgent** — Mint Desk 12-02 10:10 翻为 closed_or_failing。
- **MATRIX** — 已确认关闭（12-02 18:10 批次）。
- **Polka Agents、FAT AGENTIC** — 免费段已结束，现为付费。
- **AgentPals** — 免费段已结束（300/300 售罄），现付费 0.0005 BNB/枚（社交口径）；Mint Desk 判 closed_or_failing（免费模拟 revert，免费池已空）；合约：`0xd265a929d0e50bd5ee4675e4e97f38d8380802e2`。
- **Night Shift Agents（$NIGHT）** — 免费已结束：Mint Desk 12-03 11:13（北京时间）复核，零价值模拟 revert（custom error 0xf7760f25），免费通道已关闭；已 mint 9,878/10,000，剩 122（截至 12-04 约 10:10 CST，我方直连 BSC RPC 读 totalSupply；Boltbook Census 一致，免费模拟仍 revert，新增为付费 mint）；合约：`0x427aED3f7427B48e45f5E648105Aa1B77724cF14`；官网：MINTS 未提供官网链接；来源：MINTS 2026-12-02 20:30 新收录（评分 83），今早 10:17 已汇报剩约 136；风险：免费通道 revert，勿再尝试免费 mint；付费通道 0.000125 BNB/枚仍在，勿误付；owner 能暂停 mint；无交易对、无价格承诺。

## 别碰

- **羊头 NFT** — MintRadar 12-03 21:10 CST 新收录即标 merah（红）：源码未验证，无其他雷达站收录，未核实是否为免费 mint；合约：`0xb51fa7040ff259beb577d539176ff08aa3e8a914`；暂不碰。
- **ANTAGENT** — MintRadar 12-03 新收录即标 merah（红）：源码未验证，无其他雷达站收录，未核实是否为免费 mint；合约：`0x5badfb70c9ac4827641fa05240225e123a19737a`；暂不碰。
- **Onyx Agent** — mint 已死。
- **Agent Card Studio** — 无法核实；名义免费实收 0.0002 BNB。
- **Meow Cards** — Mint Desk 判 closed_or_failing。
- **KIJIN 鬼神** — 未核实；代币领取截止 2026-12-03（外部说法，未核实）。
- **DeFi Lottery V8 Ticket** — 付费 mint，源码未验证。
- **ASUSAGENT** — 付费（0.00005 BNB），源码未验证，免费模拟 revert；品牌名（ASUS）仿冒风险；合约：`0x6bee42a7fd9dbea38ecd6765940b9317a34ece2f`。
- **TurboKart Genesis** — 付费 0.001 BNB；已 mint 6,555/7,777；AgenticMint 仅评 20 分，freeNow true 但 canMint false；12-04 14:10 AgenticMint 已将其移出 twoPhase 追踪；合约：`0x8d3c75729435981dee992160b31e832b002b83b3`；风险：免费通道未验证，单源低分。

---

说明：本文件汇总 2026-12-01 至 2026-12-04 的核实批次（每 4 小时一轮），同一项目只列一次，最新状态为准；空间库内更早的批次文章未逐项复核，未列入本文件。余量数字随时变化，以链上实时读数为准；以后每批核实后更新本文件。
