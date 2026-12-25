---
id: mj-27drg84d
slug: inclusive-design
name:
  zh: 包容性设计（Inclusive Design）
  en: Inclusive Design
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 以高对比度、键盘与读屏友好为核心的无障碍视觉风格
  en: A visual style built for broad accessibility, with enhanced contrast, visible focus, non-color indicators, screen reader support and haptic or voice alternatives.
checklist:
  - id: p1
    zh: 文字与控件对比度强且经过增强
    en: Text and controls have strong, enhanced contrast
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 含义不只靠颜色，另有图标、图案或文字辅助
    en: Meaning is never conveyed by color alone; icons, patterns or labels back it up
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 焦点状态清晰可见，且可完全用键盘操作
    en: Focus state is clearly visible and fully keyboard operable
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 通过语义结构和替代文本支持读屏软件
    en: Content works with screen readers via semantic structure and alt text
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 提供语音、触觉或减少动态等替代方式
    en: Offers alternative modes such as voice, haptics or reduced motion
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: accessible-and-ethical
    boundary:
      zh: 无障碍优先设计同样强调无障碍，但还包含伦理取向，目标对比度未必到 7:1
      en: Accessibility-first design also targets accessibility but adds an ethical stance and does not specify 7:1 contrast.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 无障碍设计风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 高对比度设计
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 色盲友好设计
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 通用设计
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: accessible high contrast design
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: color-blind friendly UI
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: universal design
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design for universal accessibility: high contrast (7:1+), large text (16px+), keyboard-only navigation, screen reader optimization, enhanced accessibility criteria with complete-page verification, symbol-based color indicators (not color-only), haptic feedback, voice interaction support, reduced motion options.'
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 应用包容性设计（Inclusive Design）：文字对比度不低于 7:1，完整键盘可操作，经读屏测试，焦点环 3-4px 清晰可见，不只靠颜色传达信息，并提供触觉或语音备选。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:styles/inclusive-design
---

Keywords: Accessible, color-blind friendly, high contrast, haptic feedback, voice interaction, screen reader, enhanced contrast targets, universal

### Effects & animation

Haptic feedback (vibration), voice guidance, focus indicators (4px+ ring), motion options, alt content, semantic

### Colors

Measured contrast pairs targeting 7:1 for normal text, avoid red-green only, symbol-based indicators, high contrast primary
Supporting patterns (stripes, dots, hatch), symbols, combinations, clear non-color indicators

### Best for

Public services, education, healthcare, finance, government, accessible consumer, inclusive

### Do not use for

None - accessibility universal

### Era / origin

Universal

### CSS

`aria-* attributes complete, role attributes semantic, focus-visible: 3-4px ring, color-contrast: 7:1+, @media (prefers-reduced-motion), alt text on all images, form labels properly associated`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- complete-page conformance tested against the chosen target
- 7:1+ contrast all text
- Keyboard accessible (Tab/Enter)
- Screen reader tested
- Focus visible 3-4px
- No color-only indicators
- Haptic fallback
