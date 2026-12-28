    // ══════════════════════════════════════════════════════════════════════════
    // 装配
    // ══════════════════════════════════════════════════════════════════════════

    function installStyles() {
      if (typeof document === 'undefined') return () => {};
      const style = document.createElement('style');
      style.dataset.plugin = 'dsh-theme-wallpaper';
      style.textContent = CSS;
      document.head.appendChild(style);
      return () => {
        if (style.parentNode) style.parentNode.removeChild(style);
      };
    }

    return {
      inject: ['theme', 'slots'],
      apply(appCtx) {
        ctx = appCtx;
        loadState();

        // 顺序有讲究：
        //  1. 主题层先装 —— 它决定底色，而 bgApplySurface() 要读「当前底色」才能
        //     算出 color-mix 的百分比。reapplyLayers() 内部按 bgIgnoreTheme 决定先后。
        //  2. 壁纸再上 —— 读到的就是「主题之后」的底色。
        reapplyLayers();
        applyBackground();

        // ctx.on 返回 disposer，必须留住 —— 否则插件被禁用后这个监听器还挂在宿主上，
        // 每次 theme/change 都会调进已经拆卸的模块（A19「卸载净空」）。
        const disposeThemeChange = ctx.on('theme/change', () => {
          // 插件自己装层引发的 theme/change：一律跳过。
          //
          // 一次切主题要重装两层（壁纸层 + 主题层），宿主每次 overrideTokens 都
          // publish() 一次，于是连发两次 theme/change。若这里每次都 notify，
          // 设置页（62 个主题芯片 + 壁纸图库）就要整体重渲染三遍，主线程占满 ——
          // 用户感觉到的「切主题卡住」主要就是这个。
          // 这类变更由 setTheme / setBgIgnoreTheme 末尾统一 notify 一次。
          if (layersBusy > 0) return;
          const scheme = bgIsDark() ? 'dark' : 'light';
          if (scheme !== bgLastScheme) {
            bgLastScheme = scheme;
            bgApplySurface();
            bgApplyVars();
          }
          notify();
        });

        bgBootstrap();

        // —— 入口：左侧栏主导航（sidebar.panellist + main）——
        //
        // 2.4.0 从 设置 → 外观与壁纸（settings.section）搬到这里。
        // 跟「歸藏设计」「技能管理」同一套做法：sidebar.panellist 挂一行
        // （图标 + 名字），main 是 keyed 槽，按同一个 id 派发整页面板。
        // 两处的 id 必须一致（PANEL_ID）—— 宿主要靠它把导航行与面板对上。
        //
        // 注意 sidebar.panellist 的 id 是新起的（theme-wallpaper），
        // 没占用别的插件的格子，也不会把谁的入口顶掉。
        const disposePanelRow = ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist',
          id: PANEL_ID,
          order: PANEL_ORDER,
          label: () => PANEL_LABEL,
        }, PanelIcon));
        const disposePanelPage = ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main',
          key: PANEL_ID,
        }, AppPage));

        const disposeStyle = installStyles();

        return () => {
          try { bgTeardown(); } catch (e) { /* 忽略 */ }
          try { disposePanelRow(); } catch (e) { /* 忽略 */ }
          try { disposePanelPage(); } catch (e) { /* 忽略 */ }
          try { disposeStyle(); } catch (e) { /* 忽略 */ }
          try { disposeThemeChange(); } catch (e) { /* 忽略 */ }
          // 主题层与元素级 CSS 都要撤：令牌层撤不干净会让宿主一直用插件的配色。
          try { disposeThemeLayer(); } catch (e) { /* 忽略 */ }
          themeCache.clear();
          listeners.length = 0;
        };
      },
    };
  },
});
