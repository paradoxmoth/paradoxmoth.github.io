# Paradox Moth：技术方案

每日辩题 Web App。网址：`https://paradoxmoth.github.io`

## 1. 产品范围（MVP）

- 每天一个辩题，分正方和反方
- 每一方：一句论点，加 1–2 条引用（文学作品或电影台词），每条标注出处
- 语言切换：English / 简体中文 / Deutsch，多选，至少选一种；选择保存在本地
- 往期辩题列表，可以按日期查看
- 不做：登录、评论、投票、歌词

## 2. 技术栈

| 层 | 选择 | 理由 |
|---|---|---|
| 框架 | Vite + React + TypeScript | 轻量，Claude Code 熟悉，纯静态 |
| 样式 | Tailwind CSS | 写得快，响应式方便 |
| 路由 | React Router | 只有 `/`、`/archive`、`/d/:date` 三个页面 |
| 数据 | 仓库里的 JSON 文件 | 不需要后端和数据库 |
| 校验 | zod + 一个 Node 脚本 | 防止缺语言、缺出处、日期重复 |
| 部署 | GitHub Pages，组织 `paradoxmoth` 下的仓库 `paradoxmoth.github.io` | 免费，网址里没有个人用户名，见第 11 节 |
| 设计 | 参考 Anthropic 的设计美学，见第 10 节 | 温暖、克制、文学感 |

**"每日更新"不需要定时任务**：前端按用户的本地日期去取对应的辩题。内容提前写好、push 上去就行。

## 3. 目录结构

```
paradoxmoth.github.io/
├─ content/
│  └─ topics/
│     ├─ 2026-12-01.json
│     └─ ...
├─ scripts/
│  └─ validate-content.ts     # 校验所有 JSON
├─ docs/
│  └─ content-prompt.md       # 批量生成辩题用的 AI 提示词
├─ src/
│  ├─ data/schema.ts          # zod schema + TS 类型
│  ├─ data/loadTopics.ts      # import.meta.glob 读取 content/topics
│  ├─ components/
│  │  ├─ LanguageToggle.tsx
│  │  ├─ SideCard.tsx         # 正方 / 反方卡片
│  │  └─ QuoteBlock.tsx
│  ├─ pages/Today.tsx
│  ├─ pages/Archive.tsx
│  ├─ pages/TopicDetail.tsx
│  └─ App.tsx
└─ package.json
```

## 4. 数据结构

```ts
type Lang = "en" | "zh" | "de";
type Tri = { en: string; zh: string; de: string };

interface Quote {
  kind: "literature" | "film";
  originalLang: "en" | "zh" | "de" | "other";
  original?: string;          // 原文（不是三种语言之一时填，如拉丁文）
  text: Tri;                  // 三语版本
  source: {
    work: string;             // 作品名
    creator: string;          // 作者 / 导演
    year?: number;
    locator?: string;         // 章节、幕、行号
    translation?: Partial<Record<Lang, string>>; // 所用译本，如 "Luther 1912"
  };
  publicDomain: boolean;
}

interface Side {
  claim: Tri;                 // 一句话论点
  quotes: Quote[];            // 1–2 条
}

interface Topic {
  date: string;               // YYYY-MM-DD，唯一
  question: Tri;
  pro: Side;
  con: Side;
  tags?: string[];
}
```

### 示例（content/topics/2026-12-01.json）

```json
{
  "date": "2026-12-01",
  "question": {
    "en": "Does more knowledge make us happier?",
    "zh": "知识越多，人就越幸福吗？",
    "de": "Macht mehr Wissen uns glücklicher?"
  },
  "pro": {
    "claim": {
      "en": "Knowledge gives us power over our own lives.",
      "zh": "知识让我们掌控自己的人生。",
      "de": "Wissen gibt uns Macht über unser eigenes Leben."
    },
    "quotes": [
      {
        "kind": "literature",
        "originalLang": "other",
        "original": "Ipsa scientia potestas est.",
        "text": { "en": "Knowledge itself is power.", "zh": "知识本身就是力量。", "de": "Wissen selbst ist Macht." },
        "source": { "work": "Meditationes Sacrae", "creator": "Francis Bacon", "year": 1597 },
        "publicDomain": true
      }
    ]
  },
  "con": {
    "claim": {
      "en": "The more we know, the more we see what is wrong.",
      "zh": "知道得越多，看到的痛苦也越多。",
      "de": "Je mehr wir wissen, desto mehr Leid sehen wir."
    },
    "quotes": [
      {
        "kind": "literature",
        "originalLang": "other",
        "text": {
          "en": "For in much wisdom is much grief: and he that increaseth knowledge increaseth sorrow.",
          "zh": "因为多有智慧，就多有愁烦；加增知识的，就加增忧伤。",
          "de": "Denn wo viel Weisheit ist, da ist viel Grämens; und wer viel lernt, der muß viel leiden."
        },
        "source": {
          "work": "Ecclesiastes", "creator": "Bible", "locator": "1:18",
          "translation": { "en": "KJV", "zh": "和合本", "de": "Luther 1912" }
        },
        "publicDomain": true
      }
    ]
  }
}
```

## 5. 核心逻辑

- **今天是哪题**：用浏览器本地日期（`YYYY-MM-DD`）找对应文件；找不到就显示最近一个过去日期的辩题。
- **不剧透未来**：Archive 页只列出日期 ≤ 今天的辩题。（文件是公开的，懂行的人能看到，MVP 不在意。）
- **语言切换**：状态 `Lang[]`，默认 `["en"]`（只显示英文），用户可以自己加选，最多三种同时显示；存进 localStorage（读写放进 try/catch）；至少保留一种。多选时同一段内容按 EN → 中 → DE 的顺序上下排列，各语言用不同字体和颜色区分。
- **布局**：桌面端正反方左右两栏，手机端上下排列。

## 6. 内容校验脚本（`npm run validate`）

检查项：
1. 每个文件都通过 zod schema
2. 文件名 = `date` 字段，日期不重复
3. 三种语言都不为空
4. `kind: "film"` 的引用：英文不超过 20 个词，且 `publicDomain` 必须是 false
5. 每方 1–2 条引用
6. 列出未来 30 天里缺题的日期，提醒补内容（只警告，不算失败）
7. `motif.id` 必须是已有插图之一（见 `src/illustrations/catalog.ts`），分类要对得上

接到 GitHub Actions 部署流程里（见第 11 节）：先 `npm run validate` 再 build，校验不过就不部署。

## 7. 内容生产流程

1. `docs/content-prompt.md` 存一份固定的提示词：一次生成 20 题，按上面的 JSON 格式输出，优先用公版文学，标明译本，电影台词只取一句短的
2. 人工核对：出处是否真实、译文是否用了经典译本、正反两方是否势均力敌。自译和待核实的条目记在 `docs/review-checklist.md`
3. 放进 `content/topics/`，跑 `npm run validate`，然后 push

## 8. 里程碑

| # | 内容 | 完成标准 |
|---|---|---|
| M1 | 项目骨架 + schema + 3 个示例题 | 本地 `npm run dev` 能看到今天的题 |
| M2 | 语言多选切换 + 本地记忆 | 刷新后选择不丢 |
| M3 | 往期列表 + 详情页 | 能按日期浏览 |
| M4 | 校验脚本 + 内容提示词 + 30 题 | `npm run validate` 通过 |
| M5 | 部署到 GitHub Pages | 手机上能打开 `paradoxmoth.github.io` |

以后可以加：分享卡片图片、PWA（加到主屏幕）、投票（到时候再上 Supabase）、德语生词标注。

## 9. 给 Claude Code 的开场提示（可直接粘贴）

> 读一下 PLAN.md。先完成 M1：用 Vite + React + TypeScript + Tailwind 搭项目骨架，按第 4 节写 zod schema 和类型，按第 3 节建目录，把第 4 节的示例题放进 content/topics/，再写两个示例题（日期分别设为今天和昨天），让首页显示今天的辩题。先不做语言切换，三种语言全部显示即可。从一开始就按第 10 节的设计规范，把颜色和字体写进 Tailwind 主题。完成后告诉我怎么在本地运行。

## 10. 设计规范

参考：Refero 上收录的 Anthropic 设计系统
https://styles.refero.design/style/d469cba4-c448-4a43-a033-883f8bfcdc42

整体感觉是一份暖色调的"研究出版物"：羊皮纸色的底，正文用衬线体，界面元素用无衬线体，唯一的彩色是陶土橙。层次靠底色深浅和细线来区分，不靠阴影。配图是复古博物学图鉴的风格。

> 只借鉴风格，不使用 Anthropic / Claude 的名字、logo、专有字体或原站配图。

### 10.1 颜色（写进 Tailwind v4 的 `@theme`）

| Token | 色值 | 用途 |
|---|---|---|
| `slate` | `#141413` | 正文、标题、页脚背景 |
| `slate-2` | `#3D3D3A` | 深色区域里的边线 |
| `cloud-dark` | `#87867F` | 描边按钮、中等对比度的分隔线 |
| `cloud` | `#B0AEA5` | 未选中的导航、大字号的次要文字 |
| `stone` | `#CCCBC8` | 细边线、区块分隔线 |
| `oat` | `#E3DACC` | 分组面板 |
| `manilla` | `#F5E3C7` | 当日辩题的主卡片底色 |
| `ivory` | `#F0EEE6` | 页面背景 |
| `ivory-light` | `#FAF9F5` | 卡片、浮层 |
| `clay` | `#D97757` | 唯一的彩色：主按钮、选中态 |
| `clay-deep` | `#C6613F` | clay 的 hover / 按下态 |

规则：不用冷灰色、蓝色和纯白色。小字号的次要文字用 `cloud-dark` 或更深的颜色，保证对比度。

**正反方怎么区分（不靠第二种彩色）：**
- 正方：`clay` 色的细竖线和小标签，卡片底色 `ivory-light`
- 反方：`slate` 色的细竖线和小标签，卡片底色 `oat`
- 再配合标签文字（PRO / 正方 / DAFÜR，CON / 反方 / DAGEGEN），色盲用户也能分清

### 10.2 字体（全部用古典字体，均为 Google Fonts 免费字体）

| 用途 | 字体 |
|---|---|
| 首页大号辩题、品牌名 | Cormorant Garamond（500 / 600） |
| 正文、论点、引用、按钮、页脚（英 / 德） | EB Garamond（400–600 / italic），用旧式数字 |
| 标签、小标题 | EB Garamond 小型大写字母（all-small-caps），字距 0.12em |
| 中文 | Noto Serif SC（宋体风格，400 / 600） |

不用无衬线体和等宽体。字号阶梯：12 / 16 / 20 / 24 / 36 / 61 / 68px。正文 20px；首页辩题用 61–68px（手机端约 36px）。中文行高放到 1.8（大标题 1.4）。

### 10.3 布局与组件

- 4px 基础单位，最大宽度 1280px；区块之间间距 80–120px，卡片内边距 24–32px
- 首页是不对称的两栏：左边大号无衬线的辩题，右边衬线体的一段导语，加上当日配图
- 卡片圆角 24px；实心按钮只有下方两个角是 8px 圆角，描边按钮 12px；导航、链接、小标签不加圆角
- 文中链接一直带下划线，像印刷品那样
- 底色分三层：`ivory` 页面 → `ivory-light` 卡片 → `manilla` 当日主卡片
- 全宽的深色页脚（`slate`）是整个页面唯一的深色区域
- **LanguageToggle**：三个按钮 `EN · 中 · DE`，未选中时是 `cloud-dark` 描边，选中时 `slate` 底配 `ivory-light` 字
- **多语言排列**：同一段的几种语言上下叠放，第一种是正常字号，后面的小一号、颜色淡一级

### 10.4 配图：博物学图鉴风格

每个辩题配一张主题插图，题材从四大类里选，用 `motif` 字段标注：

| 类别 | 例子 |
|---|---|
| 建筑 | 柱式（多立克 / 爱奥尼 / 科林斯）、拱、穹顶剖面、楼梯平面图 |
| 哲学 | 沙漏、天平、烛台、地球仪、洞穴、迷宫 |
| 生物 | 蛾与蝴蝶、鹦鹉螺、放射虫、蕨类、种子剖面、骨骼 |
| 几何 | 柏拉图多面体、黄金螺线、圆规作图、星盘、密铺图案 |

图从哪里来，分两条线：
1. **自己画的 SVG 线稿（主力）**：几何、建筑、部分哲学物件都适合让 Claude Code 直接用 SVG 画成细线条的雕版风格。好处是没有版权问题，而且能做动画（见 10.5）。
2. **公版图鉴扫描图（生物类）**：海克尔《自然界的艺术形态》（1904）、Biodiversity Heritage Library、Byrne 版《几何原本》（1847）等已进入公版。处理成和 `ivory` 底色协调的暖色调后使用，并在页脚注明来源。

数据结构加一个字段：

```ts
interface Topic {
  // ...
  motif: { category: "architecture" | "philosophy" | "biology" | "geometry"; id: string };
}
```

`src/illustrations/` 下每个 `id` 对应一个 React 组件（SVG）或一张图片。辩题和配图解耦，同一张图可以给多个辩题复用。

### 10.5 交互：鼠标放上去会动

完全做得到，而且 SVG 线稿特别适合。按投入从小到大：

| 效果 | 例子 | 实现方式 |
|---|---|---|
| 线条描绘 | 进入页面或 hover 时，柱子 / 螺线像被笔一笔一笔画出来 | SVG `stroke-dasharray` + `stroke-dashoffset` 过渡，纯 CSS |
| 局部微动 | hover 时蛾子翅膀轻轻扇动、天平左右摇摆、沙漏翻转 | 把 SVG 部件拆成 `<g>`，用 CSS transform 或 Motion 做动画 |
| 跟随鼠标 | 插图跟着鼠标轻微倾斜或视差位移，多面体缓慢旋转 | Motion（原 Framer Motion）的 `useMotionValue` / `useSpring` |
| 真 3D | 可以拖动旋转的二十面体、穹顶 | react-three-fiber（three.js），较重，放到后期再做 |
| 联动 | hover 正方卡片时插图向左倾，hover 反方卡片时向右倾（比如天平） | 全局 hover 状态 + 上面任意一种方式 |

动效规则：
- 动作慢、幅度小、有阻尼：时长 300–800ms，用 ease-out 或弹簧曲线，不弹跳，不闪烁
- 每屏最多一个"主角"在动，正文永远不动
- 遵守 `prefers-reduced-motion`：用户关闭动效时只保留静态图
- 手机上没有 hover：改成滚动到可见时播放一次，或者点击触发
- 技术栈加一个依赖：`motion`（React 动画库）。3D 等 M5 之后再决定要不要加

### 10.6 里程碑调整

- M1–M3 不变，先用一张静态 SVG 占位
- **M3.5（新增）**：做 4 张 SVG 插图（每类一张），实现线条描绘和 hover 微动，加上 reduced-motion 处理
- M5 以后可选：跟随鼠标的视差、3D 多面体

### 10.7 品牌：Paradox Moth

- 名字：**Paradox Moth**，页面上写作 "Paradox Moth"，Cormorant Garamond 600
- Logo：一只 SVG 线稿蛾子，**左右翅膀花纹不对称**（一边几何纹样，一边有机纹样），暗示正反两面。hover 时两边翅膀各扇一下，节奏错开
- favicon：同一只蛾子的简化版，单色 `slate`
- 页头：左边 logo 加名字，右边日期和语言切换

## 11. 部署：GitHub Pages

### 一次性设置（手动）
1. 在 GitHub 上新建一个免费组织（Organization），名字 `paradoxmoth`
2. 在组织下新建公开仓库，**仓库名必须是** `paradoxmoth.github.io`
3. 仓库 Settings → Pages → Source 选 **GitHub Actions**

### 项目配置（交给 Claude Code）
- 网站部署在根路径，`vite.config.ts` 里的 `base` 保持默认的 `/`
- **刷新页面 404 的问题**：GitHub Pages 不认识 `/archive` 这类前端路由。build 后把 `dist/index.html` 复制一份成 `dist/404.html`，这样任何地址都会加载 app，再由 React Router 接管
  - `package.json`：`"build": "vite build && cp dist/index.html dist/404.html"`
- 内容 JSON 在构建时打包进去，所以每次新增辩题都要 push 一次来触发部署

### 自动部署工作流 `.github/workflows/deploy.yml`
push 到 `main` 时触发，步骤：
1. checkout → setup-node（Node 22；Node 20 已于 2026 年 4 月停止维护）→ `npm ci`
2. `npm run validate`（失败就停止）
3. `npm run build`
4. `actions/upload-pages-artifact`（目录 `dist`）
5. `actions/deploy-pages`

权限需要 `pages: write` 和 `id-token: write`，environment 设为 `github-pages`。

### 以后想换域名
买了域名之后，在 Settings → Pages → Custom domain 里填上，再在域名商那边加 DNS 记录即可，代码不用改。
