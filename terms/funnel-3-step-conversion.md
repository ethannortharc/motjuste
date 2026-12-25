---
id: mj-jhsac060
slug: funnel-3-step-conversion
name:
  zh: 三步漏斗落地页
  en: Three-step funnel landing page
type: ui-pattern
domains:
  - design/landing
definition:
  zh: 按问题、方案、行动三步引导转化的落地页
  en: A landing page layout that guides visitors through three steps (problem, solution, action) with progress cues and CTAs to drive conversion.
checklist:
  - id: p1
    zh: 版块顺序为Hero、步骤1（问题）、步骤2（方案）、步骤3（行动）、CTA
    en: Section order is Hero, Step 1 (problem), Step 2 (solution), Step 3 (action), then CTA
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每步有小CTA，最后是主CTA
    en: Each step has its own mini-CTA and the final section has the main CTA
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 步骤配色：问题红、过程橙、方案绿
    en: 'Step colors: red for problem, orange for process, green for solution'
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 有进度指示和步骤数字动画
    en: Progress indicators and step number animations are shown
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 每步只展示必要信息
    en: Each step shows only essential information
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: aida-model
    boundary:
      zh: AIDA 是注意、兴趣、欲望、行动四阶段的说服模型，不是三步版块结构
      en: AIDA is a four-stage persuasion model (Attention, Interest, Desire, Action), not a three-step page layout.
    src: ai-draft-claude-sonnet-5-5
  - term: step-builder-pattern
    boundary:
      zh: 分步构建者模式是分步构造对象的代码模式，与页面转化无关
      en: Step Builder is a code pattern for constructing objects step by step, unrelated to page conversion.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 三步转化页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 分三步的落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 步骤式转化页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 漏斗式落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 3-step landing page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: step-by-step conversion page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Funnel
    lang: en
    src: ui-ux-pro-max
  - text: 三步转化漏斗落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design a 3-step conversion funnel landing page: Hero, then problem, solution and action steps, each with a mini-CTA, progress indicator and step number animation, ending with the main CTA. Use red, orange and green for the steps.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 设计三步转化漏斗（Funnel 3-Step Conversion）落地页：Hero 后依次为问题、方案、行动三步，每步带小CTA、进度指示和步骤数字动画，最后是主CTA；步骤分别用红、橙、绿配色。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: ui-pattern/landing-tax
    prompt: 'Build the landing page for an online service that helps small businesses file their taxes as one self-contained HTML file with inline CSS and JavaScript. No external assets: draw images and video placeholders with CSS or inline SVG. Page structure and design: {{term}}. Reply with the HTML only.'
    output: html
    zh: 用一个自包含的 HTML 文件（可用 CSS 和 JavaScript）做帮小企业在线报税的服务的落地页，页面结构和设计：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
coined: true
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
upstream_key: ui-ux-pro-max:landing/funnel-3-step-conversion
---

Keywords: funnel, conversion, conversion-optimized, conversion optimized, steps, wizard, onboarding

### Section order

Hero > Step 1 (problem) > Step 2 (solution) > Step 3 (action) > CTA progression

### Primary CTA placement

Each step: mini-CTA. Final: main CTA

### Color strategy

Step colors: 1 (Red/Problem), 2 (Orange/Process), 3 (Green/Solution). CTA: Brand color

### Recommended effects

Step number animations, progress bar fill, step transitions smooth scroll

### Conversion

Progressive disclosure. Show only essential info per step. Use progress indicators. Multiple CTAs.
