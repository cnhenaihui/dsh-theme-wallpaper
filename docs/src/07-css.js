    // ══════════════════════════════════════════════════════════════════════════
    // 样式表
    //
    // 四节：1 设置页 UI / 2 换肤过渡 / 3 背景图（壁纸）/ 4 背景图卡片控件
    //
    // 全部走宿主 --dsw-* 令牌，零硬编码颜色 —— 宿主换明暗时自动跟随。
    // 唯一例外是背景图自身的 color-mix 与 scrim，那必须由用户参数驱动。
    // ══════════════════════════════════════════════════════════════════════════

    const CSS = `
/* ===== 1. 页面 UI（2.4.0：侧栏主导航的 main 面板，不再是设置页 section）===== */
/* 外层壳：main 面板占满中央区，高可能超出视口 —— 自己滚动、内容限宽居中。
   没有这层的话内容会贴着窗口边，长列表也没有滚动条（面板本身不滚动）。 */
.ios-thm-shell { height: 100%; width: 100%; overflow: auto; box-sizing: border-box; padding: 28px 32px 56px; }
.ios-thm-shell *, .ios-thm-shell *::before, .ios-thm-shell *::after { box-sizing: border-box; }
/* 卡片走宿主为设置页面准备的语义令牌（settings-card-fill / -stroke），
   而不是手写 bg-layer-1 + border-l1 —— 前者会跟着 NEXT 的卡片规范走。 */
.ios-thm-page { display: flex; flex-direction: column; gap: 14px; padding: 0; width: 100%; max-width: 960px; margin: 0 auto; }
.ios-thm-card { border: 1px solid var(--dsw-alias-settings-card-stroke, var(--dsw-alias-border-l1)); border-radius: var(--dsw-radius-lg, 16px); background: var(--dsw-alias-settings-card-fill, var(--dsw-alias-bg-layer-1)); padding: 16px; }

/* 页头状态行：刻意不用卡片样式，与设置行同级（13px / 20px 行高）。
   只读说明，不放任何开关 —— 明暗与字体归官方 General 页管（D5 去重）。 */
.ios-thm-status { display: flex; flex-direction: column; gap: 3px; padding: 0 2px 2px; }
.ios-thm-status-main { font-size: 13px; font-weight: 500; line-height: 20px; color: var(--dsw-alias-label-primary); }
.ios-thm-status-hint { font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }

.ios-thm-card-title { margin: 0; font-size: 13px; font-weight: 600; line-height: 20px; color: var(--dsw-alias-label-primary); }
.ios-thm-card-sub { margin: 4px 0 12px; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }

/* —— 主题选择：按色系分组 —— */
/* 62 套平铺会让人无从下手。分组标题用色系代表色的小圆点 + 数量，
   组内芯片两列自适应。组间距 14px，组内行距 8px —— 层次靠间距拉开，不靠加边框。 */
.ios-thm-group { margin-top: 14px; }
.ios-thm-group:first-of-type { margin-top: 0; }
.ios-thm-group-head { display: flex; align-items: center; gap: 6px; margin-bottom: 8px; }
.ios-thm-group-dot { flex: 0 0 auto; width: 8px; height: 8px; border-radius: 50%; }
.ios-thm-group-name { font-size: 12px; font-weight: 600; line-height: 18px; color: var(--dsw-alias-label-primary); }
.ios-thm-group-count { font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-secondary); font-variant-numeric: tabular-nums; }

.ios-thm-tgrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(112px, 1fr)); gap: 8px; }
.ios-thm-tchip { display: flex; align-items: center; gap: 7px; min-width: 0; padding: 7px 10px; border: 1px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-md, 12px); background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); font-size: 12px; line-height: 18px; text-align: left; cursor: pointer; transition: border-color .15s ease, box-shadow .15s ease, background-color .15s ease; }
.ios-thm-tchip:hover { border-color: var(--dsw-alias-border-l3); background: var(--dsw-alias-bg-layer-2); }
.ios-thm-tchip:focus-visible { outline: none; box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary) 30%, transparent); }
/* 选中态：描边 + 底色 + 字重 + 勾号四重信号。
   之前只有一圈品牌色描边，和 hover 描边在弱对比主题下几乎分不出，
   色觉障碍用户也认不出。勾号是形状信号，不依赖颜色辨识。 */
.ios-thm-tchip-active {
  border-color: var(--dsw-alias-brand-primary);
  box-shadow: 0 0 0 1px var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, var(--dsw-alias-bg-base));
  font-weight: 600;
}
/* 勾号缩到 12px 是为了不挤名称：芯片最小宽 112px，减去 padding、色点、两处 gap
   只剩约 50px 给文字，勾号再大就放不下 4 个汉字了。 */
.ios-thm-tcheck {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 12px;
  height: 12px;
  margin-left: auto;
  border-radius: 50%;
  background: var(--dsw-alias-brand-primary);
  color: var(--dsw-alias-label-primary-foreground, #fff);
  font-size: 8px;
  line-height: 1;
  font-weight: 700;
}
/* 色点：左半是主题背景色，右半 inset 描出品牌色 —— 一眼看出这套主题的性格。
   透光主题没有实色背景，只画一个描边空心圈，不假装有颜色。 */
.ios-thm-tdot { flex: 0 0 auto; width: 14px; height: 14px; border-radius: 50%; box-shadow: inset 0 0 0 1px rgb(0 0 0 / 14%); }
.ios-thm-tdot-empty { border: 1px solid var(--dsw-alias-border-l3); background: transparent; box-shadow: none; }
/* 名称占满剩余宽度并在超长时省略，勾号才能稳定贴到右侧 ——
   否则名称短的主题会把勾号顶到中间，一行芯片里勾号位置忽左忽右。 */
.ios-thm-tname { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* 展开/收起按钮：默认视图只留透光橙，其余主题藏在这行后面。
   做成低调的纯文字行，不抢主题芯片的视觉；focus 环跟其它按钮一致。 */
.ios-thm-more {
  display: inline-flex;
  align-items: center;
  margin-top: 12px;
  padding: 4px 2px;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
  cursor: pointer;
}
.ios-thm-more:hover { color: var(--dsw-alias-label-primary); }
.ios-thm-more:focus-visible { outline: none; box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary) 30%, transparent); border-radius: 4px; }
/* 滑块说明行：讲清「往哪边调、代价是什么」，不是复述数值。 */
.ios-thm-slider-hint { margin-top: 4px; font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-secondary); }

/* —— 通用控件 —— */
.ios-thm-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.ios-thm-chip { padding: 5px 12px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 999px; background: transparent; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; cursor: pointer; transition: background-color .15s ease, color .15s ease, border-color .15s ease; }
.ios-thm-chip:hover { color: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-border-l2); }
/* 选中胶囊 = 品牌色底 + 前景色。前景走 label-primary-foreground 而不是写死 #fff：
   深色主题的品牌色偏亮，白字会读不出来。 */
.ios-thm-chip-active { background: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-label-primary-foreground, #fff); font-weight: 600; }
.ios-thm-field { margin-top: 12px; }
.ios-thm-preset { display: inline-flex; align-items: center; gap: 6px; flex: 0 0 auto; white-space: nowrap; margin: 2px 0 4px; padding: 7px 14px; border: 1px solid var(--dsw-alias-brand-primary); border-radius: var(--dsw-radius-sm, 8px); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent); color: var(--dsw-alias-brand-primary); font-size: 12px; font-weight: 600; line-height: 18px; cursor: pointer; transition: background-color .15s ease; }
.ios-thm-preset:hover { background: color-mix(in srgb, var(--dsw-alias-brand-primary) 18%, transparent); }
.ios-thm-field-label { margin-bottom: 6px; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-primary); }

.ios-thm-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.ios-thm-row-text { min-width: 0; }
.ios-thm-row-label { font-size: 13px; font-weight: 500; line-height: 20px; color: var(--dsw-alias-label-primary); }
.ios-thm-row-sub { margin-top: 2px; font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-secondary); }

/* 诊断读数用 label-secondary 而不是 label-tertiary：
   浅色下 tertiary(#81858c) 11px 对白底只有 3.71:1，达不到 4.5；
   secondary(#61666b) 是 5.80:1。诊断信息可以弱化，但不能弱到看不清。 */
.ios-thm-diag { margin-top: 6px; font-size: 11px; line-height: 16px; font-family: var(--ds-font-family-code, ui-monospace, monospace); color: var(--dsw-alias-label-secondary); }

/* 开关：尺寸/圆角/滑块位移全部对齐 NEXT 的 primitives/Switch（36×20，padding 2px，
   轨道 999px 胶囊，滑块 16×16，选中右移 16px）。与宿主控件并排时大小一致。 */
/* 轨道关闭态不能用 --dsw-alias-border-l3：多数主题（尤其透光橙）会把
   border-l1..l4 映射成品牌色，于是「关」和「开」看起来一样。轨道是控件填充，
   语义上属于中性面 —— 用 label-secondary 混出中灰，与品牌色形成明确对照。
   开启/关闭的视觉由 aria-checked 驱动（与宿主 primitives/Switch 一致），
   避免出现「类名说开着、辅助技术读到关着」的分裂状态。 */
.ios-thm-switch { box-sizing: border-box; position: relative; flex: 0 0 auto; width: 36px; height: 20px; padding: 2px; border: 0; border-radius: 999px; background: color-mix(in srgb, var(--dsw-alias-label-secondary) 42%, transparent); cursor: pointer; }
.ios-thm-switch[aria-checked="true"] { background: var(--dsw-alias-brand-primary); }
.ios-thm-switch-knob { display: block; width: 16px; height: 16px; border-radius: 50%; background: var(--dsw-alias-label-primary-foreground, #fff); transition: transform 120ms ease; }
.ios-thm-switch[aria-checked="false"] .ios-thm-switch-knob { background: var(--dsw-alias-switch-thumb); }
.ios-thm-switch[aria-checked="true"] .ios-thm-switch-knob { transform: translateX(16px); }
.ios-thm-switch:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.ios-thm-switch-disabled { opacity: .45; cursor: not-allowed; }

/* ===== 2. 换肤平滑过渡 ===== */
/* 250ms 让配色切换不刺眼。只列颜色相关属性 —— 写 all 会拖累滚动与布局。 */
@media (prefers-reduced-motion: no-preference) {
  :root, :root * { transition-property: background-color, color, border-color, fill, stroke; transition-duration: 250ms; transition-timing-function: ease; }
}

/* ===== 3. 背景图（壁纸）=====
   ::before 是当前图，::after 是过渡图；z-index:-1 让它落在 #root 之下。
   应用底色由下面这条 !important 规则降成半透明 —— 关键点：DSH 的主题令牌是
   body 上的 inline 自定义属性（ui-layout 的 presenter 用 body.style.setProperty 写），
   inline 没带 !important，所以带 !important 的样式表规则能压过它。
   走 CSS 就绕开了 overrideTokens 的层序与投影时机，稳得多。 */
html[data-ios-bg="on"],
html[data-ios-bg="on"] body { background-color: transparent; }

html[data-ios-bg="on"][data-ios-bg-surface="on"] body {
  --dsw-alias-bg-base: color-mix(in srgb, var(--ios-bg-base-raw) var(--ios-bg-base-alpha, 80%), transparent) !important;
  --dsw-specific-sidebar-fill: color-mix(in srgb, var(--ios-bg-side-raw) var(--ios-bg-side-alpha, 80%), transparent) !important;
}

/* —— 只碰 bg-base 与 sidebar-fill 两个令牌，别的一概不动 ——
   曾经在这里加过一条 [data-ios-bg-depth] 规则，把 --dsw-alias-bg-layer-1
   也降成半透明，想让「卡片也透光」。实测结果是整页叠印：layer-1 不是卡片专用底，
   而是所有控件级表面的共用底（插件市场卡片、聊天预览、侧栏按钮、分段控件…），
   一改全透，下层正文立刻从这些面浮上来。截图里设置页与插件市场满屏字体重叠
   就是这个原因。

   结论（也是这条注释的用处，防止以后有人再想「更透一点」）：
   壁纸只从窗口底与侧栏透出，压在它们之上的任何面都必须保持实底。
   「透多少」由界面底透明度一个参数控制，不再给分档。 */

/* 层叠容器实底 ——「保留壁纸」与「不叠影」的分界线。
   壁纸只该在「下层没有文字」的平面上透出：窗口底、侧栏、内容区空白。
   一旦某个容器可能压在别的内容之上（右侧分栏、dockkit 面板、输入框），
   它就必须回到不透明原色，否则下层文字会从半透明上层透出来 ——
   工作区文件全屏时侧栏条目与正文叠印，就是这个原因。

   做法是在这些容器的子树上把令牌重新指回原值，而不是硬写 background：
   DSH 内部的 tabHost / composer 各自用 --dsw-alias-bg-base 铺底，
   只要它们拿到的原值不透明，整块面板（含标签栏）就自然实底，
   不必去猜哈希类名，也不会盖掉浮层原本的 bg-layer-2。

   NEXT 的钩子补齐：
   · data-dockkit-empty —— 空 tab host，_emptyTabHost 自己也铺 bg-base，
     原先没收口，空分栏会透出壁纸；
   · data-dockkit-surface / data-dockkit-column —— dockkit 根与外层 cell，
     兜住「多 pane 同时可见」的布局；
   · data-composer-overlay —— 覆盖层原来漏在外面，输入框后面的正文会透上来。
   注意 data-dockkit-pane 只在「非浮窗且 active」时才有值，非 active pane 靠
   [data-dockkit-host] 那一档兜底 —— 两档都要留。 */
html[data-ios-bg="on"][data-ios-bg-surface="on"] :is(
  [data-dockkit-surface],
  [data-dockkit-host],
  [data-dockkit-column],
  [data-dockkit-pane],
  [data-dockkit-float],
  [data-dockkit-empty],
  [data-sidebar-right-panel],
  [data-composer-card],
  [data-composer-dock],
  [data-composer-seat],
  [data-composer-overlay],
  [data-queue-dock]
) {
  --dsw-alias-bg-base: var(--ios-bg-base-raw);
  --dsw-specific-sidebar-fill: var(--ios-bg-side-raw);
}

/* dockkit 的 pane 自身在部分布局下不画底（靠祖先 tabHost 兜底），这里再补一层，
   避免结构微调后又漏出透明底。浮窗（_float）自带 bg-layer-2，不在此列。 */
html[data-ios-bg="on"][data-ios-bg-surface="on"] :is([data-dockkit-pane], [data-dockkit-empty]) {
  background-color: var(--ios-bg-base-raw);
}

/* composer 侧只做「令牌指回原值」，不硬写 background：
   [data-composer-card] 自己在 NEXT 里用 --dsw-specific-input-major 铺底（实色），
   给它盖一层 background-color: var(--ios-bg-base-raw) 会把输入框那层略亮/略暗的
   层次抹平，反而变难看。真正需要收的是它内部消费 --dsw-alias-bg-base 的子元素
   （附件 chip、命令面板、覆盖层），那些靠上面那条 :is() 令牌重定向就够了。
   [data-composer-seat] 是几何占位容器，也不能硬铺 —— 会在壁纸上切出一条横带。 */

html[data-ios-bg="on"] body::before,
html[data-ios-bg="on"] body::after {
  content: "";
  position: fixed;
  /* 图片层向外扩出 2 倍模糊半径，吃掉 blur 造成的透明边 */
  inset: calc(var(--ios-bg-blur, 18px) * -2);
  z-index: -1;
  pointer-events: none;
  background-position: center center;
  background-repeat: var(--ios-bg-repeat, no-repeat);
  background-size: var(--ios-bg-size, cover);
  background-image: linear-gradient(var(--ios-bg-scrim, transparent), var(--ios-bg-scrim, transparent)), var(--ios-bg-a, none);
  filter: blur(var(--ios-bg-blur, 18px)) saturate(var(--ios-bg-sat, 1));
  transform: translateZ(0);
  opacity: var(--ios-bg-opacity, 1);
  transition: opacity 800ms ease;
  will-change: opacity;
}

/* Windows 标题栏色差修复（2.4.2）
   宿主的标题栏（.frame::before）用 --dsw-specific-sidebar-fill 铺底，
   而插件把这个令牌改成了半透明 → 标题栏透出壁纸，变成浅蓝/浅灰；
   右侧三个窗口按钮是 Electron 主进程原生绘制，不走 web CSS，保持白色。
   两种渲染路径颜色对不上，交界就是一块突兀的色差。

   修法：让壁纸层从标题栏下方才开始铺，标题栏那条带底下没有壁纸，
   半透明令牌透出的就是宿主窗口底（接近原生按钮区的白色），色差消失。
   只用 html 上的 [data-windows-titlebar] 稳定属性，不碰宿主哈希类名。 */
html[data-windows-titlebar][data-ios-bg="on"] body::before,
html[data-windows-titlebar][data-ios-bg="on"] body::after {
  top: var(--dsh-windows-titlebar-height, 0px);
}

html[data-ios-bg="on"] body::after {
  background-image: linear-gradient(var(--ios-bg-scrim, transparent), var(--ios-bg-scrim, transparent)), var(--ios-bg-b, none);
  opacity: 0;
}

html[data-ios-bg-xfade] body::after { opacity: var(--ios-bg-opacity, 1); }

html[data-ios-bg-instant] body::before,
html[data-ios-bg-instant] body::after { transition: none !important; }

@media (prefers-reduced-motion: reduce) {
  html[data-ios-bg="on"] body::before,
  html[data-ios-bg="on"] body::after { transition: none; }
}

/* ===== 4. 背景图卡片控件 ===== */
.ios-thm-drop { margin-top: 12px; padding: 14px; border: 1px dashed var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-md, 12px); background: color-mix(in srgb, var(--dsw-alias-bg-base) 60%, transparent); outline: none; }
.ios-thm-drop:focus-visible { border-color: var(--dsw-alias-brand-primary); box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary) 25%, transparent); }
.ios-thm-drop-over { border-color: var(--dsw-alias-brand-primary); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, var(--dsw-alias-bg-base)); }
.ios-thm-drop-text { font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-secondary); }
.ios-thm-drop-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.ios-thm-file { display: none; }
.ios-thm-textbtn { padding: 6px 12px; border: 1px solid var(--dsw-alias-border-l1); border-radius: var(--dsw-radius-sm, 8px); background: transparent; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; cursor: pointer; }
.ios-thm-textbtn:hover { color: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-border-l2); }
.ios-thm-bg-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(64px, 1fr)); gap: 8px; margin-top: 12px; }
.ios-thm-bg-item { position: relative; }
.ios-thm-bg-thumb { display: block; width: 100%; aspect-ratio: 16 / 10; padding: 0; border: 1px solid var(--dsw-alias-border-l1); border-radius: var(--dsw-radius-sm, 8px); overflow: hidden; background: var(--dsw-alias-bg-layer-2); cursor: pointer; }
.ios-thm-bg-thumb img { display: block; width: 100%; height: 100%; object-fit: cover; }
.ios-thm-bg-item-active .ios-thm-bg-thumb { border-color: var(--dsw-alias-brand-primary); box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary) 30%, transparent); }
.ios-thm-bg-del { position: absolute; top: -6px; right: -6px; width: 20px; height: 20px; padding: 0; border: 0; border-radius: 50%; background: var(--dsw-alias-state-error-primary); color: #fff; font-size: 13px; line-height: 18px; cursor: pointer; opacity: 0; transition: opacity .15s ease; }
.ios-thm-bg-item:hover .ios-thm-bg-del, .ios-thm-bg-item:focus-within .ios-thm-bg-del { opacity: 1; }
.ios-thm-slider-head { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
.ios-thm-slider-value { font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-secondary); font-variant-numeric: tabular-nums; }
.ios-thm-range { width: 100%; margin: 6px 0 0; accent-color: var(--dsw-alias-brand-primary); }
.ios-thm-inline { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; }

/* ===== 5. 玉润东方 · 青瓷（面板皮肤，作用域 .ios-thm-shell）=====
   面板固定使用规范的青瓷色板（浅色）/ 玄墨色板（深色）。
   通过作用域内重定义 --dsw-* 语义令牌实现，不碰宿主全局样式；
   形态（圆角 / 琉璃 / 宋体 / 柔影）对齐 UI-DESIGN-SPEC。 */
.ios-thm-shell {
  --dsw-alias-label-primary: #20302B;
  --dsw-alias-label-secondary: #51625B;
  --dsw-alias-label-tertiary: #8B988F;
  --dsw-alias-border-l1: rgba(32,48,43,.09);
  --dsw-alias-border-l2: rgba(32,48,43,.17);
  --dsw-alias-border-l3: rgba(32,48,43,.26);
  --dsw-alias-bg-base: #F3F1E8;
  --dsw-alias-bg-layer-1: rgba(255,255,255,.72);
  --dsw-alias-bg-layer-2: #EDEBE0;
  --dsw-alias-brand-primary: #0E9484;
  --dsw-alias-label-primary-foreground: #ffffff;
  --dsw-alias-settings-card-fill: rgba(255,255,255,.72);
  --dsw-alias-settings-card-stroke: rgba(32,48,43,.09);
  --dsw-alias-state-error-primary: #D4573F;
  --dsw-alias-switch-thumb: #ffffff;
  --dsw-radius-sm: 9px;
  --dsw-radius-md: 13px;
  --dsw-radius-lg: 20px;
  --ios-thm-grad: linear-gradient(135deg, #12A594, #0E7C86);
  --ios-thm-glow: rgba(14,148,132,.38);
  --ios-thm-shadow-1: 0 1px 2px rgba(28,46,40,.05), 0 12px 30px -16px rgba(28,46,40,.22);
  --ios-thm-shadow-2: 0 2px 8px rgba(28,46,40,.06), 0 26px 52px -20px rgba(18,84,74,.30);
  --ios-thm-chip-bg: rgba(255,255,255,.55);
  --ios-thm-on-grad: #ffffff;
  font-family: "Noto Sans SC", "PingFang SC", "Microsoft YaHei", system-ui, -apple-system, "Segoe UI", sans-serif;
  color: var(--dsw-alias-label-primary);
  background-color: rgba(243,241,232,.94);
  background-image:
    radial-gradient(900px 480px at 6% -12%, rgba(18,165,148,.16), transparent 60%),
    radial-gradient(820px 460px at 98% -4%, rgba(122,104,184,.10), transparent 58%),
    radial-gradient(720px 500px at 50% 112%, rgba(212,87,63,.07), transparent 60%),
    radial-gradient(rgba(32,48,43,.10) 1.2px, transparent 1.3px);
  background-size: auto, auto, auto, 24px 24px;
  background-repeat: no-repeat, no-repeat, no-repeat, repeat;
  background-attachment: local;
  -webkit-backdrop-filter: blur(16px) saturate(1.2);
  backdrop-filter: blur(16px) saturate(1.2);
}

/* 玄墨深色：宿主切到深色时自动换用规范 ink 色板 */
body[data-ds-dark-theme] .ios-thm-shell {
  --dsw-alias-label-primary: #E8F2ED;
  --dsw-alias-label-secondary: #A6BAB2;
  --dsw-alias-label-tertiary: #6E827A;
  --dsw-alias-border-l1: rgba(232,242,237,.10);
  --dsw-alias-border-l2: rgba(232,242,237,.20);
  --dsw-alias-border-l3: rgba(232,242,237,.30);
  --dsw-alias-bg-base: #0C1312;
  --dsw-alias-bg-layer-1: rgba(255,255,255,.055);
  --dsw-alias-bg-layer-2: rgba(255,255,255,.07);
  --dsw-alias-brand-primary: #33E0C0;
  --dsw-alias-label-primary-foreground: #06231E;
  --dsw-alias-settings-card-fill: rgba(255,255,255,.055);
  --dsw-alias-settings-card-stroke: rgba(232,242,237,.10);
  --dsw-alias-state-error-primary: #FF7A66;
  --dsw-alias-switch-thumb: #06231E;
  --ios-thm-grad: linear-gradient(135deg, #33E0C0, #3FB6F0);
  --ios-thm-glow: rgba(51,224,192,.32);
  --ios-thm-shadow-1: 0 1px 2px rgba(0,0,0,.30), 0 14px 34px -16px rgba(0,0,0,.60);
  --ios-thm-shadow-2: 0 2px 10px rgba(0,0,0,.42), 0 28px 64px -22px rgba(0,0,0,.72);
  --ios-thm-chip-bg: rgba(255,255,255,.055);
  --ios-thm-on-grad: #06231E;
  background-color: rgba(12,19,18,.94);
  background-image:
    radial-gradient(900px 480px at 6% -12%, rgba(51,224,192,.14), transparent 60%),
    radial-gradient(820px 460px at 98% -4%, rgba(63,182,240,.10), transparent 58%),
    radial-gradient(720px 500px at 50% 112%, rgba(255,122,102,.06), transparent 60%),
    radial-gradient(rgba(232,242,237,.08) 1.2px, transparent 1.3px);
}

/* ===== 5.1 规范三主题的专属面板皮肤（跟随所选主题，data-skin 由 AppPage 写入）===== */
/* 黛蓝：冷调雾蓝底 + 靛蓝紫渐变，现代理性（规范 dai 令牌） */
.ios-thm-shell[data-skin="dai"] {
  --dsw-alias-label-primary: #1F2740;
  --dsw-alias-label-secondary: #525D78;
  --dsw-alias-label-tertiary: #8A93AC;
  --dsw-alias-border-l1: rgba(31,39,64,.09);
  --dsw-alias-border-l2: rgba(31,39,64,.17);
  --dsw-alias-border-l3: rgba(31,39,64,.26);
  --dsw-alias-bg-base: #F1F4FA;
  --dsw-alias-bg-layer-1: rgba(255,255,255,.74);
  --dsw-alias-bg-layer-2: #E9EEF9;
  --dsw-alias-brand-primary: #4C6EF5;
  --dsw-alias-label-primary-foreground: #ffffff;
  --dsw-alias-settings-card-fill: rgba(255,255,255,.74);
  --dsw-alias-settings-card-stroke: rgba(31,39,64,.09);
  --dsw-alias-state-error-primary: #D4573F;
  --dsw-alias-switch-thumb: #ffffff;
  --ios-thm-grad: linear-gradient(135deg, #4C6EF5, #7057E8);
  --ios-thm-glow: rgba(76,110,245,.38);
  --ios-thm-shadow-1: 0 1px 2px rgba(31,39,64,.05), 0 12px 30px -16px rgba(40,56,120,.22);
  --ios-thm-shadow-2: 0 2px 8px rgba(31,39,64,.07), 0 26px 52px -20px rgba(56,72,170,.32);
  --ios-thm-chip-bg: rgba(255,255,255,.60);
  --ios-thm-on-grad: #ffffff;
  background-color: rgba(241,244,250,.94);
  background-image:
    radial-gradient(900px 480px at 6% -12%, rgba(76,110,245,.16), transparent 60%),
    radial-gradient(820px 460px at 98% -4%, rgba(112,87,232,.12), transparent 58%),
    radial-gradient(720px 500px at 50% 112%, rgba(194,146,63,.08), transparent 60%),
    radial-gradient(rgba(31,39,64,.10) 1.2px, transparent 1.3px);
  background-size: auto, auto, auto, 24px 24px;
  background-repeat: no-repeat, no-repeat, no-repeat, repeat;
  background-attachment: local;
}
/* 黛蓝 · 夜：宿主深色时的派生变体（冷蓝深底 + 亮靛蓝紫） */
body[data-ds-dark-theme] .ios-thm-shell[data-skin="dai"] {
  --dsw-alias-label-primary: #E9EEFA;
  --dsw-alias-label-secondary: #A7B1CC;
  --dsw-alias-label-tertiary: #707A96;
  --dsw-alias-border-l1: rgba(233,238,250,.10);
  --dsw-alias-border-l2: rgba(233,238,250,.20);
  --dsw-alias-border-l3: rgba(233,238,250,.30);
  --dsw-alias-bg-base: #0E1220;
  --dsw-alias-bg-layer-1: rgba(255,255,255,.06);
  --dsw-alias-bg-layer-2: #1B2238;
  --dsw-alias-brand-primary: #7C93FF;
  --dsw-alias-label-primary-foreground: #0B1226;
  --dsw-alias-settings-card-fill: rgba(255,255,255,.06);
  --dsw-alias-settings-card-stroke: rgba(233,238,250,.10);
  --dsw-alias-state-error-primary: #FF7A66;
  --dsw-alias-switch-thumb: #0B1226;
  --ios-thm-grad: linear-gradient(135deg, #7C93FF, #A085FF);
  --ios-thm-glow: rgba(124,147,255,.36);
  --ios-thm-shadow-1: 0 1px 2px rgba(0,0,0,.32), 0 14px 34px -16px rgba(0,0,0,.62);
  --ios-thm-shadow-2: 0 2px 10px rgba(0,0,0,.44), 0 28px 64px -22px rgba(0,0,0,.74);
  --ios-thm-chip-bg: rgba(255,255,255,.06);
  --ios-thm-on-grad: #0B1226;
  background-color: rgba(14,18,32,.94);
  background-image:
    radial-gradient(900px 480px at 6% -12%, rgba(124,147,255,.14), transparent 60%),
    radial-gradient(820px 460px at 98% -4%, rgba(160,133,255,.10), transparent 58%),
    radial-gradient(720px 500px at 50% 112%, rgba(255,122,102,.06), transparent 60%),
    radial-gradient(rgba(233,238,250,.08) 1.2px, transparent 1.3px);
  background-size: auto, auto, auto, 24px 24px;
  background-repeat: no-repeat, no-repeat, no-repeat, repeat;
  background-attachment: local;
}
/* 玄墨：规范里只有深色一套，选中即固定深色青玉台面（不随宿主明暗翻转） */
.ios-thm-shell[data-skin="ink"],
body[data-ds-dark-theme] .ios-thm-shell[data-skin="ink"] {
  --dsw-alias-label-primary: #E8F2ED;
  --dsw-alias-label-secondary: #A6BAB2;
  --dsw-alias-label-tertiary: #6E827A;
  --dsw-alias-border-l1: rgba(232,242,237,.10);
  --dsw-alias-border-l2: rgba(232,242,237,.20);
  --dsw-alias-border-l3: rgba(232,242,237,.30);
  --dsw-alias-bg-base: #0C1312;
  --dsw-alias-bg-layer-1: rgba(255,255,255,.055);
  --dsw-alias-bg-layer-2: rgba(255,255,255,.07);
  --dsw-alias-brand-primary: #33E0C0;
  --dsw-alias-label-primary-foreground: #06231E;
  --dsw-alias-settings-card-fill: rgba(255,255,255,.055);
  --dsw-alias-settings-card-stroke: rgba(232,242,237,.10);
  --dsw-alias-state-error-primary: #FF7A66;
  --dsw-alias-switch-thumb: #06231E;
  --ios-thm-grad: linear-gradient(135deg, #33E0C0, #3FB6F0);
  --ios-thm-glow: rgba(51,224,192,.32);
  --ios-thm-shadow-1: 0 1px 2px rgba(0,0,0,.30), 0 14px 34px -16px rgba(0,0,0,.60);
  --ios-thm-shadow-2: 0 2px 10px rgba(0,0,0,.42), 0 28px 64px -22px rgba(0,0,0,.72);
  --ios-thm-chip-bg: rgba(255,255,255,.055);
  --ios-thm-on-grad: #06231E;
  background-color: rgba(12,19,18,.94);
  background-image:
    radial-gradient(900px 480px at 6% -12%, rgba(51,224,192,.14), transparent 60%),
    radial-gradient(820px 460px at 98% -4%, rgba(63,182,240,.10), transparent 58%),
    radial-gradient(720px 500px at 50% 112%, rgba(255,122,102,.06), transparent 60%),
    radial-gradient(rgba(232,242,237,.08) 1.2px, transparent 1.3px);
  background-size: auto, auto, auto, 24px 24px;
  background-repeat: no-repeat, no-repeat, no-repeat, repeat;
  background-attachment: local;
}

/* 页头状态行：宋体匾额 + 釉青竖条 */
.ios-thm-status { gap: 6px; }
.ios-thm-status-main {
  display: inline-flex; align-items: center; gap: 11px;
  font-family: "Noto Serif SC", "Songti SC", "STSong", "SimSun", serif;
  font-size: 20px; font-weight: 700; letter-spacing: 4px; line-height: 28px;
}
.ios-thm-status-main::before {
  content: ""; flex: none; width: 4px; height: 20px; border-radius: 999px;
  background: var(--ios-thm-grad);
  box-shadow: 0 4px 12px -2px var(--ios-thm-glow);
}

/* 卡片：青瓷琉璃面 */
.ios-thm-card {
  border: 1px solid var(--dsw-alias-settings-card-stroke);
  border-radius: 22px;
  padding: 20px 22px;
  background: var(--dsw-alias-settings-card-fill);
  -webkit-backdrop-filter: blur(16px) saturate(1.35);
  backdrop-filter: blur(16px) saturate(1.35);
  box-shadow: var(--ios-thm-shadow-1);
}
.ios-thm-card-title {
  display: inline-flex; align-items: center; gap: 10px;
  font-family: "Noto Serif SC", "Songti SC", "STSong", "SimSun", serif;
  font-size: 16px; font-weight: 700; letter-spacing: 3px; line-height: 24px;
}
.ios-thm-card-title::before {
  content: ""; flex: none; width: 4px; height: 16px; border-radius: 999px;
  background: var(--ios-thm-grad);
}
.ios-thm-card-sub { margin: 5px 0 14px; font-size: 12.5px; line-height: 1.8; color: var(--dsw-alias-label-secondary); }

/* 主题芯片 */
.ios-thm-tgrid { grid-template-columns: repeat(auto-fill, minmax(124px, 1fr)); gap: 10px; }
.ios-thm-tchip {
  padding: 9px 12px; border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--ios-thm-chip-bg);
  color: var(--dsw-alias-label-primary);
  transition: transform .2s cubic-bezier(.22,1,.36,1), border-color .2s, background-color .2s, box-shadow .25s;
}
.ios-thm-tchip:hover {
  transform: translateY(-1px);
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 42%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 7%, transparent);
}
.ios-thm-tchip-active {
  border-color: transparent;
  background: var(--ios-thm-grad);
  color: var(--ios-thm-on-grad);
  box-shadow: 0 10px 22px -10px var(--ios-thm-glow), inset 0 1px 0 rgba(255,255,255,.22);
}
.ios-thm-tchip-active:hover { background: var(--ios-thm-grad); }
.ios-thm-tcheck { width: 14px; height: 14px; font-size: 9px; background: var(--ios-thm-on-grad); color: var(--dsw-alias-brand-primary); }
.ios-thm-tname { letter-spacing: .3px; }
.ios-thm-group-name { font-family: "Noto Serif SC", "Songti SC", "STSong", "SimSun", serif; letter-spacing: 1.5px; }
.ios-thm-group-head { gap: 8px; margin-bottom: 10px; }

/* 展开 / 收起：胶囊次按钮 */
.ios-thm-more {
  margin-top: 14px; padding: 7px 16px;
  border: 1px solid var(--dsw-alias-border-l2); border-radius: 999px;
  background: var(--ios-thm-chip-bg);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px; letter-spacing: .5px;
  transition: color .2s, border-color .2s, background-color .2s, transform .2s;
}
.ios-thm-more:hover {
  color: var(--dsw-alias-brand-primary);
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 42%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 7%, transparent);
}
.ios-thm-more:active { transform: scale(.97); }

/* 通用胶囊 / 预设 / 次按钮 */
.ios-thm-chip {
  padding: 6px 14px; border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--ios-thm-chip-bg);
  color: var(--dsw-alias-label-secondary);
}
.ios-thm-chip:hover { color: var(--dsw-alias-brand-primary); border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 42%, transparent); }
.ios-thm-chip-active,
.ios-thm-chip-active:hover {
  background: var(--ios-thm-grad); border-color: transparent;
  color: var(--ios-thm-on-grad);
  box-shadow: 0 8px 18px -8px var(--ios-thm-glow);
}
.ios-thm-preset {
  padding: 7px 16px; border-radius: 999px; border-color: transparent;
  background: var(--ios-thm-grad); color: var(--ios-thm-on-grad);
  box-shadow: 0 10px 22px -10px var(--ios-thm-glow);
}
.ios-thm-preset:hover { background: var(--ios-thm-grad); filter: brightness(1.04); }
.ios-thm-textbtn {
  padding: 7px 16px; border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--ios-thm-chip-bg);
  color: var(--dsw-alias-label-secondary);
  transition: color .2s, border-color .2s, background-color .2s, transform .2s;
}
.ios-thm-textbtn:hover {
  color: var(--dsw-alias-brand-primary);
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 42%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 7%, transparent);
}
.ios-thm-textbtn:active { transform: scale(.97); }

/* 拖放区 / 缩略图 / 开关 */
.ios-thm-drop {
  border: 1px dashed var(--dsw-alias-border-l3); border-radius: 16px;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 55%, transparent);
}
.ios-thm-drop:focus-visible,
.ios-thm-drop-over { border-color: var(--dsw-alias-brand-primary); box-shadow: 0 0 0 4px color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, transparent); }
.ios-thm-bg-thumb { border-radius: 12px; border-color: var(--dsw-alias-border-l1); }
.ios-thm-bg-item-active .ios-thm-bg-thumb { box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary) 35%, transparent); }
.ios-thm-switch { transition: background-color .2s; }
.ios-thm-switch-knob { box-shadow: 0 1px 3px rgba(0,0,0,.18); }
.ios-thm-range { accent-color: var(--dsw-alias-brand-primary); }

@media (prefers-reduced-motion: reduce) {
  .ios-thm-shell *, .ios-thm-shell *::before, .ios-thm-shell *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
  }
}
`;
