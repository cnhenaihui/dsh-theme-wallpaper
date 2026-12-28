    // ══════════════════════════════════════════════════════════════════════════
    // 主题数据（22 套，由 docs/_prune_themes.mjs 从 62 套里精选）
    //
    // 12 套内置主题：{ defs: {色名→hex}, theme: {角色→{dark,light}} }
    // 10 套 IP 预置：{ appearance, basePreset, colors:{37槽}, id, name, schema, updatedAt }
    //
    // 角色值可以是 hex、defs 里的色名、theme 里别的角色名（引用链），或 "transparent"。
    // background / backgroundPanel / backgroundElement 为 "transparent" 的主题
    // 即「透光」系（透光橙），画布交给宿主，壁纸能透出来。
    //
    // 这一段是纯数据，不含逻辑。改主题请改数据，别在这里加分支。
    // 体量约 200KB —— 换来 62 套完整配色（含 Markdown 语义色与语法高亮色），
    // 是「以调色板功能为主」的核心资产。
    // ══════════════════════════════════════════════════════════════════════════

    // —— 15 套内置主题 ——
    // 玉润青瓷（jade）：取《工作台群 UI 设计规范》「玉润东方 · 青瓷」色板。
    // 亮色 = 规范青瓷 jade 令牌，深色 = 规范玄墨 ink 令牌；实色画布（非委托），
    // 因此不影响「透光橙是唯一委托画布主题」这条前提。
    const jade_celadon = {
      "$schema": "https://opencode.ai/theme.json",
      "defs": {
        "darkPaper": "#0C1312",
        "darkPaper2": "#141D1B",
        "darkPaper3": "#16201E",
        "darkInk": "#E8F2ED",
        "darkInk2": "#A6BAB2",
        "darkInk3": "#6E827A",
        "darkLine": "#2E3D3A",
        "darkLine2": "#455955",
        "darkLine3": "#1E2A27",
        "darkJade": "#33E0C0",
        "darkJade2": "#3FB6F0",
        "darkCoral": "#FF7A66",
        "darkGold": "#F2C14E",
        "darkGreen": "#4ADE80",
        "darkViolet": "#A794F5",
        "darkNote": "#E3B65C",
        "lightPaper": "#F3F1E8",
        "lightPaper2": "#FDFCF7",
        "lightPaper3": "#EDEBE0",
        "lightInk": "#20302B",
        "lightInk2": "#51625B",
        "lightInk3": "#8B988F",
        "lightLine": "#C6CDC2",
        "lightLine2": "#AEBAAF",
        "lightLine3": "#DDD9CE",
        "lightJade": "#0E9484",
        "lightJade2": "#0E7C86",
        "lightJadeDeep": "#0A6B60",
        "lightCoral": "#D4573F",
        "lightCoralDeep": "#BE3F2C",
        "lightGold": "#C0841F",
        "lightGoldDeep": "#8A6420",
        "lightGreen": "#3FA97A",
        "lightGreenDeep": "#2E7D5B",
        "lightViolet": "#6A59A8",
        "lightBlue": "#3E6B89"
      },
      "theme": {
        "primary": { "dark": "darkJade", "light": "lightJade" },
        "secondary": { "dark": "darkJade2", "light": "lightJade2" },
        "accent": { "dark": "darkCoral", "light": "lightCoral" },
        "error": { "dark": "darkCoral", "light": "lightCoral" },
        "warning": { "dark": "darkGold", "light": "lightGold" },
        "success": { "dark": "darkGreen", "light": "lightGreen" },
        "info": { "dark": "darkJade2", "light": "lightBlue" },
        "text": { "dark": "darkInk", "light": "lightInk" },
        "textMuted": { "dark": "darkInk2", "light": "lightInk2" },
        "background": { "dark": "darkPaper", "light": "lightPaper" },
        "backgroundPanel": { "dark": "darkPaper2", "light": "lightPaper2" },
        "backgroundElement": { "dark": "darkPaper3", "light": "lightPaper3" },
        "border": { "dark": "darkLine", "light": "lightLine" },
        "borderActive": { "dark": "darkJade", "light": "lightJade" },
        "borderSubtle": { "dark": "darkLine3", "light": "lightLine3" },
        "diffAdded": { "dark": "darkGreen", "light": "lightGreenDeep" },
        "diffRemoved": { "dark": "darkCoral", "light": "lightCoralDeep" },
        "diffContext": { "dark": "darkInk3", "light": "lightInk3" },
        "diffHunkHeader": { "dark": "darkInk3", "light": "lightInk3" },
        "diffHighlightAdded": { "dark": "#7CE8B0", "light": "#3FA97A" },
        "diffHighlightRemoved": { "dark": "#FF9A88", "light": "#D4573F" },
        "diffAddedBg": { "dark": "#12261F", "light": "#E3F1E8" },
        "diffRemovedBg": { "dark": "#2C1A16", "light": "#F7E3DE" },
        "diffContextBg": { "dark": "darkPaper2", "light": "lightPaper3" },
        "diffLineNumber": { "dark": "darkInk3", "light": "lightInk3" },
        "diffAddedLineNumberBg": { "dark": "#193329", "light": "#D3E8DB" },
        "diffRemovedLineNumberBg": { "dark": "#3A241E", "light": "#F0D2CB" },
        "markdownText": { "dark": "darkInk", "light": "lightInk" },
        "markdownHeading": { "dark": "darkJade", "light": "lightJadeDeep" },
        "markdownLink": { "dark": "darkJade", "light": "lightJade" },
        "markdownLinkText": { "dark": "darkJade2", "light": "lightBlue" },
        "markdownCode": { "dark": "darkNote", "light": "lightGoldDeep" },
        "markdownBlockQuote": { "dark": "darkInk2", "light": "lightInk2" },
        "markdownEmph": { "dark": "darkGold", "light": "lightGold" },
        "markdownStrong": { "dark": "darkInk", "light": "lightInk" },
        "markdownHorizontalRule": { "dark": "darkLine", "light": "lightLine" },
        "markdownListItem": { "dark": "darkJade", "light": "lightJade" },
        "markdownListEnumeration": { "dark": "darkJade2", "light": "lightBlue" },
        "markdownImage": { "dark": "darkJade", "light": "lightJade" },
        "markdownImageText": { "dark": "darkJade2", "light": "lightBlue" },
        "markdownCodeBlock": { "dark": "darkInk", "light": "lightInk" },
        "syntaxComment": { "dark": "darkInk3", "light": "lightInk3" },
        "syntaxKeyword": { "dark": "darkViolet", "light": "lightViolet" },
        "syntaxFunction": { "dark": "darkJade", "light": "lightJadeDeep" },
        "syntaxVariable": { "dark": "darkInk", "light": "lightInk" },
        "syntaxString": { "dark": "darkGreen", "light": "lightGreenDeep" },
        "syntaxNumber": { "dark": "darkNote", "light": "lightGoldDeep" },
        "syntaxType": { "dark": "darkGold", "light": "lightGold" },
        "syntaxOperator": { "dark": "darkInk2", "light": "lightInk2" },
        "syntaxPunctuation": { "dark": "darkInk2", "light": "lightInk2" }
      }
    };
    // 黛蓝（dai）：亮色取《工作台群 UI 设计规范》黛蓝令牌（冷调雾蓝底 + 靛蓝紫渐变），
    // 深色为按规范色系派生的「黛蓝·夜」变体（冷蓝深底 + 亮靛蓝紫主色），跟随宿主明暗切换。
    const dai_mist = {
      "$schema": "https://opencode.ai/theme.json",
      "defs": {
        "lightPaper": "#F1F4FA",
        "lightPaper2": "#FCFDFF",
        "lightPaper3": "#E9EEF9",
        "lightInk": "#1F2740",
        "lightInk2": "#525D78",
        "lightInk3": "#8A93AC",
        "lightLine": "#C9D2E6",
        "lightLine2": "#AEB8D2",
        "lightLine3": "#DDE4F2",
        "lightPrimary": "#4C6EF5",
        "lightPrimary2": "#7057E8",
        "lightPrimaryDeep": "#3A56D4",
        "lightCoral": "#D4573F",
        "lightCoralDeep": "#BE3F2C",
        "lightGold": "#C0841F",
        "lightGoldDeep": "#8A6420",
        "lightGreen": "#3FA97A",
        "lightGreenDeep": "#2E7D5B",
        "lightViolet": "#6A59A8",
        "lightBlue": "#2F5FA8",
        "darkPaper": "#0E1220",
        "darkPaper2": "#161C2E",
        "darkPaper3": "#1B2238",
        "darkInk": "#E9EEFA",
        "darkInk2": "#A7B1CC",
        "darkInk3": "#707A96",
        "darkLine": "#2C3550",
        "darkLine2": "#414C6E",
        "darkLine3": "#1E2538",
        "darkPrimary": "#7C93FF",
        "darkPrimary2": "#A085FF",
        "darkCoral": "#FF7A66",
        "darkGold": "#F2C14E",
        "darkGreen": "#4ADE80",
        "darkViolet": "#B4A2FF",
        "darkNote": "#E3C06A",
        "darkBlue": "#5CB8FF"
      },
      "theme": {
        "primary": { "dark": "darkPrimary", "light": "lightPrimary" },
        "secondary": { "dark": "darkPrimary2", "light": "lightPrimary2" },
        "accent": { "dark": "darkCoral", "light": "lightCoral" },
        "error": { "dark": "darkCoral", "light": "lightCoral" },
        "warning": { "dark": "darkGold", "light": "lightGold" },
        "success": { "dark": "darkGreen", "light": "lightGreen" },
        "info": { "dark": "darkBlue", "light": "lightBlue" },
        "text": { "dark": "darkInk", "light": "lightInk" },
        "textMuted": { "dark": "darkInk2", "light": "lightInk2" },
        "background": { "dark": "darkPaper", "light": "lightPaper" },
        "backgroundPanel": { "dark": "darkPaper2", "light": "lightPaper2" },
        "backgroundElement": { "dark": "darkPaper3", "light": "lightPaper3" },
        "border": { "dark": "darkLine", "light": "lightLine" },
        "borderActive": { "dark": "darkPrimary", "light": "lightPrimary" },
        "borderSubtle": { "dark": "darkLine3", "light": "lightLine3" },
        "diffAdded": { "dark": "darkGreen", "light": "lightGreenDeep" },
        "diffRemoved": { "dark": "darkCoral", "light": "lightCoralDeep" },
        "diffContext": { "dark": "darkInk3", "light": "lightInk3" },
        "diffHunkHeader": { "dark": "darkInk3", "light": "lightInk3" },
        "diffHighlightAdded": { "dark": "#8BE8B4", "light": "#3FA97A" },
        "diffHighlightRemoved": { "dark": "#FF9A88", "light": "#D4573F" },
        "diffAddedBg": { "dark": "#12261F", "light": "#E3F1E8" },
        "diffRemovedBg": { "dark": "#2C1A16", "light": "#F7E3DE" },
        "diffContextBg": { "dark": "darkPaper2", "light": "lightPaper3" },
        "diffLineNumber": { "dark": "darkInk3", "light": "lightInk3" },
        "diffAddedLineNumberBg": { "dark": "#193329", "light": "#D3E8DB" },
        "diffRemovedLineNumberBg": { "dark": "#3A241E", "light": "#F0D2CB" },
        "markdownText": { "dark": "darkInk", "light": "lightInk" },
        "markdownHeading": { "dark": "darkPrimary", "light": "lightPrimaryDeep" },
        "markdownLink": { "dark": "darkPrimary", "light": "lightPrimary" },
        "markdownLinkText": { "dark": "darkPrimary2", "light": "lightBlue" },
        "markdownCode": { "dark": "darkNote", "light": "lightGoldDeep" },
        "markdownBlockQuote": { "dark": "darkInk2", "light": "lightInk2" },
        "markdownEmph": { "dark": "darkGold", "light": "lightGold" },
        "markdownStrong": { "dark": "darkInk", "light": "lightInk" },
        "markdownHorizontalRule": { "dark": "darkLine", "light": "lightLine" },
        "markdownListItem": { "dark": "darkPrimary", "light": "lightPrimary" },
        "markdownListEnumeration": { "dark": "darkPrimary2", "light": "lightBlue" },
        "markdownImage": { "dark": "darkPrimary", "light": "lightPrimary" },
        "markdownImageText": { "dark": "darkPrimary2", "light": "lightBlue" },
        "markdownCodeBlock": { "dark": "darkInk", "light": "lightInk" },
        "syntaxComment": { "dark": "darkInk3", "light": "lightInk3" },
        "syntaxKeyword": { "dark": "darkViolet", "light": "lightViolet" },
        "syntaxFunction": { "dark": "darkPrimary", "light": "lightPrimaryDeep" },
        "syntaxVariable": { "dark": "darkInk", "light": "lightInk" },
        "syntaxString": { "dark": "darkGreen", "light": "lightGreenDeep" },
        "syntaxNumber": { "dark": "darkNote", "light": "lightGoldDeep" },
        "syntaxType": { "dark": "darkGold", "light": "lightGold" },
        "syntaxOperator": { "dark": "darkInk2", "light": "lightInk2" },
        "syntaxPunctuation": { "dark": "darkInk2", "light": "lightInk2" }
      }
    };
    // 玄墨（ink）：取《工作台群 UI 设计规范》玄墨令牌（深色台面 + 青玉辉光）。
    // 规范里玄墨只有深色一套，所以明暗两半同值 —— 选中即固定深色台面，
    // 与上游深色专用变体（catppuccin-frappe 等）同构，T22 跳过该情形。
    const ink_night = {
      "$schema": "https://opencode.ai/theme.json",
      "defs": {},
      "theme": {
        "primary": { "dark": "#33E0C0", "light": "#33E0C0" },
        "secondary": { "dark": "#3FB6F0", "light": "#3FB6F0" },
        "accent": { "dark": "#FF7A66", "light": "#FF7A66" },
        "error": { "dark": "#FF7A66", "light": "#FF7A66" },
        "warning": { "dark": "#F2C14E", "light": "#F2C14E" },
        "success": { "dark": "#4ADE80", "light": "#4ADE80" },
        "info": { "dark": "#3FB6F0", "light": "#3FB6F0" },
        "text": { "dark": "#E8F2ED", "light": "#E8F2ED" },
        "textMuted": { "dark": "#A6BAB2", "light": "#A6BAB2" },
        "background": { "dark": "#0C1312", "light": "#0C1312" },
        "backgroundPanel": { "dark": "#141D1B", "light": "#141D1B" },
        "backgroundElement": { "dark": "#16201E", "light": "#16201E" },
        "border": { "dark": "#2E3D3A", "light": "#2E3D3A" },
        "borderActive": { "dark": "#33E0C0", "light": "#33E0C0" },
        "borderSubtle": { "dark": "#1E2A27", "light": "#1E2A27" },
        "diffAdded": { "dark": "#4ADE80", "light": "#4ADE80" },
        "diffRemoved": { "dark": "#FF7A66", "light": "#FF7A66" },
        "diffContext": { "dark": "#6E827A", "light": "#6E827A" },
        "diffHunkHeader": { "dark": "#6E827A", "light": "#6E827A" },
        "diffHighlightAdded": { "dark": "#7CE8B0", "light": "#7CE8B0" },
        "diffHighlightRemoved": { "dark": "#FF9A88", "light": "#FF9A88" },
        "diffAddedBg": { "dark": "#12261F", "light": "#12261F" },
        "diffRemovedBg": { "dark": "#2C1A16", "light": "#2C1A16" },
        "diffContextBg": { "dark": "#141D1B", "light": "#141D1B" },
        "diffLineNumber": { "dark": "#6E827A", "light": "#6E827A" },
        "diffAddedLineNumberBg": { "dark": "#193329", "light": "#193329" },
        "diffRemovedLineNumberBg": { "dark": "#3A241E", "light": "#3A241E" },
        "markdownText": { "dark": "#E8F2ED", "light": "#E8F2ED" },
        "markdownHeading": { "dark": "#33E0C0", "light": "#33E0C0" },
        "markdownLink": { "dark": "#33E0C0", "light": "#33E0C0" },
        "markdownLinkText": { "dark": "#3FB6F0", "light": "#3FB6F0" },
        "markdownCode": { "dark": "#E3B65C", "light": "#E3B65C" },
        "markdownBlockQuote": { "dark": "#A6BAB2", "light": "#A6BAB2" },
        "markdownEmph": { "dark": "#F2C14E", "light": "#F2C14E" },
        "markdownStrong": { "dark": "#E8F2ED", "light": "#E8F2ED" },
        "markdownHorizontalRule": { "dark": "#2E3D3A", "light": "#2E3D3A" },
        "markdownListItem": { "dark": "#33E0C0", "light": "#33E0C0" },
        "markdownListEnumeration": { "dark": "#3FB6F0", "light": "#3FB6F0" },
        "markdownImage": { "dark": "#33E0C0", "light": "#33E0C0" },
        "markdownImageText": { "dark": "#3FB6F0", "light": "#3FB6F0" },
        "markdownCodeBlock": { "dark": "#E8F2ED", "light": "#E8F2ED" },
        "syntaxComment": { "dark": "#6E827A", "light": "#6E827A" },
        "syntaxKeyword": { "dark": "#A794F5", "light": "#A794F5" },
        "syntaxFunction": { "dark": "#33E0C0", "light": "#33E0C0" },
        "syntaxVariable": { "dark": "#E8F2ED", "light": "#E8F2ED" },
        "syntaxString": { "dark": "#4ADE80", "light": "#4ADE80" },
        "syntaxNumber": { "dark": "#E3B65C", "light": "#E3B65C" },
        "syntaxType": { "dark": "#F2C14E", "light": "#F2C14E" },
        "syntaxOperator": { "dark": "#A6BAB2", "light": "#A6BAB2" },
        "syntaxPunctuation": { "dark": "#A6BAB2", "light": "#A6BAB2" }
      }
    };
    const amoled = {
      "defs": {},
      "theme": {
    "background": {
      "dark": "#000000",
      "light": "#F0F0F0"
    },
    "backgroundPanel": {
      "dark": "#121212",
      "light": "#E0E0E0"
    },
    "backgroundElement": {
      "dark": "#242424",
      "light": "#D0D0D0"
    },
    "text": {
      "dark": "#FFFFFF",
      "light": "#0A0A0A"
    },
    "textMuted": {
      "dark": "#A5A5A5",
      "light": "#3B3B3B"
    },
    "primary": {
      "dark": "#B388FF",
      "light": "#6200FF"
    },
    "secondary": {
      "dark": "#FF4081",
      "light": "#F8007C"
    },
    "accent": {
      "dark": "#FF4081",
      "light": "#FF0080"
    },
    "error": {
      "dark": "#FF1744",
      "light": "#FA1743"
    },
    "warning": {
      "dark": "#FFEA00",
      "light": "#AD7400"
    },
    "success": {
      "dark": "#00FF88",
      "light": "#00934B"
    },
    "info": {
      "dark": "#18FFFF",
      "light": "#0087C4"
    },
    "border": {
      "dark": "#D6D6D6",
      "light": "#2F2F2F"
    },
    "borderActive": {
      "dark": "#ADADAD",
      "light": "#545454"
    },
    "syntaxComment": {
      "dark": "#7D7D7D",
      "light": "#636363"
    },
    "syntaxKeyword": {
      "dark": "#FF00FF",
      "light": "#AA00C7"
    },
    "syntaxFunction": {
      "dark": "#B388FF",
      "light": "#6200FF"
    },
    "syntaxVariable": {
      "dark": "#FFFFFF",
      "light": "#0A0A0A"
    },
    "syntaxString": {
      "dark": "#00FF88",
      "light": "#00733B"
    },
    "syntaxNumber": {
      "dark": "#B388FF",
      "light": "#6200FF"
    },
    "syntaxType": {
      "dark": "#18FFFF",
      "light": "#006A9A"
    },
    "syntaxOperator": {
      "dark": "#A5A5A5",
      "light": "#3B3B3B"
    },
    "markdownLink": {
      "dark": "#FF4081",
      "light": "#C40062"
    },
    "markdownHeading": {
      "dark": "#FFFFFF",
      "light": "#0A0A0A"
    },
    "markdownCode": {
      "dark": "#B388FF",
      "light": "#6200FF"
    },
    "markdownEmph": {
      "dark": "#FFFFFF",
      "light": "#0A0A0A"
    },
    "markdownStrong": {
      "dark": "#FFFFFF",
      "light": "#0A0A0A"
    },
    "markdownBlockQuote": {
      "dark": "#A5A5A5",
      "light": "#3B3B3B"
    },
    "markdownHorizontalRule": {
      "dark": "#D6D6D6",
      "light": "#2F2F2F"
    },
    "diffAdded": {
      "dark": "#00FF88",
      "light": "#00E676"
    },
    "diffRemoved": {
      "dark": "#FF1744",
      "light": "#FF1744"
    },
    "diffAddedBg": {
      "dark": "#00381E",
      "light": "#CEEFDF"
    },
    "diffRemovedBg": {
      "dark": "#38050F",
      "light": "#F2D2D8"
    },
    "diffAddedLineNumberBg": {
      "dark": "#00381E",
      "light": "#CEEFDF"
    },
    "diffRemovedLineNumberBg": {
      "dark": "#38050F",
      "light": "#F2D2D8"
    }
      }
    };
    const dracula = {
      "$schema": "https://opencode.ai/theme.json",
      "defs": {
    "background": "#282a36",
    "currentLine": "#44475a",
    "selection": "#44475a",
    "foreground": "#f8f8f2",
    "comment": "#CCD2E2",
    "cyan": "#8be9fd",
    "green": "#50fa7b",
    "orange": "#ffb86c",
    "pink": "#ff79c6",
    "purple": "#bd93f9",
    "red": "#ff5555",
    "yellow": "#f1fa8c"
      },
      "theme": {
    "primary": {
      "dark": "purple",
      "light": "purple"
    },
    "secondary": {
      "dark": "pink",
      "light": "pink"
    },
    "accent": {
      "dark": "cyan",
      "light": "cyan"
    },
    "error": {
      "dark": "red",
      "light": "red"
    },
    "warning": {
      "dark": "yellow",
      "light": "yellow"
    },
    "success": {
      "dark": "green",
      "light": "green"
    },
    "info": {
      "dark": "orange",
      "light": "orange"
    },
    "text": {
      "dark": "foreground",
      "light": "#282a36"
    },
    "textMuted": {
      "dark": "comment",
      "light": "#6272a4"
    },
    "background": {
      "dark": "#282a36",
      "light": "#f8f8f2"
    },
    "backgroundPanel": {
      "dark": "#21222c",
      "light": "#e8e8e2"
    },
    "backgroundElement": {
      "dark": "currentLine",
      "light": "#d8d8d2"
    },
    "border": {
      "dark": "currentLine",
      "light": "#c8c8c2"
    },
    "borderActive": {
      "dark": "purple",
      "light": "purple"
    },
    "borderSubtle": {
      "dark": "#191a21",
      "light": "#e0e0e0"
    },
    "diffAdded": {
      "dark": "green",
      "light": "green"
    },
    "diffRemoved": {
      "dark": "red",
      "light": "red"
    },
    "diffContext": {
      "dark": "comment",
      "light": "#6272a4"
    },
    "diffHunkHeader": {
      "dark": "comment",
      "light": "#6272a4"
    },
    "diffHighlightAdded": {
      "dark": "green",
      "light": "green"
    },
    "diffHighlightRemoved": {
      "dark": "red",
      "light": "red"
    },
    "diffAddedBg": {
      "dark": "#1a3a1a",
      "light": "#e0ffe0"
    },
    "diffRemovedBg": {
      "dark": "#3a1a1a",
      "light": "#ffe0e0"
    },
    "diffContextBg": {
      "dark": "#21222c",
      "light": "#e8e8e2"
    },
    "diffLineNumber": {
      "dark": "#989aa4",
      "light": "#686865"
    },
    "diffAddedLineNumberBg": {
      "dark": "#1a3a1a",
      "light": "#e0ffe0"
    },
    "diffRemovedLineNumberBg": {
      "dark": "#3a1a1a",
      "light": "#ffe0e0"
    },
    "markdownText": {
      "dark": "foreground",
      "light": "#282a36"
    },
    "markdownHeading": {
      "dark": "purple",
      "light": "purple"
    },
    "markdownLink": {
      "dark": "cyan",
      "light": "cyan"
    },
    "markdownLinkText": {
      "dark": "pink",
      "light": "pink"
    },
    "markdownCode": {
      "dark": "green",
      "light": "green"
    },
    "markdownBlockQuote": {
      "dark": "comment",
      "light": "#6272a4"
    },
    "markdownEmph": {
      "dark": "yellow",
      "light": "yellow"
    },
    "markdownStrong": {
      "dark": "orange",
      "light": "orange"
    },
    "markdownHorizontalRule": {
      "dark": "comment",
      "light": "#6272a4"
    },
    "markdownListItem": {
      "dark": "purple",
      "light": "purple"
    },
    "markdownListEnumeration": {
      "dark": "cyan",
      "light": "cyan"
    },
    "markdownImage": {
      "dark": "cyan",
      "light": "cyan"
    },
    "markdownImageText": {
      "dark": "pink",
      "light": "pink"
    },
    "markdownCodeBlock": {
      "dark": "foreground",
      "light": "#282a36"
    },
    "syntaxComment": {
      "dark": "comment",
      "light": "#6272a4"
    },
    "syntaxKeyword": {
      "dark": "pink",
      "light": "pink"
    },
    "syntaxFunction": {
      "dark": "green",
      "light": "green"
    },
    "syntaxVariable": {
      "dark": "foreground",
      "light": "#282a36"
    },
    "syntaxString": {
      "dark": "yellow",
      "light": "yellow"
    },
    "syntaxNumber": {
      "dark": "purple",
      "light": "purple"
    },
    "syntaxType": {
      "dark": "cyan",
      "light": "cyan"
    },
    "syntaxOperator": {
      "dark": "pink",
      "light": "pink"
    },
    "syntaxPunctuation": {
      "dark": "foreground",
      "light": "#282a36"
    }
      }
    };
    const everforest = {
      "$schema": "https://opencode.ai/theme.json",
      "defs": {
    "darkStep1": "#2d353b",
    "darkStep2": "#333c43",
    "darkStep3": "#343f44",
    "darkStep4": "#3d484d",
    "darkStep5": "#475258",
    "darkStep6": "#7a8478",
    "darkStep7": "#859289",
    "darkStep8": "#9da9a0",
    "darkStep9": "#a7c080",
    "darkStep10": "#83c092",
    "darkStep11": "#BEC3BD",
    "darkStep12": "#D9CEB5",
    "darkRed": "#e67e80",
    "darkOrange": "#e69875",
    "darkGreen": "#a7c080",
    "darkCyan": "#83c092",
    "darkYellow": "#dbbc7f",
    "lightStep1": "#fdf6e3",
    "lightStep2": "#efebd4",
    "lightStep3": "#f4f0d9",
    "lightStep4": "#efebd4",
    "lightStep5": "#e6e2cc",
    "lightStep6": "#a6b0a0",
    "lightStep7": "#939f91",
    "lightStep8": "#829181",
    "lightStep9": "#8da101",
    "lightStep10": "#35a77c",
    "lightStep11": "#a6b0a0",
    "lightStep12": "#5c6a72",
    "lightRed": "#f85552",
    "lightOrange": "#f57d26",
    "lightGreen": "#8da101",
    "lightCyan": "#35a77c",
    "lightYellow": "#dfa000"
      },
      "theme": {
    "primary": {
      "dark": "darkStep9",
      "light": "lightStep9"
    },
    "secondary": {
      "dark": "#7fbbb3",
      "light": "#3a94c5"
    },
    "accent": {
      "dark": "#d699b6",
      "light": "#df69ba"
    },
    "error": {
      "dark": "darkRed",
      "light": "lightRed"
    },
    "warning": {
      "dark": "darkOrange",
      "light": "lightOrange"
    },
    "success": {
      "dark": "darkGreen",
      "light": "lightGreen"
    },
    "info": {
      "dark": "darkCyan",
      "light": "lightCyan"
    },
    "text": {
      "dark": "darkStep12",
      "light": "lightStep12"
    },
    "textMuted": {
      "dark": "darkStep11",
      "light": "lightStep11"
    },
    "background": {
      "dark": "darkStep1",
      "light": "lightStep1"
    },
    "backgroundPanel": {
      "dark": "darkStep2",
      "light": "lightStep2"
    },
    "backgroundElement": {
      "dark": "darkStep3",
      "light": "lightStep3"
    },
    "border": {
      "dark": "darkStep7",
      "light": "lightStep7"
    },
    "borderActive": {
      "dark": "darkStep8",
      "light": "lightStep8"
    },
    "borderSubtle": {
      "dark": "darkStep6",
      "light": "lightStep6"
    },
    "diffAdded": {
      "dark": "#4fd6be",
      "light": "#1e725c"
    },
    "diffRemoved": {
      "dark": "#c53b53",
      "light": "#c53b53"
    },
    "diffContext": {
      "dark": "#828bb8",
      "light": "#7086b5"
    },
    "diffHunkHeader": {
      "dark": "#828bb8",
      "light": "#7086b5"
    },
    "diffHighlightAdded": {
      "dark": "#b8db87",
      "light": "#4db380"
    },
    "diffHighlightRemoved": {
      "dark": "#e26a75",
      "light": "#f52a65"
    },
    "diffAddedBg": {
      "dark": "#20303b",
      "light": "#d5e5d5"
    },
    "diffRemovedBg": {
      "dark": "#37222c",
      "light": "#f7d8db"
    },
    "diffContextBg": {
      "dark": "darkStep2",
      "light": "lightStep2"
    },
    "diffLineNumber": {
      "dark": "#a0a5a7",
      "light": "#5b5951"
    },
    "diffAddedLineNumberBg": {
      "dark": "#1b2b34",
      "light": "#c5d5c5"
    },
    "diffRemovedLineNumberBg": {
      "dark": "#2d1f26",
      "light": "#e7c8cb"
    },
    "markdownText": {
      "dark": "darkStep12",
      "light": "lightStep12"
    },
    "markdownHeading": {
      "dark": "#d699b6",
      "light": "#df69ba"
    },
    "markdownLink": {
      "dark": "darkStep9",
      "light": "lightStep9"
    },
    "markdownLinkText": {
      "dark": "darkCyan",
      "light": "lightCyan"
    },
    "markdownCode": {
      "dark": "darkGreen",
      "light": "lightGreen"
    },
    "markdownBlockQuote": {
      "dark": "darkYellow",
      "light": "lightYellow"
    },
    "markdownEmph": {
      "dark": "darkYellow",
      "light": "lightYellow"
    },
    "markdownStrong": {
      "dark": "darkOrange",
      "light": "lightOrange"
    },
    "markdownHorizontalRule": {
      "dark": "darkStep11",
      "light": "lightStep11"
    },
    "markdownListItem": {
      "dark": "darkStep9",
      "light": "lightStep9"
    },
    "markdownListEnumeration": {
      "dark": "darkCyan",
      "light": "lightCyan"
    },
    "markdownImage": {
      "dark": "darkStep9",
      "light": "lightStep9"
    },
    "markdownImageText": {
      "dark": "darkCyan",
      "light": "lightCyan"
    },
    "markdownCodeBlock": {
      "dark": "darkStep12",
      "light": "lightStep12"
    },
    "syntaxComment": {
      "dark": "darkStep11",
      "light": "lightStep11"
    },
    "syntaxKeyword": {
      "dark": "#d699b6",
      "light": "#df69ba"
    },
    "syntaxFunction": {
      "dark": "darkStep9",
      "light": "lightStep9"
    },
    "syntaxVariable": {
      "dark": "darkRed",
      "light": "lightRed"
    },
    "syntaxString": {
      "dark": "darkGreen",
      "light": "lightGreen"
    },
    "syntaxNumber": {
      "dark": "darkOrange",
      "light": "lightOrange"
    },
    "syntaxType": {
      "dark": "darkYellow",
      "light": "lightYellow"
    },
    "syntaxOperator": {
      "dark": "darkCyan",
      "light": "lightCyan"
    },
    "syntaxPunctuation": {
      "dark": "darkStep12",
      "light": "lightStep12"
    }
      }
    };
    const github = {
      "$schema": "https://opencode.ai/theme.json",
      "defs": {
    "darkBg": "#0d1117",
    "darkBgAlt": "#010409",
    "darkBgPanel": "#161b22",
    "darkFg": "#c9d1d9",
    "darkFgMuted": "#949DA6",
    "darkBlue": "#59A6FF",
    "darkGreen": "#3fb950",
    "darkRed": "#f85149",
    "darkOrange": "#d29922",
    "darkPurple": "#bc8cff",
    "darkPink": "#ff7b72",
    "darkYellow": "#e3b341",
    "darkCyan": "#39c5cf",
    "lightBg": "#ffffff",
    "lightBgAlt": "#f6f8fa",
    "lightBgPanel": "#f0f3f6",
    "lightFg": "#24292f",
    "lightFgMuted": "#57606a",
    "lightBlue": "#0969da",
    "lightGreen": "#1a7f37",
    "lightRed": "#cf222e",
    "lightOrange": "#bc4c00",
    "lightPurple": "#8250df",
    "lightPink": "#bf3989",
    "lightYellow": "#9a6700",
    "lightCyan": "#1b7c83"
      },
      "theme": {
    "primary": {
      "dark": "darkBlue",
      "light": "lightBlue"
    },
    "secondary": {
      "dark": "darkPurple",
      "light": "lightPurple"
    },
    "accent": {
      "dark": "darkCyan",
      "light": "lightCyan"
    },
    "error": {
      "dark": "darkRed",
      "light": "lightRed"
    },
    "warning": {
      "dark": "darkYellow",
      "light": "lightYellow"
    },
    "success": {
      "dark": "darkGreen",
      "light": "lightGreen"
    },
    "info": {
      "dark": "darkOrange",
      "light": "lightOrange"
    },
    "text": {
      "dark": "darkFg",
      "light": "lightFg"
    },
    "textMuted": {
      "dark": "darkFgMuted",
      "light": "lightFgMuted"
    },
    "background": {
      "dark": "darkBg",
      "light": "lightBg"
    },
    "backgroundPanel": {
      "dark": "darkBgAlt",
      "light": "lightBgAlt"
    },
    "backgroundElement": {
      "dark": "darkBgPanel",
      "light": "lightBgPanel"
    },
    "border": {
      "dark": "#30363d",
      "light": "#d0d7de"
    },
    "borderActive": {
      "dark": "darkBlue",
      "light": "lightBlue"
    },
    "borderSubtle": {
      "dark": "#21262d",
      "light": "#d8dee4"
    },
    "diffAdded": {
      "dark": "darkGreen",
      "light": "lightGreen"
    },
    "diffRemoved": {
      "dark": "darkRed",
      "light": "lightRed"
    },
    "diffContext": {
      "dark": "darkFgMuted",
      "light": "lightFgMuted"
    },
    "diffHunkHeader": {
      "dark": "darkBlue",
      "light": "lightBlue"
    },
    "diffHighlightAdded": {
      "dark": "#3fb950",
      "light": "#1a7f37"
    },
    "diffHighlightRemoved": {
      "dark": "#f85149",
      "light": "#cf222e"
    },
    "diffAddedBg": {
      "dark": "#033a16",
      "light": "#dafbe1"
    },
    "diffRemovedBg": {
      "dark": "#67060c",
      "light": "#ffebe9"
    },
    "diffContextBg": {
      "dark": "darkBgAlt",
      "light": "lightBgAlt"
    },
    "diffLineNumber": {
      "dark": "#95999e",
      "light": "textMuted"
    },
    "diffAddedLineNumberBg": {
      "dark": "#033a16",
      "light": "#dafbe1"
    },
    "diffRemovedLineNumberBg": {
      "dark": "#67060c",
      "light": "#ffebe9"
    },
    "markdownText": {
      "dark": "darkFg",
      "light": "lightFg"
    },
    "markdownHeading": {
      "dark": "darkBlue",
      "light": "lightBlue"
    },
    "markdownLink": {
      "dark": "darkBlue",
      "light": "lightBlue"
    },
    "markdownLinkText": {
      "dark": "darkCyan",
      "light": "lightCyan"
    },
    "markdownCode": {
      "dark": "darkPink",
      "light": "lightPink"
    },
    "markdownBlockQuote": {
      "dark": "darkFgMuted",
      "light": "lightFgMuted"
    },
    "markdownEmph": {
      "dark": "darkYellow",
      "light": "lightYellow"
    },
    "markdownStrong": {
      "dark": "darkOrange",
      "light": "lightOrange"
    },
    "markdownHorizontalRule": {
      "dark": "#30363d",
      "light": "#d0d7de"
    },
    "markdownListItem": {
      "dark": "darkBlue",
      "light": "lightBlue"
    },
    "markdownListEnumeration": {
      "dark": "darkCyan",
      "light": "lightCyan"
    },
    "markdownImage": {
      "dark": "darkBlue",
      "light": "lightBlue"
    },
    "markdownImageText": {
      "dark": "darkCyan",
      "light": "lightCyan"
    },
    "markdownCodeBlock": {
      "dark": "darkFg",
      "light": "lightFg"
    },
    "syntaxComment": {
      "dark": "darkFgMuted",
      "light": "lightFgMuted"
    },
    "syntaxKeyword": {
      "dark": "darkPink",
      "light": "lightRed"
    },
    "syntaxFunction": {
      "dark": "darkPurple",
      "light": "lightPurple"
    },
    "syntaxVariable": {
      "dark": "darkOrange",
      "light": "lightOrange"
    },
    "syntaxString": {
      "dark": "darkCyan",
      "light": "lightBlue"
    },
    "syntaxNumber": {
      "dark": "darkBlue",
      "light": "lightCyan"
    },
    "syntaxType": {
      "dark": "darkOrange",
      "light": "lightOrange"
    },
    "syntaxOperator": {
      "dark": "darkPink",
      "light": "lightRed"
    },
    "syntaxPunctuation": {
      "dark": "darkFg",
      "light": "lightFg"
    }
      }
    };
    const gruvbox = {
      "$schema": "https://opencode.ai/theme.json",
      "defs": {
    "darkBg0": "#282828",
    "darkBg1": "#3c3836",
    "darkBg2": "#504945",
    "darkBg3": "#665c54",
    "darkFg0": "#fbf1c7",
    "darkFg1": "#EDDFBA",
    "darkGray": "#DAD5CF",
    "darkRed": "#cc241d",
    "darkGreen": "#98971a",
    "darkYellow": "#d79921",
    "darkBlue": "#458588",
    "darkPurple": "#b16286",
    "darkAqua": "#689d6a",
    "darkOrange": "#d65d0e",
    "darkRedBright": "#FC7B6B",
    "darkGreenBright": "#b8bb26",
    "darkYellowBright": "#fabd2f",
    "darkBlueBright": "#88A99C",
    "darkPurpleBright": "#D58DA1",
    "darkAquaBright": "#8ec07c",
    "darkOrangeBright": "#fe8019",
    "lightBg0": "#fbf1c7",
    "lightBg1": "#ebdbb2",
    "lightBg2": "#d5c4a1",
    "lightBg3": "#bdae93",
    "lightFg0": "#282828",
    "lightFg1": "#3c3836",
    "lightGray": "#7c6f64",
    "lightRed": "#9d0006",
    "lightGreen": "#79740e",
    "lightYellow": "#b57614",
    "lightBlue": "#076678",
    "lightPurple": "#8f3f71",
    "lightAqua": "#427b58",
    "lightOrange": "#af3a03"
      },
      "theme": {
    "primary": {
      "dark": "darkBlueBright",
      "light": "lightBlue"
    },
    "secondary": {
      "dark": "darkPurpleBright",
      "light": "lightPurple"
    },
    "accent": {
      "dark": "darkAquaBright",
      "light": "lightAqua"
    },
    "error": {
      "dark": "darkRedBright",
      "light": "lightRed"
    },
    "warning": {
      "dark": "darkOrangeBright",
      "light": "lightOrange"
    },
    "success": {
      "dark": "darkGreenBright",
      "light": "lightGreen"
    },
    "info": {
      "dark": "darkYellowBright",
      "light": "lightYellow"
    },
    "text": {
      "dark": "darkFg1",
      "light": "lightFg1"
    },
    "textMuted": {
      "dark": "darkGray",
      "light": "lightGray"
    },
    "background": {
      "dark": "darkBg0",
      "light": "lightBg0"
    },
    "backgroundPanel": {
      "dark": "darkBg1",
      "light": "lightBg1"
    },
    "backgroundElement": {
      "dark": "darkBg2",
      "light": "lightBg2"
    },
    "border": {
      "dark": "darkBg3",
      "light": "lightBg3"
    },
    "borderActive": {
      "dark": "darkFg1",
      "light": "lightFg1"
    },
    "borderSubtle": {
      "dark": "darkBg2",
      "light": "lightBg2"
    },
    "diffAdded": {
      "dark": "darkGreen",
      "light": "lightGreen"
    },
    "diffRemoved": {
      "dark": "darkRed",
      "light": "lightRed"
    },
    "diffContext": {
      "dark": "darkGray",
      "light": "lightGray"
    },
    "diffHunkHeader": {
      "dark": "darkAqua",
      "light": "lightAqua"
    },
    "diffHighlightAdded": {
      "dark": "darkGreenBright",
      "light": "lightGreen"
    },
    "diffHighlightRemoved": {
      "dark": "darkRedBright",
      "light": "lightRed"
    },
    "diffAddedBg": {
      "dark": "#32302f",
      "light": "#dcd8a4"
    },
    "diffRemovedBg": {
      "dark": "#322929",
      "light": "#e2c7c3"
    },
    "diffContextBg": {
      "dark": "darkBg1",
      "light": "lightBg1"
    },
    "diffLineNumber": {
      "dark": "#a8a29e",
      "light": "#564f43"
    },
    "diffAddedLineNumberBg": {
      "dark": "#2a2827",
      "light": "#cec99e"
    },
    "diffRemovedLineNumberBg": {
      "dark": "#2a2222",
      "light": "#d3bdb9"
    },
    "markdownText": {
      "dark": "darkFg1",
      "light": "lightFg1"
    },
    "markdownHeading": {
      "dark": "darkBlueBright",
      "light": "lightBlue"
    },
    "markdownLink": {
      "dark": "darkAquaBright",
      "light": "lightAqua"
    },
    "markdownLinkText": {
      "dark": "darkGreenBright",
      "light": "lightGreen"
    },
    "markdownCode": {
      "dark": "darkYellowBright",
      "light": "lightYellow"
    },
    "markdownBlockQuote": {
      "dark": "darkGray",
      "light": "lightGray"
    },
    "markdownEmph": {
      "dark": "darkPurpleBright",
      "light": "lightPurple"
    },
    "markdownStrong": {
      "dark": "darkOrangeBright",
      "light": "lightOrange"
    },
    "markdownHorizontalRule": {
      "dark": "darkGray",
      "light": "lightGray"
    },
    "markdownListItem": {
      "dark": "darkBlueBright",
      "light": "lightBlue"
    },
    "markdownListEnumeration": {
      "dark": "darkAquaBright",
      "light": "lightAqua"
    },
    "markdownImage": {
      "dark": "darkAquaBright",
      "light": "lightAqua"
    },
    "markdownImageText": {
      "dark": "darkGreenBright",
      "light": "lightGreen"
    },
    "markdownCodeBlock": {
      "dark": "darkFg1",
      "light": "lightFg1"
    },
    "syntaxComment": {
      "dark": "darkGray",
      "light": "lightGray"
    },
    "syntaxKeyword": {
      "dark": "darkRedBright",
      "light": "lightRed"
    },
    "syntaxFunction": {
      "dark": "darkGreenBright",
      "light": "lightGreen"
    },
    "syntaxVariable": {
      "dark": "darkBlueBright",
      "light": "lightBlue"
    },
    "syntaxString": {
      "dark": "darkYellowBright",
      "light": "lightYellow"
    },
    "syntaxNumber": {
      "dark": "darkPurpleBright",
      "light": "lightPurple"
    },
    "syntaxType": {
      "dark": "darkAquaBright",
      "light": "lightAqua"
    },
    "syntaxOperator": {
      "dark": "darkOrangeBright",
      "light": "lightOrange"
    },
    "syntaxPunctuation": {
      "dark": "darkFg1",
      "light": "lightFg1"
    }
      }
    };
    const kanagawa = {
      "$schema": "https://opencode.ai/theme.json",
      "defs": {
    "sumiInk0": "#1F1F28",
    "sumiInk1": "#2A2A37",
    "sumiInk2": "#363646",
    "sumiInk3": "#54546D",
    "fujiWhite": "#DCD7BA",
    "oldWhite": "#C8C093",
    "fujiGray": "#BABAB6",
    "oniViolet": "#9D88BD",
    "crystalBlue": "#7E9CD8",
    "carpYellow": "#C38D9D",
    "sakuraPink": "#D27E99",
    "waveAqua": "#76946A",
    "roninYellow": "#D7A657",
    "dragonRed": "#E82424",
    "lotusGreen": "#98BB6C",
    "waveBlue": "#2D4F67",
    "lightBg": "#F2E9DE",
    "lightPaper": "#EAE4D7",
    "lightText": "#54433A",
    "lightGray": "#9E9389"
      },
      "theme": {
    "primary": {
      "dark": "crystalBlue",
      "light": "waveBlue"
    },
    "secondary": {
      "dark": "oniViolet",
      "light": "oniViolet"
    },
    "accent": {
      "dark": "sakuraPink",
      "light": "sakuraPink"
    },
    "error": {
      "dark": "dragonRed",
      "light": "dragonRed"
    },
    "warning": {
      "dark": "roninYellow",
      "light": "roninYellow"
    },
    "success": {
      "dark": "lotusGreen",
      "light": "lotusGreen"
    },
    "info": {
      "dark": "waveAqua",
      "light": "waveAqua"
    },
    "text": {
      "dark": "fujiWhite",
      "light": "lightText"
    },
    "textMuted": {
      "dark": "fujiGray",
      "light": "lightGray"
    },
    "background": {
      "dark": "sumiInk0",
      "light": "lightBg"
    },
    "backgroundPanel": {
      "dark": "sumiInk1",
      "light": "lightPaper"
    },
    "backgroundElement": {
      "dark": "sumiInk2",
      "light": "#E3DCD2"
    },
    "border": {
      "dark": "sumiInk3",
      "light": "#D4CBBF"
    },
    "borderActive": {
      "dark": "carpYellow",
      "light": "carpYellow"
    },
    "borderSubtle": {
      "dark": "sumiInk2",
      "light": "#DCD4C9"
    },
    "diffAdded": {
      "dark": "lotusGreen",
      "light": "lotusGreen"
    },
    "diffRemoved": {
      "dark": "dragonRed",
      "light": "dragonRed"
    },
    "diffContext": {
      "dark": "fujiGray",
      "light": "lightGray"
    },
    "diffHunkHeader": {
      "dark": "waveBlue",
      "light": "waveBlue"
    },
    "diffHighlightAdded": {
      "dark": "#A9D977",
      "light": "#89AF5B"
    },
    "diffHighlightRemoved": {
      "dark": "#F24A4A",
      "light": "#D61F1F"
    },
    "diffAddedBg": {
      "dark": "#252E25",
      "light": "#EAF3E4"
    },
    "diffRemovedBg": {
      "dark": "#362020",
      "light": "#FBE6E6"
    },
    "diffContextBg": {
      "dark": "sumiInk1",
      "light": "lightPaper"
    },
    "diffLineNumber": {
      "dark": "#9090a0",
      "light": "#65615c"
    },
    "diffAddedLineNumberBg": {
      "dark": "#202820",
      "light": "#DDE8D6"
    },
    "diffRemovedLineNumberBg": {
      "dark": "#2D1C1C",
      "light": "#F2DADA"
    },
    "markdownText": {
      "dark": "fujiWhite",
      "light": "lightText"
    },
    "markdownHeading": {
      "dark": "oniViolet",
      "light": "oniViolet"
    },
    "markdownLink": {
      "dark": "crystalBlue",
      "light": "waveBlue"
    },
    "markdownLinkText": {
      "dark": "waveAqua",
      "light": "waveAqua"
    },
    "markdownCode": {
      "dark": "lotusGreen",
      "light": "lotusGreen"
    },
    "markdownBlockQuote": {
      "dark": "fujiGray",
      "light": "lightGray"
    },
    "markdownEmph": {
      "dark": "carpYellow",
      "light": "carpYellow"
    },
    "markdownStrong": {
      "dark": "roninYellow",
      "light": "roninYellow"
    },
    "markdownHorizontalRule": {
      "dark": "fujiGray",
      "light": "lightGray"
    },
    "markdownListItem": {
      "dark": "crystalBlue",
      "light": "waveBlue"
    },
    "markdownListEnumeration": {
      "dark": "waveAqua",
      "light": "waveAqua"
    },
    "markdownImage": {
      "dark": "crystalBlue",
      "light": "waveBlue"
    },
    "markdownImageText": {
      "dark": "waveAqua",
      "light": "waveAqua"
    },
    "markdownCodeBlock": {
      "dark": "fujiWhite",
      "light": "lightText"
    },
    "syntaxComment": {
      "dark": "fujiGray",
      "light": "lightGray"
    },
    "syntaxKeyword": {
      "dark": "oniViolet",
      "light": "oniViolet"
    },
    "syntaxFunction": {
      "dark": "crystalBlue",
      "light": "waveBlue"
    },
    "syntaxVariable": {
      "dark": "fujiWhite",
      "light": "lightText"
    },
    "syntaxString": {
      "dark": "lotusGreen",
      "light": "lotusGreen"
    },
    "syntaxNumber": {
      "dark": "roninYellow",
      "light": "roninYellow"
    },
    "syntaxType": {
      "dark": "carpYellow",
      "light": "carpYellow"
    },
    "syntaxOperator": {
      "dark": "sakuraPink",
      "light": "sakuraPink"
    },
    "syntaxPunctuation": {
      "dark": "fujiWhite",
      "light": "lightText"
    }
      }
    };
    const lucent_orng = {
      "$schema": "https://opencode.ai/theme.json",
      "defs": {
    "darkStep6": "#3c3c3c",
    "darkStep11": "#929292",
    "darkStep12": "#eeeeee",
    "darkSecondary": "#EE7948",
    "darkAccent": "#FFF7F1",
    "darkRed": "#e06c75",
    "darkOrange": "#F07B54",
    "darkBlue": "#6ba1e6",
    "darkCyan": "#56b6c2",
    "darkYellow": "#e5c07b",
    "darkPanelBg": "#2a1a1599",
    "lightStep6": "#d4d4d4",
    "lightStep11": "#545454",
    "lightStep12": "#1a1a1a",
    "lightSecondary": "#E67546",
    "lightAccent": "#c94d24",
    "lightRed": "#d1383d",
    "lightOrange": "#C04A23",
    "lightBlue": "#0062d1",
    "lightCyan": "#2F818F",
    "lightYellow": "#95711A",
    "lightPanelBg": "#fff5f099"
      },
      "theme": {
    "primary": {
      "dark": "darkOrange",
      "light": "lightOrange"
    },
    "secondary": {
      "dark": "darkSecondary",
      "light": "lightSecondary"
    },
    "accent": {
      "dark": "darkAccent",
      "light": "lightAccent"
    },
    "error": {
      "dark": "darkRed",
      "light": "lightRed"
    },
    "warning": {
      "dark": "darkOrange",
      "light": "lightOrange"
    },
    "success": {
      "dark": "darkBlue",
      "light": "lightBlue"
    },
    "info": {
      "dark": "darkCyan",
      "light": "lightCyan"
    },
    "text": {
      "dark": "darkStep12",
      "light": "lightStep12"
    },
    "textMuted": {
      "dark": "darkStep11",
      "light": "lightStep11"
    },
    "selectedListItemText": {
      "dark": "#0a0a0a",
      "light": "#ffffff"
    },
    "background": {
      "dark": "transparent",
      "light": "transparent"
    },
    "backgroundPanel": {
      "dark": "transparent",
      "light": "transparent"
    },
    "backgroundElement": {
      "dark": "transparent",
      "light": "transparent"
    },
    "backgroundMenu": {
      "dark": "darkPanelBg",
      "light": "lightPanelBg"
    },
    "border": {
      "dark": "darkOrange",
      "light": "lightOrange"
    },
    "borderActive": {
      "dark": "darkSecondary",
      "light": "lightAccent"
    },
    "borderSubtle": {
      "dark": "darkStep6",
      "light": "lightStep6"
    },
    "diffAdded": {
      "dark": "darkBlue",
      "light": "lightBlue"
    },
    "diffRemoved": {
      "dark": "#c53b53",
      "light": "#c53b53"
    },
    "diffContext": {
      "dark": "#828bb8",
      "light": "#7086b5"
    },
    "diffHunkHeader": {
      "dark": "#828bb8",
      "light": "#7086b5"
    },
    "diffHighlightAdded": {
      "dark": "darkBlue",
      "light": "lightBlue"
    },
    "diffHighlightRemoved": {
      "dark": "#e26a75",
      "light": "#f52a65"
    },
    "diffAddedBg": {
      "dark": "transparent",
      "light": "transparent"
    },
    "diffRemovedBg": {
      "dark": "transparent",
      "light": "transparent"
    },
    "diffContextBg": {
      "dark": "transparent",
      "light": "transparent"
    },
    "diffLineNumber": "textMuted",
    "diffAddedLineNumberBg": {
      "dark": "transparent",
      "light": "transparent"
    },
    "diffRemovedLineNumberBg": {
      "dark": "transparent",
      "light": "transparent"
    },
    "markdownText": {
      "dark": "darkStep12",
      "light": "lightStep12"
    },
    "markdownHeading": {
      "dark": "darkOrange",
      "light": "lightOrange"
    },
    "markdownLink": {
      "dark": "darkOrange",
      "light": "lightOrange"
    },
    "markdownLinkText": {
      "dark": "darkCyan",
      "light": "lightCyan"
    },
    "markdownCode": {
      "dark": "darkBlue",
      "light": "lightBlue"
    },
    "markdownBlockQuote": {
      "dark": "darkAccent",
      "light": "lightYellow"
    },
    "markdownEmph": {
      "dark": "darkYellow",
      "light": "lightYellow"
    },
    "markdownStrong": {
      "dark": "darkSecondary",
      "light": "lightOrange"
    },
    "markdownHorizontalRule": {
      "dark": "darkStep11",
      "light": "lightStep11"
    },
    "markdownListItem": {
      "dark": "darkOrange",
      "light": "lightOrange"
    },
    "markdownListEnumeration": {
      "dark": "darkCyan",
      "light": "lightCyan"
    },
    "markdownImage": {
      "dark": "darkOrange",
      "light": "lightOrange"
    },
    "markdownImageText": {
      "dark": "darkCyan",
      "light": "lightCyan"
    },
    "markdownCodeBlock": {
      "dark": "darkStep12",
      "light": "lightStep12"
    },
    "syntaxComment": {
      "dark": "darkStep11",
      "light": "lightStep11"
    },
    "syntaxKeyword": {
      "dark": "darkOrange",
      "light": "lightOrange"
    },
    "syntaxFunction": {
      "dark": "darkSecondary",
      "light": "lightAccent"
    },
    "syntaxVariable": {
      "dark": "darkRed",
      "light": "lightRed"
    },
    "syntaxString": {
      "dark": "darkBlue",
      "light": "lightBlue"
    },
    "syntaxNumber": {
      "dark": "darkAccent",
      "light": "lightOrange"
    },
    "syntaxType": {
      "dark": "darkYellow",
      "light": "lightYellow"
    },
    "syntaxOperator": {
      "dark": "darkCyan",
      "light": "lightCyan"
    },
    "syntaxPunctuation": {
      "dark": "darkStep12",
      "light": "lightStep12"
    }
      }
    };
    const matrix = {
      "$schema": "https://opencode.ai/theme.json",
      "defs": {
    "matrixInk0": "#0a0e0a",
    "matrixInk1": "#0e130d",
    "matrixInk2": "#141c12",
    "matrixInk3": "#1e2a1b",
    "rainGreen": "#2eff6a",
    "rainGreenDim": "#1cc24b",
    "rainGreenHi": "#62ff94",
    "rainCyan": "#00efff",
    "rainTeal": "#24f6d9",
    "rainPurple": "#c770ff",
    "rainOrange": "#ffa83d",
    "alertRed": "#ff4b4b",
    "alertYellow": "#e6ff57",
    "alertBlue": "#30b3ff",
    "rainGray": "#8ca391",
    "lightBg": "#eef3ea",
    "lightPaper": "#e4ebe1",
    "lightInk1": "#dae1d7",
    "lightText": "#203022",
    "lightGray": "#748476"
      },
      "theme": {
    "primary": {
      "dark": "rainGreen",
      "light": "rainGreenDim"
    },
    "secondary": {
      "dark": "rainCyan",
      "light": "rainTeal"
    },
    "accent": {
      "dark": "rainPurple",
      "light": "rainPurple"
    },
    "error": {
      "dark": "alertRed",
      "light": "alertRed"
    },
    "warning": {
      "dark": "alertYellow",
      "light": "alertYellow"
    },
    "success": {
      "dark": "rainGreenHi",
      "light": "rainGreenDim"
    },
    "info": {
      "dark": "alertBlue",
      "light": "alertBlue"
    },
    "text": {
      "dark": "rainGreenHi",
      "light": "lightText"
    },
    "textMuted": {
      "dark": "rainGray",
      "light": "lightGray"
    },
    "background": {
      "dark": "matrixInk0",
      "light": "lightBg"
    },
    "backgroundPanel": {
      "dark": "matrixInk1",
      "light": "lightPaper"
    },
    "backgroundElement": {
      "dark": "matrixInk2",
      "light": "lightInk1"
    },
    "border": {
      "dark": "matrixInk3",
      "light": "lightGray"
    },
    "borderActive": {
      "dark": "rainGreen",
      "light": "rainGreenDim"
    },
    "borderSubtle": {
      "dark": "matrixInk2",
      "light": "lightInk1"
    },
    "diffAdded": {
      "dark": "rainGreenDim",
      "light": "rainGreenDim"
    },
    "diffRemoved": {
      "dark": "alertRed",
      "light": "alertRed"
    },
    "diffContext": {
      "dark": "rainGray",
      "light": "lightGray"
    },
    "diffHunkHeader": {
      "dark": "alertBlue",
      "light": "alertBlue"
    },
    "diffHighlightAdded": {
      "dark": "#77ffaf",
      "light": "#5dac7e"
    },
    "diffHighlightRemoved": {
      "dark": "#ff7171",
      "light": "#d53a3a"
    },
    "diffAddedBg": {
      "dark": "#132616",
      "light": "#e0efde"
    },
    "diffRemovedBg": {
      "dark": "#261212",
      "light": "#f9e5e5"
    },
    "diffContextBg": {
      "dark": "matrixInk1",
      "light": "lightPaper"
    },
    "diffLineNumber": {
      "dark": "textMuted",
      "light": "#556156"
    },
    "diffAddedLineNumberBg": {
      "dark": "#0f1b11",
      "light": "#d6e7d2"
    },
    "diffRemovedLineNumberBg": {
      "dark": "#1b1414",
      "light": "#f2d2d2"
    },
    "markdownText": {
      "dark": "rainGreenHi",
      "light": "lightText"
    },
    "markdownHeading": {
      "dark": "rainCyan",
      "light": "rainTeal"
    },
    "markdownLink": {
      "dark": "alertBlue",
      "light": "alertBlue"
    },
    "markdownLinkText": {
      "dark": "rainTeal",
      "light": "rainTeal"
    },
    "markdownCode": {
      "dark": "rainGreenDim",
      "light": "rainGreenDim"
    },
    "markdownBlockQuote": {
      "dark": "rainGray",
      "light": "lightGray"
    },
    "markdownEmph": {
      "dark": "rainOrange",
      "light": "rainOrange"
    },
    "markdownStrong": {
      "dark": "alertYellow",
      "light": "alertYellow"
    },
    "markdownHorizontalRule": {
      "dark": "rainGray",
      "light": "lightGray"
    },
    "markdownListItem": {
      "dark": "alertBlue",
      "light": "alertBlue"
    },
    "markdownListEnumeration": {
      "dark": "rainTeal",
      "light": "rainTeal"
    },
    "markdownImage": {
      "dark": "alertBlue",
      "light": "alertBlue"
    },
    "markdownImageText": {
      "dark": "rainTeal",
      "light": "rainTeal"
    },
    "markdownCodeBlock": {
      "dark": "rainGreenHi",
      "light": "lightText"
    },
    "syntaxComment": {
      "dark": "rainGray",
      "light": "lightGray"
    },
    "syntaxKeyword": {
      "dark": "rainPurple",
      "light": "rainPurple"
    },
    "syntaxFunction": {
      "dark": "alertBlue",
      "light": "alertBlue"
    },
    "syntaxVariable": {
      "dark": "rainGreenHi",
      "light": "lightText"
    },
    "syntaxString": {
      "dark": "rainGreenDim",
      "light": "rainGreenDim"
    },
    "syntaxNumber": {
      "dark": "rainOrange",
      "light": "rainOrange"
    },
    "syntaxType": {
      "dark": "alertYellow",
      "light": "alertYellow"
    },
    "syntaxOperator": {
      "dark": "rainTeal",
      "light": "rainTeal"
    },
    "syntaxPunctuation": {
      "dark": "rainGreenHi",
      "light": "lightText"
    }
      }
    };
    const nord = {
      "$schema": "https://opencode.ai/theme.json",
      "defs": {
    "nord0": "#2E3440",
    "nord1": "#3B4252",
    "nord2": "#434C5E",
    "nord3": "#9399A5",
    "nord4": "#D8DEE9",
    "nord5": "#E5E9F0",
    "nord6": "#ECEFF4",
    "nord7": "#8FBCBB",
    "nord8": "#88C0D0",
    "nord9": "#96B1CB",
    "nord10": "#5E81AC",
    "nord11": "#C7757C",
    "nord12": "#DAA08D",
    "nord13": "#EBCB8B",
    "nord14": "#A3BE8C",
    "nord15": "#C3A5BD"
      },
      "theme": {
    "primary": {
      "dark": "nord8",
      "light": "nord10"
    },
    "secondary": {
      "dark": "nord9",
      "light": "nord9"
    },
    "accent": {
      "dark": "nord7",
      "light": "nord7"
    },
    "error": {
      "dark": "nord11",
      "light": "nord11"
    },
    "warning": {
      "dark": "nord12",
      "light": "nord12"
    },
    "success": {
      "dark": "nord14",
      "light": "nord14"
    },
    "info": {
      "dark": "nord8",
      "light": "nord10"
    },
    "text": {
      "dark": "nord6",
      "light": "nord0"
    },
    "textMuted": {
      "dark": "#D4D8DE",
      "light": "nord1"
    },
    "background": {
      "dark": "nord0",
      "light": "nord6"
    },
    "backgroundPanel": {
      "dark": "nord1",
      "light": "nord5"
    },
    "backgroundElement": {
      "dark": "nord2",
      "light": "nord4"
    },
    "border": {
      "dark": "nord2",
      "light": "nord3"
    },
    "borderActive": {
      "dark": "nord3",
      "light": "nord2"
    },
    "borderSubtle": {
      "dark": "nord2",
      "light": "nord3"
    },
    "diffAdded": {
      "dark": "nord14",
      "light": "nord14"
    },
    "diffRemoved": {
      "dark": "nord11",
      "light": "nord11"
    },
    "diffContext": {
      "dark": "#8B95A7",
      "light": "nord3"
    },
    "diffHunkHeader": {
      "dark": "#8B95A7",
      "light": "nord3"
    },
    "diffHighlightAdded": {
      "dark": "nord14",
      "light": "nord14"
    },
    "diffHighlightRemoved": {
      "dark": "nord11",
      "light": "nord11"
    },
    "diffAddedBg": {
      "dark": "#3B4252",
      "light": "#E5E9F0"
    },
    "diffRemovedBg": {
      "dark": "#3B4252",
      "light": "#E5E9F0"
    },
    "diffContextBg": {
      "dark": "nord1",
      "light": "nord5"
    },
    "diffLineNumber": {
      "dark": "#a9aeb6",
      "light": "textMuted"
    },
    "diffAddedLineNumberBg": {
      "dark": "#3B4252",
      "light": "#E5E9F0"
    },
    "diffRemovedLineNumberBg": {
      "dark": "#3B4252",
      "light": "#E5E9F0"
    },
    "markdownText": {
      "dark": "nord4",
      "light": "nord0"
    },
    "markdownHeading": {
      "dark": "nord8",
      "light": "nord10"
    },
    "markdownLink": {
      "dark": "nord9",
      "light": "nord9"
    },
    "markdownLinkText": {
      "dark": "nord7",
      "light": "nord7"
    },
    "markdownCode": {
      "dark": "nord14",
      "light": "nord14"
    },
    "markdownBlockQuote": {
      "dark": "#A6AEBB",
      "light": "nord3"
    },
    "markdownEmph": {
      "dark": "nord12",
      "light": "nord12"
    },
    "markdownStrong": {
      "dark": "nord13",
      "light": "nord13"
    },
    "markdownHorizontalRule": {
      "dark": "#8B95A7",
      "light": "nord3"
    },
    "markdownListItem": {
      "dark": "nord8",
      "light": "nord10"
    },
    "markdownListEnumeration": {
      "dark": "nord7",
      "light": "nord7"
    },
    "markdownImage": {
      "dark": "nord9",
      "light": "nord9"
    },
    "markdownImageText": {
      "dark": "nord7",
      "light": "nord7"
    },
    "markdownCodeBlock": {
      "dark": "nord4",
      "light": "nord0"
    },
    "syntaxComment": {
      "dark": "#A6AEBB",
      "light": "nord3"
    },
    "syntaxKeyword": {
      "dark": "nord9",
      "light": "nord9"
    },
    "syntaxFunction": {
      "dark": "nord8",
      "light": "nord8"
    },
    "syntaxVariable": {
      "dark": "nord7",
      "light": "nord7"
    },
    "syntaxString": {
      "dark": "nord14",
      "light": "nord14"
    },
    "syntaxNumber": {
      "dark": "nord15",
      "light": "nord15"
    },
    "syntaxType": {
      "dark": "nord7",
      "light": "nord7"
    },
    "syntaxOperator": {
      "dark": "nord9",
      "light": "nord9"
    },
    "syntaxPunctuation": {
      "dark": "nord4",
      "light": "nord0"
    }
      }
    };
    const orng = {
      "$schema": "https://opencode.ai/theme.json",
      "defs": {
    "darkStep1": "#0a0a0a",
    "darkStep2": "#141414",
    "darkStep3": "#1e1e1e",
    "darkStep4": "#282828",
    "darkStep5": "#323232",
    "darkStep6": "#3c3c3c",
    "darkStep7": "#484848",
    "darkStep8": "#606060",
    "darkStep9": "#F07B54",
    "darkStep10": "#EE7948",
    "darkStep11": "#9F9F9F",
    "darkStep12": "#eeeeee",
    "darkSecondary": "#EE7948",
    "darkAccent": "#FFF7F1",
    "darkRed": "#e06c75",
    "darkOrange": "#EC5B2B",
    "darkBlue": "#6ba1e6",
    "darkCyan": "#56b6c2",
    "darkYellow": "#e5c07b",
    "lightStep1": "#ffffff",
    "lightStep2": "#FFF7F1",
    "lightStep3": "#f5f0eb",
    "lightStep4": "#ebebeb",
    "lightStep5": "#e1e1e1",
    "lightStep6": "#d4d4d4",
    "lightStep7": "#b8b8b8",
    "lightStep8": "#a0a0a0",
    "lightStep9": "#EC5B2B",
    "lightStep10": "#c94d24",
    "lightStep11": "#8a8a8a",
    "lightStep12": "#1a1a1a",
    "lightSecondary": "#EE7948",
    "lightAccent": "#c94d24",
    "lightRed": "#d1383d",
    "lightOrange": "#EC5B2B",
    "lightBlue": "#0062d1",
    "lightCyan": "#318795",
    "lightYellow": "#b0851f"
      },
      "theme": {
    "primary": {
      "dark": "darkStep9",
      "light": "lightStep9"
    },
    "secondary": {
      "dark": "darkSecondary",
      "light": "lightSecondary"
    },
    "accent": {
      "dark": "darkAccent",
      "light": "lightAccent"
    },
    "error": {
      "dark": "darkRed",
      "light": "lightRed"
    },
    "warning": {
      "dark": "darkOrange",
      "light": "lightOrange"
    },
    "success": {
      "dark": "darkBlue",
      "light": "lightBlue"
    },
    "info": {
      "dark": "darkCyan",
      "light": "lightCyan"
    },
    "text": {
      "dark": "darkStep12",
      "light": "lightStep12"
    },
    "textMuted": {
      "dark": "darkStep11",
      "light": "lightStep11"
    },
    "selectedListItemText": {
      "dark": "#0a0a0a",
      "light": "#ffffff"
    },
    "background": {
      "dark": "darkStep1",
      "light": "lightStep1"
    },
    "backgroundPanel": {
      "dark": "darkStep2",
      "light": "lightStep2"
    },
    "backgroundElement": {
      "dark": "darkStep3",
      "light": "lightStep3"
    },
    "border": {
      "dark": "#EC5B2B",
      "light": "#EC5B2B"
    },
    "borderActive": {
      "dark": "#EE7948",
      "light": "#c94d24"
    },
    "borderSubtle": {
      "dark": "darkStep6",
      "light": "lightStep6"
    },
    "diffAdded": {
      "dark": "#6ba1e6",
      "light": "#0062d1"
    },
    "diffRemoved": {
      "dark": "#c53b53",
      "light": "#c53b53"
    },
    "diffContext": {
      "dark": "#828bb8",
      "light": "#7086b5"
    },
    "diffHunkHeader": {
      "dark": "#828bb8",
      "light": "#7086b5"
    },
    "diffHighlightAdded": {
      "dark": "#6ba1e6",
      "light": "#0062d1"
    },
    "diffHighlightRemoved": {
      "dark": "#e26a75",
      "light": "#f52a65"
    },
    "diffAddedBg": {
      "dark": "#1a2a3d",
      "light": "#e0edfa"
    },
    "diffRemovedBg": {
      "dark": "#37222c",
      "light": "#f7d8db"
    },
    "diffContextBg": {
      "dark": "darkStep2",
      "light": "lightStep2"
    },
    "diffLineNumber": {
      "dark": "diffContext",
      "light": "#595755"
    },
    "diffAddedLineNumberBg": {
      "dark": "#162535",
      "light": "#d0e5f5"
    },
    "diffRemovedLineNumberBg": {
      "dark": "#2d1f26",
      "light": "#e7c8cb"
    },
    "markdownText": {
      "dark": "darkStep12",
      "light": "lightStep12"
    },
    "markdownHeading": {
      "dark": "#EC5B2B",
      "light": "#EC5B2B"
    },
    "markdownLink": {
      "dark": "darkStep9",
      "light": "lightStep9"
    },
    "markdownLinkText": {
      "dark": "darkCyan",
      "light": "lightCyan"
    },
    "markdownCode": {
      "dark": "darkBlue",
      "light": "lightBlue"
    },
    "markdownBlockQuote": {
      "dark": "#FFF7F1",
      "light": "lightYellow"
    },
    "markdownEmph": {
      "dark": "darkYellow",
      "light": "lightYellow"
    },
    "markdownStrong": {
      "dark": "#EE7948",
      "light": "#EC5B2B"
    },
    "markdownHorizontalRule": {
      "dark": "#EC5B2B",
      "light": "#EC5B2B"
    },
    "markdownListItem": {
      "dark": "darkStep9",
      "light": "lightStep9"
    },
    "markdownListEnumeration": {
      "dark": "darkCyan",
      "light": "lightCyan"
    },
    "markdownImage": {
      "dark": "darkStep9",
      "light": "lightStep9"
    },
    "markdownImageText": {
      "dark": "darkCyan",
      "light": "lightCyan"
    },
    "markdownCodeBlock": {
      "dark": "darkStep12",
      "light": "lightStep12"
    },
    "syntaxComment": {
      "dark": "darkStep11",
      "light": "lightStep11"
    },
    "syntaxKeyword": {
      "dark": "#EC5B2B",
      "light": "#EC5B2B"
    },
    "syntaxFunction": {
      "dark": "#EE7948",
      "light": "#c94d24"
    },
    "syntaxVariable": {
      "dark": "darkRed",
      "light": "lightRed"
    },
    "syntaxString": {
      "dark": "darkBlue",
      "light": "lightBlue"
    },
    "syntaxNumber": {
      "dark": "#FFF7F1",
      "light": "#EC5B2B"
    },
    "syntaxType": {
      "dark": "darkYellow",
      "light": "lightYellow"
    },
    "syntaxOperator": {
      "dark": "darkCyan",
      "light": "lightCyan"
    },
    "syntaxPunctuation": {
      "dark": "darkStep12",
      "light": "lightStep12"
    }
      }
    };
    const rosepine = {
      "$schema": "https://opencode.ai/theme.json",
      "defs": {
    "base": "#191724",
    "surface": "#1f1d2e",
    "overlay": "#26233a",
    "muted": "#A6A4B5",
    "subtle": "#908caa",
    "text": "#e0def4",
    "love": "#eb6f92",
    "gold": "#f6c177",
    "rose": "#ebbcba",
    "pine": "#568DA3",
    "foam": "#9ccfd8",
    "iris": "#c4a7e7",
    "highlightLow": "#21202e",
    "highlightMed": "#403d52",
    "highlightHigh": "#524f67",
    "moonBase": "#232136",
    "moonSurface": "#2a273f",
    "moonOverlay": "#393552",
    "moonMuted": "#6e6a86",
    "moonSubtle": "#908caa",
    "moonText": "#e0def4",
    "dawnBase": "#faf4ed",
    "dawnSurface": "#fffaf3",
    "dawnOverlay": "#f2e9e1",
    "dawnMuted": "#9893a5",
    "dawnSubtle": "#797593",
    "dawnText": "#575279"
      },
      "theme": {
    "primary": {
      "dark": "foam",
      "light": "pine"
    },
    "secondary": {
      "dark": "iris",
      "light": "#907aa9"
    },
    "accent": {
      "dark": "rose",
      "light": "#d7827e"
    },
    "error": {
      "dark": "love",
      "light": "#b4637a"
    },
    "warning": {
      "dark": "gold",
      "light": "#ea9d34"
    },
    "success": {
      "dark": "pine",
      "light": "#286983"
    },
    "info": {
      "dark": "foam",
      "light": "#56949f"
    },
    "text": {
      "dark": "#e0def4",
      "light": "#575279"
    },
    "textMuted": {
      "dark": "muted",
      "light": "dawnMuted"
    },
    "background": {
      "dark": "base",
      "light": "dawnBase"
    },
    "backgroundPanel": {
      "dark": "surface",
      "light": "dawnSurface"
    },
    "backgroundElement": {
      "dark": "overlay",
      "light": "dawnOverlay"
    },
    "border": {
      "dark": "highlightMed",
      "light": "#dfdad9"
    },
    "borderActive": {
      "dark": "foam",
      "light": "pine"
    },
    "borderSubtle": {
      "dark": "highlightLow",
      "light": "#f4ede8"
    },
    "diffAdded": {
      "dark": "pine",
      "light": "#286983"
    },
    "diffRemoved": {
      "dark": "love",
      "light": "#b4637a"
    },
    "diffContext": {
      "dark": "muted",
      "light": "dawnMuted"
    },
    "diffHunkHeader": {
      "dark": "iris",
      "light": "#907aa9"
    },
    "diffHighlightAdded": {
      "dark": "pine",
      "light": "#286983"
    },
    "diffHighlightRemoved": {
      "dark": "love",
      "light": "#b4637a"
    },
    "diffAddedBg": {
      "dark": "#1f2d3a",
      "light": "#e5f2f3"
    },
    "diffRemovedBg": {
      "dark": "#3a1f2d",
      "light": "#fce5e8"
    },
    "diffContextBg": {
      "dark": "surface",
      "light": "dawnSurface"
    },
    "diffLineNumber": {
      "dark": "#9491a6",
      "light": "#6c6875"
    },
    "diffAddedLineNumberBg": {
      "dark": "#1f2d3a",
      "light": "#e5f2f3"
    },
    "diffRemovedLineNumberBg": {
      "dark": "#3a1f2d",
      "light": "#fce5e8"
    },
    "markdownText": {
      "dark": "#e0def4",
      "light": "#575279"
    },
    "markdownHeading": {
      "dark": "iris",
      "light": "#907aa9"
    },
    "markdownLink": {
      "dark": "foam",
      "light": "pine"
    },
    "markdownLinkText": {
      "dark": "rose",
      "light": "#d7827e"
    },
    "markdownCode": {
      "dark": "pine",
      "light": "#286983"
    },
    "markdownBlockQuote": {
      "dark": "muted",
      "light": "dawnMuted"
    },
    "markdownEmph": {
      "dark": "gold",
      "light": "#ea9d34"
    },
    "markdownStrong": {
      "dark": "love",
      "light": "#b4637a"
    },
    "markdownHorizontalRule": {
      "dark": "highlightMed",
      "light": "#dfdad9"
    },
    "markdownListItem": {
      "dark": "foam",
      "light": "pine"
    },
    "markdownListEnumeration": {
      "dark": "rose",
      "light": "#d7827e"
    },
    "markdownImage": {
      "dark": "foam",
      "light": "pine"
    },
    "markdownImageText": {
      "dark": "rose",
      "light": "#d7827e"
    },
    "markdownCodeBlock": {
      "dark": "#e0def4",
      "light": "#575279"
    },
    "syntaxComment": {
      "dark": "muted",
      "light": "dawnMuted"
    },
    "syntaxKeyword": {
      "dark": "pine",
      "light": "#286983"
    },
    "syntaxFunction": {
      "dark": "rose",
      "light": "#d7827e"
    },
    "syntaxVariable": {
      "dark": "#e0def4",
      "light": "#575279"
    },
    "syntaxString": {
      "dark": "gold",
      "light": "#ea9d34"
    },
    "syntaxNumber": {
      "dark": "iris",
      "light": "#907aa9"
    },
    "syntaxType": {
      "dark": "foam",
      "light": "#56949f"
    },
    "syntaxOperator": {
      "dark": "subtle",
      "light": "dawnSubtle"
    },
    "syntaxPunctuation": {
      "dark": "subtle",
      "light": "dawnSubtle"
    }
      }
    };
    const tokyonight = {
      "$schema": "https://opencode.ai/theme.json",
      "defs": {
    "darkStep1": "#1a1b26",
    "darkStep2": "#1e2030",
    "darkStep3": "#222436",
    "darkStep4": "#292e42",
    "darkStep5": "#3b4261",
    "darkStep6": "#545c7e",
    "darkStep7": "#737aa2",
    "darkStep8": "#9099b2",
    "darkStep9": "#82aaff",
    "darkStep10": "#89b4fa",
    "darkStep11": "#9CA3C6",
    "darkStep12": "#c8d3f5",
    "darkRed": "#ff757f",
    "darkOrange": "#ff966c",
    "darkYellow": "#ffc777",
    "darkGreen": "#c3e88d",
    "darkCyan": "#86e1fc",
    "darkPurple": "#c099ff",
    "lightStep1": "#e1e2e7",
    "lightStep2": "#d5d6db",
    "lightStep3": "#c8c9ce",
    "lightStep4": "#b9bac1",
    "lightStep5": "#a8aecb",
    "lightStep6": "#9699a8",
    "lightStep7": "#737a8c",
    "lightStep8": "#5a607d",
    "lightStep9": "#2e7de9",
    "lightStep10": "#1a6ce7",
    "lightStep11": "#8990a3",
    "lightStep12": "#3760bf",
    "lightRed": "#f52a65",
    "lightOrange": "#b15c00",
    "lightYellow": "#8c6c3e",
    "lightGreen": "#587539",
    "lightCyan": "#007197",
    "lightPurple": "#9854f1"
      },
      "theme": {
    "primary": {
      "dark": "darkStep9",
      "light": "lightStep9"
    },
    "secondary": {
      "dark": "darkPurple",
      "light": "lightPurple"
    },
    "accent": {
      "dark": "darkOrange",
      "light": "lightOrange"
    },
    "error": {
      "dark": "darkRed",
      "light": "lightRed"
    },
    "warning": {
      "dark": "darkOrange",
      "light": "lightOrange"
    },
    "success": {
      "dark": "darkGreen",
      "light": "lightGreen"
    },
    "info": {
      "dark": "darkStep9",
      "light": "lightStep9"
    },
    "text": {
      "dark": "darkStep12",
      "light": "lightStep12"
    },
    "textMuted": {
      "dark": "darkStep11",
      "light": "lightStep11"
    },
    "background": {
      "dark": "darkStep1",
      "light": "lightStep1"
    },
    "backgroundPanel": {
      "dark": "darkStep2",
      "light": "lightStep2"
    },
    "backgroundElement": {
      "dark": "darkStep3",
      "light": "lightStep3"
    },
    "border": {
      "dark": "darkStep7",
      "light": "lightStep7"
    },
    "borderActive": {
      "dark": "darkStep8",
      "light": "lightStep8"
    },
    "borderSubtle": {
      "dark": "darkStep6",
      "light": "lightStep6"
    },
    "diffAdded": {
      "dark": "#4fd6be",
      "light": "#1e725c"
    },
    "diffRemoved": {
      "dark": "#c53b53",
      "light": "#c53b53"
    },
    "diffContext": {
      "dark": "#828bb8",
      "light": "#7086b5"
    },
    "diffHunkHeader": {
      "dark": "#828bb8",
      "light": "#7086b5"
    },
    "diffHighlightAdded": {
      "dark": "#b8db87",
      "light": "#4db380"
    },
    "diffHighlightRemoved": {
      "dark": "#e26a75",
      "light": "#f52a65"
    },
    "diffAddedBg": {
      "dark": "#20303b",
      "light": "#d5e5d5"
    },
    "diffRemovedBg": {
      "dark": "#37222c",
      "light": "#f7d8db"
    },
    "diffContextBg": {
      "dark": "darkStep2",
      "light": "lightStep2"
    },
    "diffLineNumber": {
      "dark": "#8f909a",
      "light": "#59595b"
    },
    "diffAddedLineNumberBg": {
      "dark": "#1b2b34",
      "light": "#c5d5c5"
    },
    "diffRemovedLineNumberBg": {
      "dark": "#2d1f26",
      "light": "#e7c8cb"
    },
    "markdownText": {
      "dark": "darkStep12",
      "light": "lightStep12"
    },
    "markdownHeading": {
      "dark": "darkPurple",
      "light": "lightPurple"
    },
    "markdownLink": {
      "dark": "darkStep9",
      "light": "lightStep9"
    },
    "markdownLinkText": {
      "dark": "darkCyan",
      "light": "lightCyan"
    },
    "markdownCode": {
      "dark": "darkGreen",
      "light": "lightGreen"
    },
    "markdownBlockQuote": {
      "dark": "darkYellow",
      "light": "lightYellow"
    },
    "markdownEmph": {
      "dark": "darkYellow",
      "light": "lightYellow"
    },
    "markdownStrong": {
      "dark": "darkOrange",
      "light": "lightOrange"
    },
    "markdownHorizontalRule": {
      "dark": "darkStep11",
      "light": "lightStep11"
    },
    "markdownListItem": {
      "dark": "darkStep9",
      "light": "lightStep9"
    },
    "markdownListEnumeration": {
      "dark": "darkCyan",
      "light": "lightCyan"
    },
    "markdownImage": {
      "dark": "darkStep9",
      "light": "lightStep9"
    },
    "markdownImageText": {
      "dark": "darkCyan",
      "light": "lightCyan"
    },
    "markdownCodeBlock": {
      "dark": "darkStep12",
      "light": "lightStep12"
    },
    "syntaxComment": {
      "dark": "darkStep11",
      "light": "lightStep11"
    },
    "syntaxKeyword": {
      "dark": "darkPurple",
      "light": "lightPurple"
    },
    "syntaxFunction": {
      "dark": "darkStep9",
      "light": "lightStep9"
    },
    "syntaxVariable": {
      "dark": "darkRed",
      "light": "lightRed"
    },
    "syntaxString": {
      "dark": "darkGreen",
      "light": "lightGreen"
    },
    "syntaxNumber": {
      "dark": "darkOrange",
      "light": "lightOrange"
    },
    "syntaxType": {
      "dark": "darkYellow",
      "light": "lightYellow"
    },
    "syntaxOperator": {
      "dark": "darkCyan",
      "light": "lightCyan"
    },
    "syntaxPunctuation": {
      "dark": "darkStep12",
      "light": "lightStep12"
    }
      }
    };

    const THEMES = {
      "lucent-orng": lucent_orng,
      "jade": jade_celadon,
      "dai": dai_mist,
      "ink": ink_night,
      "tokyonight": tokyonight,
      "dracula": dracula,
      "kanagawa": kanagawa,
      "github": github,
      "nord": nord,
      "gruvbox": gruvbox,
      "orng": orng,
      "amoled": amoled,
      "matrix": matrix,
      "everforest": everforest,
      "rosepine": rosepine,
    };;

    // —— 10 套 IP 预置 ——
    const ip_cyberpunk_2077 = {"appearance": "dark", "basePreset": "cyberpunk-2077", "colors": {"background": "#151112", "backgroundElement": "#2C2829", "backgroundPanel": "#231B19", "border": "#625B51", "borderActive": "#FFF847", "bubbleBg": "#2A231D", "codeBlockBg": "#0E0A0B", "codeHeaderBg": "#100B08", "diffAdded": "#91A657", "diffAddedBg": "#14170C", "diffAddedLineNumberBg": "#1D2111", "diffRemoved": "#FF1932", "diffRemovedBg": "#240407", "diffRemovedLineNumberBg": "#36050B", "error": "#FF1932", "info": "#4A96B8", "inputBg": "#261F1B", "markdownBlockQuote": "#89929E", "markdownCode": "#B7D072", "markdownEmph": "#E1BF9A", "markdownHeading": "#E8DF04", "markdownLink": "#84CFEF", "markdownStrong": "#E6D7BA", "primary": "#FBF405", "secondary": "#D51666", "sidebarBg": "#1C1616", "success": "#CDED66", "syntaxComment": "#847C6A", "syntaxFunction": "#B8ECFA", "syntaxKeyword": "#C3B50C", "syntaxNumber": "#AD7B3E", "syntaxOperator": "#7876A5", "syntaxString": "#A2B772", "syntaxType": "#7A9E92", "text": "#C2BFB0", "textMuted": "#A7B4BC", "warning": "#E7A257"}, "id": "cyberpunk-2077", "name": "赛博朋克2077", "schema": "dsh-opencode-palette.custom-theme.v1", "updatedAt": "2026-10-21T09:15:25+08:00"};
    const ip_doraemon = {"appearance": "light", "basePreset": "doraemon", "colors": {"background": "#EFF9FF", "backgroundElement": "#AEE2FE", "backgroundPanel": "#D0EFFF", "border": "#B7DDF4", "borderActive": "#025DA1", "bubbleBg": "#E4F6FF", "codeBlockBg": "#C5EBFF", "codeHeaderBg": "#B9E7FE", "diffAdded": "#36473D", "diffAddedBg": "#E8EFEA", "diffAddedLineNumberBg": "#D7E2DA", "diffRemoved": "#7D141A", "diffRemovedBg": "#FDE4E5", "diffRemovedLineNumberBg": "#FBD1D3", "error": "#6F1319", "info": "#2D61A1", "inputBg": "#FBFDFF", "markdownBlockQuote": "#666666", "markdownCode": "#7B4F42", "markdownEmph": "#843F59", "markdownHeading": "#056D96", "markdownLink": "#063F6B", "markdownStrong": "#0C0C10", "primary": "#135F7B", "secondary": "#9E7F09", "sidebarBg": "#DBF2FF", "success": "#496352", "syntaxComment": "#626262", "syntaxFunction": "#204069", "syntaxKeyword": "#821823", "syntaxNumber": "#5A3B34", "syntaxOperator": "#4B5B62", "syntaxString": "#3E5345", "syntaxType": "#175B7B", "text": "#1A1617", "textMuted": "#202E42", "warning": "#733D18"}, "id": "doraemon", "name": "哆啦A梦", "schema": "dsh-opencode-palette.custom-theme.v1", "updatedAt": "2026-10-20T11:51:21+08:00"};
    const ip_evangelion = {"appearance": "dark", "basePreset": "evangelion", "colors": {"background": "#151419", "backgroundElement": "#1E2B50", "backgroundPanel": "#111B3E", "border": "#382A5F", "borderActive": "#7A91BA", "bubbleBg": "#212558", "codeBlockBg": "#1F1D32", "codeHeaderBg": "#2B334F", "diffAdded": "#AFC755", "diffAddedBg": "#2A2D2A", "diffAddedLineNumberBg": "#212227", "diffRemoved": "#D78A90", "diffRemovedBg": "#2F1D25", "diffRemovedLineNumberBg": "#241A24", "error": "#E3796A", "info": "#7DA0D8", "inputBg": "#141520", "markdownBlockQuote": "#BAC6DC", "markdownCode": "#CAA0B3", "markdownEmph": "#97AD50", "markdownHeading": "#FAAB00", "markdownLink": "#A1CCF6", "markdownStrong": "#FEFEFE", "primary": "#BB96F5", "secondary": "#BEAFCF", "sidebarBg": "#282242", "success": "#DBFD68", "syntaxComment": "#8B8996", "syntaxFunction": "#C2DEF4", "syntaxKeyword": "#B4B3D0", "syntaxNumber": "#F9B219", "syntaxOperator": "#7D90AC", "syntaxString": "#89B872", "syntaxType": "#DEBAC7", "text": "#D5D8DE", "textMuted": "#CEBEBD", "warning": "#B2750A"}, "id": "evangelion", "name": "新世纪福音战士", "schema": "dsh-opencode-palette.custom-theme.v1", "updatedAt": "2026-10-20T11:00:00+08:00"};
    const ip_genshin = {"appearance":"light","basePreset":"genshin","colors":{"background":"#F4E9D4","backgroundElement":"#EEDCBC","backgroundPanel":"#E9DEC3","border":"#DCCEB2","borderActive":"#8F6F55","bubbleBg":"#F5E2D7","codeBlockBg":"#F3ECE0","codeHeaderBg":"#E5CFAC","diffAdded":"#45554D","diffAddedBg":"#E9DDC1","diffAddedLineNumberBg":"#D0CEB4","diffRemoved":"#9F3721","diffRemovedBg":"#EFD9BC","diffRemovedLineNumberBg":"#EAC9AC","error":"#92331F","info":"#4E658C","inputBg":"#F5F3EF","markdownBlockQuote":"#664F45","markdownCode":"#65463B","markdownEmph":"#526157","markdownHeading":"#2E375A","markdownLink":"#435982","markdownStrong":"#442920","primary":"#2A3B6B","secondary":"#9A7855","sidebarBg":"#D7C19E","success":"#49655A","syntaxComment":"#73594B","syntaxFunction":"#51554D","syntaxKeyword":"#2E345E","syntaxNumber":"#6B513C","syntaxOperator":"#595745","syntaxString":"#514D6E","syntaxType":"#394E7A","text":"#402C27","textMuted":"#553E38","warning":"#7F6247"},"id":"genshin","name":"原神","schema":"dsh-opencode-palette.custom-theme.v1","updatedAt":"2026-10-20T10:42:22+08:00"};
    const ip_harry_potter = {"appearance": "dark", "basePreset": "harry-potter", "colors": {"background": "#0B223B", "backgroundElement": "#16374F", "backgroundPanel": "#102A45", "border": "#415366", "borderActive": "#FCDB8C", "bubbleBg": "#133250", "codeBlockBg": "#050F1A", "codeHeaderBg": "#1B3F5E", "diffAdded": "#A9CCC0", "diffAddedBg": "#233E50", "diffAddedLineNumberBg": "#395762", "diffRemoved": "#D9A1A3", "diffRemovedBg": "#2C3045", "diffRemovedLineNumberBg": "#4A3C4E", "error": "#E05A55", "info": "#3DD3FF", "inputBg": "#0D2740", "markdownBlockQuote": "#939CA5", "markdownCode": "#E0BE5C", "markdownEmph": "#C5B3C4", "markdownHeading": "#FFDAB5", "markdownLink": "#8BDBFE", "markdownStrong": "#FEFEFE", "primary": "#CAA654", "secondary": "#C56F72", "sidebarBg": "#071523", "success": "#91BEAE", "syntaxComment": "#80807E", "syntaxFunction": "#2E9FD0", "syntaxKeyword": "#AC93AA", "syntaxNumber": "#BB8964", "syntaxOperator": "#73818E", "syntaxString": "#599CB6", "syntaxType": "#79C7D2", "text": "#EEEEEC", "textMuted": "#BABAB8", "warning": "#D4A681"}, "id": "harry-potter", "name": "哈利波特", "schema": "dsh-opencode-palette.custom-theme.v1", "updatedAt": "2026-10-20T10:20:00+08:00"};
    const ip_hello_kitty = {"appearance": "light", "basePreset": "hello-kitty", "colors": {"background": "#FFFFFF", "backgroundElement": "#FAD8E3", "backgroundPanel": "#FBE6EF", "border": "#F4B4D0", "borderActive": "#C8152D", "bubbleBg": "#EE86A7", "codeBlockBg": "#FFFFFF", "codeHeaderBg": "#F4B4D0", "diffAdded": "#1E452E", "diffAddedBg": "#DEF4EA", "diffAddedLineNumberBg": "#CBEDDE", "diffRemoved": "#9F1627", "diffRemovedBg": "#F8CEDD", "diffRemovedLineNumberBg": "#F4B4D0", "error": "#B00C3F", "info": "#4F86C5", "inputBg": "#FBE6EF", "markdownBlockQuote": "#565656", "markdownCode": "#7F5D3B", "markdownEmph": "#596E72", "markdownHeading": "#9D274C", "markdownLink": "#2663AE", "markdownStrong": "#000000", "primary": "#C8152D", "secondary": "#0E52A5", "sidebarBg": "#EEA9BC", "success": "#1B6A42", "syntaxComment": "#737378", "syntaxFunction": "#446A99", "syntaxKeyword": "#D12E63", "syntaxNumber": "#705235", "syntaxOperator": "#966E45", "syntaxString": "#1A7548", "syntaxType": "#14417A", "text": "#231815", "textMuted": "#40404A", "warning": "#91720D"}, "id": "hello-kitty", "name": "HelloKitty", "schema": "dsh-opencode-palette.custom-theme.v1", "updatedAt": "2026-10-21T09:15:25+08:00"};
    const ip_mario = {"appearance": "light", "basePreset": "mario", "colors": {"background": "#F5F9FF", "backgroundElement": "#EAF2FF", "backgroundPanel": "#EFF5FF", "border": "#C7DBFF", "borderActive": "#4E7BCE", "bubbleBg": "#E5EFFF", "codeBlockBg": "#F8FAFF", "codeHeaderBg": "#EDF3FF", "diffAdded": "#134407", "diffAddedBg": "#E6F6E6", "diffAddedLineNumberBg": "#BDE9BD", "diffRemoved": "#AB4108", "diffRemovedBg": "#FBEFE9", "diffRemovedLineNumberBg": "#F5DACB", "error": "#94210D", "info": "#486EB6", "inputBg": "#FAFCFF", "markdownBlockQuote": "#7E5A52", "markdownCode": "#584036", "markdownEmph": "#903809", "markdownHeading": "#173D7D", "markdownLink": "#B6260E", "markdownStrong": "#000000", "primary": "#C7280E", "secondary": "#0C4BAA", "sidebarBg": "#F2F7FF", "success": "#0D6305", "syntaxComment": "#7A726E", "syntaxFunction": "#335687", "syntaxKeyword": "#A8240D", "syntaxNumber": "#8E5522", "syntaxOperator": "#736B67", "syntaxString": "#7E370B", "syntaxType": "#50720D", "text": "#1D100A", "textMuted": "#4F4540", "warning": "#6F5803"}, "id": "mario", "name": "超级马里奥", "schema": "dsh-opencode-palette.custom-theme.v1", "updatedAt": "2026-10-20T10:30:00+08:00"};
    const ip_marvel = {"appearance":"dark","basePreset":"marvel","colors":{"background":"#0C0C10","backgroundElement":"#2D2D32","backgroundPanel":"#252529","border":"#40404A","borderActive":"#F11E22","bubbleBg":"#1C1C22","codeBlockBg":"#000000","codeHeaderBg":"#333337","diffAdded":"#40947D","diffAddedBg":"#171D14","diffAddedLineNumberBg":"#0D0D0F","diffRemoved":"#F56568","diffRemovedBg":"#4E1C26","diffRemovedLineNumberBg":"#331310","error":"#F77B7E","info":"#81B0DE","inputBg":"#18181C","markdownBlockQuote":"#B4B29F","markdownCode":"#C8AB7C","markdownEmph":"#F9A7A9","markdownHeading":"#F7E4AB","markdownLink":"#D4C794","markdownStrong":"#FFFFFF","primary":"#D32B28","secondary":"#EAC38D","sidebarBg":"#121216","success":"#62B59C","syntaxComment":"#7A7A7F","syntaxFunction":"#E4A05A","syntaxKeyword":"#F44A4D","syntaxNumber":"#A0A2AC","syntaxOperator":"#9D7A72","syntaxString":"#F0E5D8","syntaxType":"#FFCB05","text":"#EEEEF4","textMuted":"#BDBDC3","warning":"#DB7930"},"id":"marvel","name":"漫威","schema":"dsh-opencode-palette.custom-theme.v1","updatedAt":"2026-10-20T11:58:35+08:00"};
    const ip_transformers = {"appearance": "dark", "basePreset": "transformers", "colors": {"background": "#08122B", "backgroundElement": "#0D2354", "backgroundPanel": "#04133A", "border": "#4D5A60", "borderActive": "#F4C803", "bubbleBg": "#241340", "codeBlockBg": "#020B1C", "codeHeaderBg": "#0A2250", "diffAdded": "#8F8C7D", "diffAddedBg": "#182135", "diffAddedLineNumberBg": "#232A3B", "diffRemoved": "#BC9D80", "diffRemovedBg": "#1E2335", "diffRemovedLineNumberBg": "#30313E", "error": "#FF5B02", "info": "#0A6999", "inputBg": "#022447", "markdownBlockQuote": "#907E68", "markdownCode": "#AD7FB0", "markdownEmph": "#FB9A7A", "markdownHeading": "#FBF377", "markdownLink": "#0B8FBF", "markdownStrong": "#FFFFFF", "primary": "#D70A2B", "secondary": "#3366A8", "sidebarBg": "#021128", "success": "#A7ABAA", "syntaxComment": "#767C72", "syntaxFunction": "#E1AA00", "syntaxKeyword": "#FF0044", "syntaxNumber": "#D9B9A0", "syntaxOperator": "#727A85", "syntaxString": "#8E979C", "syntaxType": "#F68C8E", "text": "#CFE2E8", "textMuted": "#BDC1C2", "warning": "#B07400"}, "id": "transformers", "name": "变形金刚", "schema": "dsh-opencode-palette.custom-theme.v1", "updatedAt": "2026-10-20T12:37:23+08:00"};
    const ip_zelda = {"appearance":"light","basePreset":"zelda","colors":{"background":"#FAF8EF","backgroundElement":"#DCF7AA","backgroundPanel":"#EEEEE0","border":"#B7C9AF","borderActive":"#267593","bubbleBg":"#FDFCF3","codeBlockBg":"#F7F4EB","codeHeaderBg":"#D4ECAB","diffAdded":"#3B610C","diffAddedBg":"#DFE9CF","diffAddedLineNumberBg":"#D3E2C0","diffRemoved":"#7B4129","diffRemovedBg":"#F0E1D9","diffRemovedLineNumberBg":"#EBDACB","error":"#9E5D4B","info":"#617488","inputBg":"#FEFEF5","markdownBlockQuote":"#47614E","markdownCode":"#26645D","markdownEmph":"#5E5C16","markdownHeading":"#28444A","markdownLink":"#225B73","markdownStrong":"#142D14","primary":"#204A5D","secondary":"#827717","sidebarBg":"#F5F2E9","success":"#466E12","syntaxComment":"#5D6E60","syntaxFunction":"#484915","syntaxKeyword":"#163817","syntaxNumber":"#56271A","syntaxOperator":"#556966","syntaxString":"#235D56","syntaxType":"#455A68","text":"#1E371D","textMuted":"#2E4832","warning":"#77370C"},"id":"zelda","name":"塞尔达传说","schema":"dsh-opencode-palette.custom-theme.v1","updatedAt":"2026-10-20T10:30:00+08:00"};

    const IP_PRESETS = {
      "cyberpunk-2077": ip_cyberpunk_2077,
      "harry-potter": ip_harry_potter,
      "evangelion": ip_evangelion,
      "marvel": ip_marvel,
      "transformers": ip_transformers,
      "hello-kitty": ip_hello_kitty,
      "mario": ip_mario,
      "doraemon": ip_doraemon,
      "genshin": ip_genshin,
      "zelda": ip_zelda,
    };;

    // —— 主题名：中文优先，缺则英文官方名，再缺则 id ——
    const THEME_ZH = {
    tokyonight: "东京之夜", dracula: "德古拉", gruvbox: "Gruvbox",
    matrix: "黑客帝国", rosepine: "玫瑰松林",
    everforest: "常青森林", nord: "北极", kanagawa: "神奈川",
    github: "GitHub",
    "lucent-orng": "透光橙",
    jade: "玉润青瓷",
    dai: "黛蓝",
    ink: "玄墨",
    orng: "纯橙", amoled: "AMOLED",
    system: "跟随系统",
  };
    const THEME_EN = {
    tokyonight: "Tokyo Night", dracula: "Dracula", gruvbox: "Gruvbox",
    matrix: "Matrix", rosepine: "Rosé Pine",
    everforest: "Everforest", nord: "Nord", kanagawa: "Kanagawa",
    github: "GitHub",
    "lucent-orng": "Lucent Orange",
    jade: "Jade Celadon",
    dai: "Dai Blue",
    ink: "Ink Night",
    orng: "Orange", amoled: "AMOLED",
    system: "System",
  };
