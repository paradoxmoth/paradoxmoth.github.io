# 批量生成辩题的提示词

每次生成 20 题。把下面「提示词」整段复制给 AI，替换开头的 `{起始日期}` 和 `{已有辩题}`，然后按「人工核对」逐条检查，最后放进 `content/topics/` 跑 `npm run validate`。

---

## 提示词

````
你在为一个每日辩题网站写内容。每天一个问题，分正方和反方，每一方用一句话论点，再配 1–2 条真实的文学引文或电影台词，全部提供英文、简体中文、德文三种语言。

请从 {起始日期} 开始，按日期连续生成 20 题，每题一个 JSON 对象，整体输出成一个 JSON 数组，不要输出任何其他文字。

## 已有辩题（不要重复或换个说法再出一次）
{已有辩题：把已有问题的英文列在这里，一行一个}

## 每题的格式
{
  "date": "YYYY-MM-DD",
  "question": { "en": "...", "zh": "...", "de": "..." },
  "pro": {
    "claim": { "en": "...", "zh": "...", "de": "..." },
    "quotes": [ <引文，1–2 条> ]
  },
  "con": { 同上 },
  "tags": ["一两个英文小写标签"],
  "motif": { "category": "...", "id": "..." }
}

引文的格式：
{
  "kind": "literature" 或 "film",
  "originalLang": "en" | "zh" | "de" | "other",
  "original": "原文（只有当原文不是英/中/德时才填，比如拉丁文、法文）",
  "text": { "en": "...", "zh": "...", "de": "..." },
  "source": {
    "work": "作品名",
    "creator": "作者或导演",
    "year": 出版或上映年份（数字，古代作品可省略）,
    "locator": "章节、幕、行号（能给就给）",
    "translation": { "en": "所用英译本", "zh": "所用中译本", "de": "所用德译本" }
  },
  "publicDomain": true 或 false
}

## 规则
1. 问题要能用「是 / 否」回答。正方 = 回答「是」，反方 = 回答「否」。
2. 两边势均力敌，不要一边明显是对的。论点各一句，简短、具体。
3. 引文必须真实存在，逐字准确。宁可少写，不要编造或「大意」改写。不确定的引文不要用。
4. 优先用公版文学：中国古典（论语、道德经、庄子、孟子……）、莎士比亚、圣经、歌德、席勒、尼采、狄更斯、王尔德、古罗马作家等。
5. 译文优先用经典译本，并在 translation 里写明（比如英译 Legge、KJV、Bayard Taylor；中译 朱生豪、和合本；德译 Schlegel、Luther 1912、Richard Wilhelm）。
   如果某种语言没有你确定的经典译文，就自己翻译，并且不要在 translation 里写这个语言——空着就表示「站内自译」。
6. 原文是三种语言之一时，那种语言的 text 必须是原文本身。
7. 电影台词：每题最多一条，只取一句，英文不超过 20 个词，publicDomain 必须是 false。
8. 不用歌词。不用网上流传但出处可疑的「名言」（比如很多被安在爱因斯坦、马克·吐温名下的话）。
9. 同一作者在 20 题里最多出现 2 次。
10. motif 只能从下面二十四个里选，按题意挑最贴切的；20 题里尽量多用不同的，相邻两天不要重复：
    - architecture / "ionic-column" —— 学问、制度、权力
    - architecture / "arch"         —— 传统、传承、承重与支撑
    - architecture / "dome"         —— 理想、天、自由、宏大的抱负
    - architecture / "staircase"    —— 开始、重复、进退、过去
    - architecture / "bridge"       —— 友谊、连接、距离、旅程
    - architecture / "lighthouse"   —— 警醒、勇气、远行、陌生人
    - philosophy   / "scales"       —— 公正、取舍、权衡
    - philosophy   / "hourglass"    —— 时间、当下、等待、死亡
    - philosophy   / "labyrinth"    —— 选择、道路、迷失与寻找
    - philosophy   / "candle"       —— 光明与无知、家、短暂的生命
    - philosophy   / "book"         —— 书、诗、艺术
    - philosophy   / "masks"        —— 外表、身份、真诚与伪装
    - biology      / "nautilus"     —— 成长、积累、人性
    - biology      / "luna-moth"    —— 梦、变化、短暂、美
    - biology      / "fern"         —— 生命、自然、经验、生长
    - biology      / "oak"          —— 年岁、家庭、根基
    - biology      / "honeybee"     —— 工作、群体、细节
    - biology      / "dandelion"    —— 青春、时机、春天、散落
    - geometry     / "astrolabe"    —— 命运、方向、星辰、导航
    - geometry     / "golden-spiral" —— 美、比例、秩序
    - geometry     / "icosahedron"  —— 科学、理性、可能性
    - geometry     / "compasses"    —— 尺度、分寸、数学
    - geometry     / "orrery"       —— 权力、运气、音乐、宇宙的秩序
    - geometry     / "knot"         —— 爱、纠缠、始终如一
    写法：{ "category": "biology", "id": "luna-moth" }
11. 中文行文自然，不要翻译腔；德文用现代正字法（引文原文保持原样）。
````

---

## 人工核对（每题都要过一遍）

- [ ] **出处真实**：作品、作者、年份、章节都对得上，引文逐字核对过原文
- [ ] **译本属实**：`translation` 里写的译本确实是这句译文的来源；自译的语言没有写译本名
- [ ] **正反平衡**：两边都有说服力，正方确实回答「是」
- [ ] **电影台词**：英文 ≤ 20 词，`publicDomain: false`
- [ ] **没有歌词**，没有出处可疑的「名言」
- [ ] **不重复**：和已有辩题不撞题
- [ ] 放进 `content/topics/YYYY-MM-DD.json`，文件名和 `date` 一致
- [ ] `npm run validate` 通过，然后 push

自译或待核实的条目记在 [`review-checklist.md`](./review-checklist.md)，核对完就从清单里划掉。
