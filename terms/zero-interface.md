---
id: mj-6b9jmktx
slug: zero-interface
name:
  zh: 零界面
  en: Zero Interface
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 界面几乎不可见，靠语音、手势和AI预测操作
  en: A design style with minimal visible UI, driven by voice, gesture and AI prediction that reveal controls only when needed.
checklist:
  - id: p1
    zh: 屏幕上几乎没有常驻可见控件
    en: Little to no persistent visible controls on screen
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 交互由语音、手势或情境感知驱动
    en: Interaction driven by voice, gesture or sensed context
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 系统预判需求并主动给出建议
    en: System anticipates needs and offers suggestions proactively
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 控件仅在相关时出现，随后隐去
    en: Controls appear only when relevant, then recede
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 反馈含蓄、融入环境，而非密集菜单界面
    en: Feedback is subtle and ambient, not a dense screen of menus
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 无界面设计
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 隐形界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 语音手势交互
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 看不见的界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: invisible interface
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: voice and gesture UI
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Create a voice-first, gesture-based, AI-driven interface with minimal visible UI, progressive disclosure, voice recognition UI, gesture detection, AI predictions, smart suggestions, context-aware actions. Hide controls until needed.
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 设计零界面（Zero Interface）：中性背景上仅保留极少可见界面，支持语音和手势输入，AI 预测与情境建议按需渐进显现。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: visual-style/kitchen-tablet
    prompt: 'Build the screen of a wall-mounted smart-home tablet in a kitchen as one self-contained HTML file with inline CSS and JavaScript. No external assets or libraries. Interface style: {{term}}. Reply with the HTML only.'
    output: html
    zh: 用一个自包含的 HTML 文件（可用 JavaScript）做装在厨房墙上的智能家居平板的界面，界面风格：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:styles/zero-interface
---

Keywords: Minimal visible UI, voice-first, gesture-based, AI-driven, invisible controls, predictive, context-aware, ambient

### Effects & animation

Voice recognition UI, gesture detection, AI predictions (smooth reveal), progressive disclosure, smart suggestions

### Colors

- Neutral backgrounds: Soft white #FAFAFA, light grey #F0F0F0, warm off-white #F5F1E8
- Subtle feedback: light green, light red, minimal UI elements, soft accents

### Best for

Voice assistants, AI platforms, future-forward UX, smart home, contextual computing, ambient experiences

### Do not use for

Complex workflows, data-entry heavy, traditional systems, legacy support, explicit control

### Era / origin

2020s AI-Era

### CSS

`voice-commands: Web Speech API, gesture-detection: touch events, AI-predictions: hidden by default (reveal on hover), progressive-disclosure: show on demand, minimal UI visible`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Voice commands responsive
- Gesture detection active
- AI predictions hidden/revealed
- Progressive disclosure working
- Minimal visible UI
- Smart suggestions contextual
