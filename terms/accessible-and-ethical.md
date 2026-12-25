---
id: mj-2bndjr3f
slug: accessible-and-ethical
name:
  zh: 无障碍优先设计
  en: Accessibility-first design
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 高对比、可键盘和读屏操作的包容性界面风格
  en: 'An inclusive interface style built for accessibility: high contrast, large text, keyboard and screen reader support, visible focus and large touch targets.'
checklist:
  - id: p1
    zh: 文字与界面配色对比度强且经测量，颜色不是唯一信息载体
    en: Text and UI pairs have strong, measured contrast, and color is never the only signal
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 所有功能可用键盘操作，并有清晰可见的焦点指示
    en: Every function works by keyboard with a clearly visible focus indicator
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 语义化结构和标签使读屏软件能传达内容与角色
    en: Semantic structure and labels let screen readers convey content and roles
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 文字较大且可缩放，触控目标宽大
    en: Text is large and resizable; touch targets are generous
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 动效尊重减少动态偏好，并提供跳转链接
    en: Motion respects reduced-motion preferences and skip links are offered
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: inclusive-design
    boundary:
      zh: 包容性设计是更广的设计方法，不局限于这套具体的视觉与技术指标
      en: Inclusive Design is a broader design approach, not tied to this concrete set of visual and technical targets.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 无障碍设计风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 高对比包容性界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 适老化无障碍界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 读屏友好设计
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: high contrast inclusive UI
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Accessible & Ethical
    lang: en
    src: ui-ux-pro-max
  - text: 无障碍与伦理设计
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design toward enhanced accessibility criteria; verify complete-page conformance. Include: high contrast (7:1+), large text (16px+), keyboard navigation, screen reader compatibility, focus states visible (3-4px ring), semantic HTML, ARIA labels, skip links, reduced motion support (prefers-reduced-motion), 44x44px touch targets.'
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 使用无障碍与伦理设计（Accessible & Ethical）风格：高对比度（尽量 7:1 以上）、16px 以上文字、语义化 HTML、完整键盘导航、读屏支持、3-4px 可见焦点环和 44x44px 触控目标。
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
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
upstream_key: ui-ux-pro-max:styles/accessible-and-ethical
---

Keywords: Accessible, inclusive interface, high contrast, large text (16px+), keyboard navigation, screen reader friendly, accessibility standards aware, focus state, semantic

### Effects & animation

Clear focus rings (3-4px), ARIA labels, skip links, responsive design, reduced motion, 44x44px touch targets

### Colors

Measured high-contrast pairs (4.5:1 normal-text baseline; 7:1 enhanced target), simple primary, clear secondary, high luminosity (7:1+)
Symbol-based colors (not color-only), supporting patterns, inclusive combinations

### Best for

Government, healthcare, education, inclusive products, large audience, legal compliance, public

### Do not use for

None - accessibility universal

### Era / origin

Universal

### CSS

`color-contrast: 7:1+, font-size: 16px+, outline: 3-4px on :focus-visible, aria-label, role attributes, @media (prefers-reduced-motion), touch-target: 44x44px, cursor: pointer`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- complete-page conformance tested against the chosen target
- 7:1+ contrast checked
- Keyboard navigation tested
- Screen reader tested
- Focus visible 3-4px
- Semantic HTML used
- Touch targets 44x44px
