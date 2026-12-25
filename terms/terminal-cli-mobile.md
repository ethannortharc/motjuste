---
id: mj-9knefc2y
slug: terminal-cli-mobile
name:
  zh: 终端风格界面
  en: Terminal-style UI
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 仿命令行终端的黑底荧光绿等宽字界面风格
  en: A mobile interface style imitating a command-line terminal, with OLED black, matrix green, monospace type and ASCII details.
checklist:
  - id: p1
    zh: 整个界面使用等宽字体，背景近乎纯黑
    en: Entire UI uses monospace type on a near-black background
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 使用单一荧光式强调色，如矩阵绿或琥珀色
    en: Single phosphor-style accent such as matrix green or amber
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 直角无圆角，边框或分隔线由 ASCII 字符绘制
    en: Corners are sharp and borders or dividers are drawn with ASCII characters
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 出现命令行元素:提示符、闪烁光标、打字式文字
    en: 'Command-line cues appear: prompts, blinking cursor, typed-out text'
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 按压反馈为瞬间反色，而非柔和过渡
    en: Press feedback is an instant color inversion, not a soft transition
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: cyberpunk-ui
    boundary:
      zh: 赛博朋克 UI 是霓虹发光加故障效果，不限于单色绿的终端外观
      en: Cyberpunk UI is neon-lit with glitch effects, not limited to a monochrome green terminal look
    src: ai-draft-claude-sonnet-5-5
  - term: hud-sci-fi-fui
    boundary:
      zh: 科幻 HUD 界面用细线、发光和透明叠层，而不是命令行文本界面
      en: Sci-fi HUD interface uses thin lines, glow and transparent overlays rather than a text-based command-line look
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 黑客终端风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 黑底绿字界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 命令行风格App
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 矩阵绿终端风
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: hacker terminal app style
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: green on black command line UI
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Terminal CLI
    lang: en
    src: ui-ux-pro-max
  - text: 终端命令行风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Design a Terminal CLI (Mobile) mobile interface using terminal, cli, matrix green, monospace, hacker, ascii, command line, developer. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 采用终端命令行（Terminal CLI）移动端风格：OLED 黑底（#050505）、矩阵绿（#33FF00）等宽字、0px 圆角、ASCII 卡片边框、闪烁光标、打字机效果、淡扫描线、启动自检序列和底部状态栏。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  broader:
    - hud-sci-fi-fui
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
upstream_key: ui-ux-pro-max:styles/terminal-cli-mobile
---

Keywords: terminal, cli, matrix green, monospace, hacker, ascii, command line, developer, web3, crypto, sci-fi, OLED, retro-future, field operative

### Effects & animation

Blinking cursor (500ms opacity loop), typewriter text reveal hook, scanline overlay (repeating lines 0.05 opacity), ASCII art headers, instant color inversion on press (bg-green text-black), haptic on every keystroke, boot sequence splash on launch

### Colors

- Matrix Green #33FF00, OLED Black #050505
- Amber #FFB000, Muted Green #1A3D1A, Error Red #FF3333, Border Green #33FF00

### Best for

Developer tools, Web3/blockchain apps, geek-culture apps, ARG games, sci-fi/noir gaming companions, hacker/security tools, creative studio portfolios

### Do not use for

Consumer products, health apps, anything requiring approachability or warmth, children's apps, standard enterprise contexts

### Era / origin

Retro-Future 1980s–2020s

### CSS

`borderRadius: 0 (ALL elements), borderWidth: 1, borderColor: '#33FF00', backgroundColor: '#050505', color: '#33FF00', fontFamily: 'SpaceMono-Regular' or JetBrains Mono, fontSize: 12 or 14 or 16 only, lineHeight: 1.2x fontSize, Haptics.impactAsync(Light) on every press, useAnimatedValue blink 500ms, hitSlop: 12px all sides for bracketed buttons`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- 0px border-radius everywhere
- ASCII-style borders on cards
- Boot sequence on launch
- Blinking cursor component
- Typewriter hook for new content
- Scanline overlay (0.05 opacity)
- Haptic on every button press
- Footer status bar component
