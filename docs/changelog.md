---
prev:
  text: 总时间线
  link: /timeline
next:
  text: 最初伊甸园
  link: /history/origin
---

# 更新日志

> 伊甸园史记文档站的版本变更、内容重构与工程实现记录。
>
> 项目仓库：[xiguaooo/edyn_doc](https://github.com/xiguaooo/edyn_doc)
>
> 本日志按提交日期倒序编排：日期即提交日期，每个条目末尾附仓库中的对应提交；尚未提交的改动不预先写入。

## 2026-12-06

### 工程修复：换行误报、CI 校验、跨平台缩略图与样式拆分

- `evidence:check` 不再把 Windows 上的 CRLF checkout 误判为「清单不同步」：比较前归一化换行，并新增 `.gitattributes` 把 `evidence-manifest.ts` 固定为 LF。
- CI 在 `docs:build` 前显式跑 `evidence:check`，清单未提交时不再因 `prebuild` 自动重生成而全绿。
- 缩略图改由 `sharp` 生成，Windows / macOS / Linux 行为一致，补 EXIF 方向纠正，单张失败以非零码退出；`sharp` 仅作 devDependency。
- 样式 `style.css`（2534 行）按区域拆成 `base` / `chrome` / `doc` / `home` / `evidence` / `lightbox` / `responsive` 七个文件，`index.ts` 按序引入，拼接后与原文件逐字节等价；灯箱失败提示样式随 `.lb-error` 迁入 `lightbox.css`。
- `ReadingProgress.vue` 卸载时移除 `body.is-scrolled` 并重置滚动标记，避免状态残留。
- 去掉 `EvidenceImage` / `EvidenceGallery` / `ArchiveHome` 缩略图 `<img>` 写死的 `width="440" height="440"`，避免方形固有宽高比让保持比例的缩略图变形；显示尺寸仍由 CSS 与 `object-fit` 控制。
- 同步 `README.md`、`AGENTS.md` 的目录树、命令与文件清单；`.temp/` 加入 `.gitignore`。

**验证：** `npm run evidence:check` 通过（含 CRLF 归一化回归）；`npm run evidence:thumbs` 跳过 222 张已有缩略图；`npm run docs:build` 通过。

## 2026-12-04

### 应当事人要求下架 06-12 至 07-13 的记述与材料

- 移除 `rebirth.md` 的 06-12 至 07-13 小节（含 07-10 二群申诉）与时间线对应两行，原位只留一行移除说明。
- 截图档案下架 image64–image69（底本材料 219→213，总数 228→222）；编号保留为空号，`DOCUMENTED_GAPS` 登记断号，校验对其放行。
- 更新日志中对应的历史条目一并移除。
- 附录同步：`evidence/index.md` 的构成说明与编号规则、`structure.md` 底本词条、README 总数；`foreword.md` 的「Word 内嵌截图 219 张」指底本本身，维持不变。

**提交：** [`3ebafd8`](https://github.com/xiguaooo/edyn_doc/commit/3ebafd8) · `docs: 应当事人要求下架 06-12 至 07-13 记述与材料`

### 灯箱与首页修复

- 灯箱加载失败不再驻留缓存，舞台显示失败提示与重试按钮，预取同样容忍失败。
- 灯箱补上焦点管理：打开时聚焦关闭按钮、Tab 在灯箱内循环、关闭后归还焦点；缩略图条改为 `tabindex="-1"`，避免 228 个按钮占满 Tab 链。
- 关闭灯箱时断开 ResizeObserver、重开时重建，修复重开后尺寸不再更新。
- 正文图片链接放行修饰键与非左键点击，恢复「新标签打开原图」。
- 首页预览带补上缩略图回退的一次性守卫；滚动监听改为 rAF 合帧。
- `<EvidenceImage>` 引用校验改为先取标签再提取 id，属性顺序不再影响检查。

**提交：** [`95dea4d`](https://github.com/xiguaooo/edyn_doc/commit/95dea4d) · `fix: 灯箱加载失败与焦点、首页回退与滚动节流、manifest 校验放宽`

### 更新日志改为按提交编排

- 对照 git 历史重写全站更新日志：日期标题改为提交日期，剔除 10-30、09-20 两个没有提交的日期（其工作实际随 10-31 的提交落地）。
- 每个条目末尾附对应提交链接；合并与杂务提交并入相关条目，不再单列。
- 合并 11-01 同一提交下的四个子条目并压缩为结论句，旧日志的冗长实现叙述改由提交 diff 承载。
- `AGENTS.md` 补充日志格式约定：不预先记录未提交的改动，条目与提交一一对应。

**提交：** [`111637c`](https://github.com/xiguaooo/edyn_doc/commit/111637c) · `docs: 更新日志按提交重写，AGENTS.md 补充日志格式约定`

## 2026-11-01

### 全站视觉重写、滚动性能优化与灯箱重构

- **滚动**：纸纹从全屏 `mix-blend-mode` 噪点层改为画布背景 SVG 噪声，顶栏与侧栏撤掉 `backdrop-filter`；阅读进度条改为直接写 `transform`，不再逐帧触发组件更新。
- **图片体积**：新增 `scripts/evidence-thumbs.mjs`，为 228 张原图生成 440px 缩略图；首页预览带、图库、正文插图、灯箱缩略图条全部改用缩略图，原图只在灯箱正片与「打开原图」时加载。首页首屏图片传输 832 KB → 205 KB。
- **图库与灯箱**：卡片加 `content-visibility: auto`；缩略图条按可视范围懒载；切换图片改为「先解码、后换图」并在左右各预取两张；双击定点放大、拖拽平移、`← → Esc + - 0` 快捷键。
- **视觉系统**：重写 `style.css` 的色板与三级投影、宣纸底纹、玻璃顶栏、正文排印、侧边栏与大纲，深色模式单独定色。
- **首页与组件**：重写 `ArchiveHome.vue`（逐字标题、跟随指针的暖光、3D 印章、章节行与预览带）；新增 `ReadingProgress.vue`。
- **响应式**：断点重排为 1600 / 1280 / 1180 / 1080 / 900 / 760 / 480，并补 `max-height` 分支；超宽屏版心放宽到 1240px。
- **站点标识**：`mark.svg` 改为「纸卡 + 朱印 + 玻璃放大镜」构图，镜片内是底层画面的真实放大。

**验证：** 4 倍 CPU 降速下首页滚动 49→61 fps、图库页 37→56 fps；站内链接与锚点 1308 处失效 0；构建通过。

**提交：** [`c0f2dd1`](https://github.com/xiguaooo/edyn_doc/commit/c0f2dd1) · `feat: 全站视觉重写、滚动性能优化与灯箱重构`

### 附录页清理与同步

- 「管理变动索引」补齐 08-30 散伙、09-23 群公告处置（注明据记录者转述）与 10-07 平台封禁三行，与正文终点对齐。
- 「群体演变」补「伊甸园分部、分部群」一行；「史记中的常用词」补「反转」「续记」「底本」三条。
- 截图档案页的提醒语删去声明式表述，只保留原图未打码的事实说明；前言页的编写者署名调整为不点名写法。
- `AGENTS.md` 新增附录同步约定：章节变动须在同一提交内同步四个附录页，并写明附录写作体例。

**验证：** `npm run evidence:check` 与构建通过。

**提交：** [`8f66d4d`](https://github.com/xiguaooo/edyn_doc/commit/8f66d4d) · `docs: 附录页清理同步，AGENTS.md 增加附录同步约定` · [`9b14d43`](https://github.com/xiguaooo/edyn_doc/commit/9b14d43) · `docs: 调整前言页编写者署名`

### 卷四正文按「叙述 / 解释分离」重写

- 删除叙述段中的说明性表述，撤下正文中间的解释性小节，叙述内容并入对应事件段。
- 卷末改为「阶段小结：从群内管理到平台处置」与「历史解释：记录断裂与私人关系的公共化」两节，解释按主题分五段。

**验证：** `npm run evidence:check` 与构建通过；timeline 引用的卷四锚点全部有效。

**提交：** [`d9cb63c`](https://github.com/xiguaooo/edyn_doc/commit/d9cb63c) · `docs: 卷四正文按「叙述 / 解释分离」重写`

### 站点标识精修与续记表述修订

- `mark.svg` 改为 1024 画布：纸面格纹底纹、左上柔光与边缘暗角，16px favicon 与导航小尺寸下仍可辨。
- 续记部分删去说明性表述，「续记的史料边界」小节删除，群内议论的转述改为引注形式。

**提交：** [`81701f5`](https://github.com/xiguaooo/edyn_doc/commit/81701f5) · `docs: 续记表述修订；feat: 站点标识精修为 1024 画布`

### 站点标识改为 macOS 拟物复合图标

- 采用 macOS 实用工具式的复合结构：2D 圆角纸面方块 + 居中平面朱文方印 + 右下角黄铜放大镜；镜片内是底层画面的真实放大裁切，非贴图。
- 16px favicon 下朱印仍可辨，亮暗底均按原色渲染。

**验证：** SVG 良构校验；headless Chrome 渲染 16 / 24 / 32 / 64 / 176px 明暗双底对照通过。

**提交：** [`5086b67`](https://github.com/xiguaooo/edyn_doc/commit/5086b67) · `feat: 站点标识改为 macOS 拟物复合图标（纸面方印 + 放大镜）`

### 站点标识改为拟物皮革档案章

- 皮革封面式图标：压纹牛皮底、缝线内框、金属包角与烫金「史」，两层 `feTurbulence` 分别做皮面颗粒与大面积色差。

**验证：** SVG 良构校验；16–176px 明暗底对照，小尺寸不糊。

**提交：** [`2c6bfcf`](https://github.com/xiguaooo/edyn_doc/commit/2c6bfcf) · `feat: 站点标识改为拟物皮革档案章`

### 站点标识重绘为朱印「史」字

**提交：** [`9494cca`](https://github.com/xiguaooo/edyn_doc/commit/9494cca) · `feat: 重绘站点标识为朱印「史」字`

## 2026-10-31

### 桃十一事件与散伙续记并入卷四，收录 image220–image228

- 站点只保留四个主章节：桃十一事件整段并入卷四「08-07 至 08-26」，刈民王相关内容写进卷末「09-23 与 10-07：散伙之后的续记」，卷四范围延到 10-07；原 `docs/history/tao-shiyi.md` 删除。
- 收录 9 张私聊截图，编号 image220–image228，按截图内时间戳排序；`IMG_2945` 与 `IMG_2944` 是同一屏的重复帧，未收录。
- 逐张核对原图后修正 4 处引文误差（时间戳、转发张数、结尾原话、交易起始时间）；无截图支撑的第三方转述改为「据记录者的转述」，不再点名。
- 页内锚点按构建产物的真实 id 批量改写；附录同步：`foreword.md` 的「本版截止」与「Word 内嵌截图」恢复，另起「站点收录截图」用 `<EvidenceCount />` 显示，`evidence/index.md` 说明 228 张的构成。

**验证：** `npm run evidence:check`（228 张、228 个编号已引用）、`npm run docs:build` 通过，链接与锚点 0 失效。

**提交：** [`a214471`](https://github.com/xiguaooo/edyn_doc/commit/a214471) · `docs: 桃十一事件与散伙续记并入卷四，收录 image220–image228`

### 截图编号清单改为自动生成

- 新增 `scripts/evidence-manifest.mjs`，扫描 `docs/public/evidence/` 生成 `evidence-manifest.ts`，随 `predev` / `prebuild` 自动执行；原先手写的扩展名映射表删除。
- `evidenceSource()` 改为查清单，编号不存在时抛错而非静默兜底；脚本在断号、同号多文件、文件名不合规、字母后缀缺主编号、正文引用不存在编号时直接失败。
- 新增 `EvidenceCount.vue`，截图总数不再写死；支持 `image76a` 这类字母后缀编号，档案页与灯箱按 `(数字部分, 字母部分)` 排序。

**验证：** `npm run docs:build`；另以临时 `image76a.png` 实测档案页排序、灯箱翻页与计数渲染，随后清理。

**提交：** [`a082c37`](https://github.com/xiguaooo/edyn_doc/commit/a082c37) · `feat: 截图编号清单改为自动生成，计数与扩展名不再手写`

## 2026-09-05

### 图片与章节映射修正

- 修正历史章节中图片与叙述错位的问题，把图片移到对应时间点的小节，并重新确认 image64–69、image176–180、image188–207 等区间的章节归属。
- 原始编号与文件名保持不变。

**提交：** [`7a8015b`](https://github.com/xiguaooo/edyn_doc/commit/7a8015b) · `fix: align evidence images with sections`

### 图片查看器、灯箱与前端视觉重构

- 修复截图路径映射（兼容 `.jpeg` / `.jpg` / `.png`）与灯箱的打开、关闭、缩放、拖拽、前后切换交互；缩放依据原图尺寸统一计算，避免拉伸，下限 25%，并保持原始宽高比。
- 页脚 `prev` / `next` 改为显式的标题与链接对象；重设计前端视觉，统一首页、历史章节、截图档案与导航的表现。

**提交：** [`4abc3c1`](https://github.com/xiguaooo/edyn_doc/commit/4abc3c1) · `修复图片与叙述错位、灯箱交互与翻页顺序；重设计前端视觉` · [`e46a386`](https://github.com/xiguaooo/edyn_doc/commit/e46a386) · `fix: preserve evidence image aspect ratio`

### 桃十一事件独立成章与历史解释深化

- 新增 `docs/history/tao-shiyi.md`，集中记录 08-07 至 08-26 的桃十一事件；保留 `rebirth.md` 的 07-25 管理事件并作为前情提要引用。
- 各历史卷补充阶段解释、制度背景与史料边界；更新历史侧栏与时间线。

**提交：** [`ba23afa`](https://github.com/xiguaooo/edyn_doc/commit/ba23afa) · `docs: expand history and improve evidence viewer`

### 项目说明与维护文档完善

- 重写 README：项目结构、技术栈、视觉系统、组件职责、本地开发与部署说明。

**提交：** [`f50e217`](https://github.com/xiguaooo/edyn_doc/commit/f50e217) · `重写 README：完整技术细节与项目介绍`

### 贡献指南与更新日志上线

- 新增贡献指南与本站更新日志，约定每次用户可见变更同步记录。

**提交：** [`f67c68d`](https://github.com/xiguaooo/edyn_doc/commit/f67c68d) · `docs: add contributor guide and changelog`

### 重生卷正文细节修订

**提交：** [`1ff2cd4`](https://github.com/xiguaooo/edyn_doc/commit/1ff2cd4) · `更新 rebirth.md` · [`ef1264b`](https://github.com/xiguaooo/edyn_doc/commit/ef1264b) · `更新 rebirth.md`

## 2026-08-31

### Markdown 文档站初版

- 将 Word 底本重构为 Markdown 章节，用 VitePress 建站，拆分时间线、历史章节、截图档案与资料索引。
- 建立四卷历史章节，保留截图的连续编号与「叙述—材料」引用关系。

**提交：** [`2f8091f`](https://github.com/xiguaooo/edyn_doc/commit/2f8091f) · `build detailed VitePress chronicle archive`

### 证据图片嵌入与档案导航

- 截图按事件嵌入各历史章节；建立截图档案页与统一的缩略图 / 灯箱入口。
- 新增前言、鸣谢、群体称呼与结构说明等资料页面。

**提交：** [`f3483d5`](https://github.com/xiguaooo/edyn_doc/commit/f3483d5) · `embed evidence images in chapter markdown` · [`a97c123`](https://github.com/xiguaooo/edyn_doc/commit/a97c123) · `redesign archive navigation and unify image viewer`

### 纪事叙述重写与鸣谢

**提交：** [`a3ba0b2`](https://github.com/xiguaooo/edyn_doc/commit/a3ba0b2) · `rewrite chronicle narrative and add credits` · [`86a30d6`](https://github.com/xiguaooo/edyn_doc/commit/86a30d6) · `更新 foreword.md`

## 版本说明

- 更新日志按提交日期倒序排列，日期即提交日期；没有提交的日子不单列条目。
- 每个条目末尾附仓库中的对应提交链接，可对照完整 diff；合并提交与纯杂务提交并入相关条目，不单列。
- 条目只写用户可感知的变化与必要的工程结论；验证命令保持可复现。
- 图片编号是档案材料的稳定标识；后续调整章节结构时不重复编号、不改动原始文件名。
