---
id: mj-px31fjav
slug: progressive-disclosure
name:
  zh: 渐进式披露
  en: Progressive Disclosure
type: writing
domains:
  - communication/presentation
definition:
  zh: 先显示核心内容，需要时再展开高级或次要内容
  en: A design technique that shows only essential options first and reveals advanced or rarely needed ones on demand.
checklist:
  - id: p1
    zh: 先显示核心内容：主界面只呈现最重要的选项，高级或少用的功能放到次级视图
    en: 'Show essentials first: Present only the most important options on the primary screen; defer advanced or rarely used features to secondary views.'
  - id: p2
    zh: 按需展开：更多内容只在用户请求时才出现，不提前显示
    en: 'Reveal on demand: Additional depth becomes available exactly when the user requests it — not before.'
  - id: p3
    zh: 降低认知负担：减少可见选项，同时改善易学性、使用效率和错误率三项可用性指标
    en: 'Cognitive load reduction: Limiting the visible option set improves three usability metrics simultaneously: learnability, efficiency of use, and error rate.'
  - id: p4
    zh: 两层上限：超过两层披露的设计，可用性一直偏低
    en: 'Two-level limit: Designs with more than two disclosure levels consistently yield low usability.'
confusables:
  - term: inverted-pyramid-style
    boundary:
      zh: 倒金字塔是文章内按重要性从前到后排列，读者一次性顺序读完，而不是按需展开
      en: Inverted Pyramid orders a text by importance for linear reading, rather than revealing content on demand.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Layered Information Disclosure
    lang: en
    src: semantic-anchors
  - text: Training Wheels Design
    lang: en
    src: semantic-anchors
  - text: 点开再看更多
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 折叠高级选项
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 逐步展开信息
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 先简后繁的界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: show more on demand
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: hide advanced options until needed
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply progressive disclosure: show only the essential options on the primary screen, reveal advanced content only when the user asks for it with a clear trigger, and use at most two disclosure levels.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用渐进式披露（Progressive Disclosure）：主界面只显示核心选项，高级内容在用户请求时通过明确的触发入口展开，披露层级最多两层。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - curse-of-knowledge
    - inverted-pyramid-style
    - diataxis-framework
    - blooms-taxonomy
tasks:
  - id: writing/privacy-settings
    prompt: 'Write the structure and the interface text of the privacy settings in a photo-sharing app, screen by screen. Approach: {{term}}.'
    output: outline
    zh: 逐屏写出照片分享应用隐私设置的结构和界面文字，方法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:progressive-disclosure
---

### Core concepts

- **Show essentials first:** Present only the most important options on the primary screen; defer advanced or rarely used features to secondary views. Users gain access to power without being overwhelmed by it.
- **Reveal on demand:** Additional depth becomes available exactly when the user requests it — not before. The trigger must carry strong information scent so users know that more exists.
- **Cognitive load reduction:** Limiting the visible option set improves three usability metrics simultaneously: learnability, efficiency of use, and error rate.
- **Two-level limit:** Designs with more than two disclosure levels consistently yield low usability. When a third level seems necessary, the feature set needs simplification, not another layer.

### When to use

- Designing UIs for applications with many features or configuration options
- Structuring documentation so that one entry point serves both beginners and experts
- Building onboarding flows that let new users succeed before exposing advanced settings
- Prompting an LLM to produce layered output — executive summary first, full detail on request
- Authoring tutorials where novice and expert readers share the same page

### Criticism and later changes

- Carroll and Rosson (1997) noted that empirical support for progressive disclosure is narrow: the foundational training-wheels studies used a single application (a word processor) and a single interface style (menu-based control), leaving the technique's generalizability unconfirmed (cited in IxDF Glossary of Human-Computer Interaction)
- Nielsen warns that exceeding two disclosure levels consistently produces low usability — the technique can mask an underlying information-architecture problem rather than solve it (NN/g, 2006)

### Key proponents

John M. Carroll and colleagues (training-wheels research at IBM, 1983–1984; see Nielsen's summary of Carroll's findings, NN/g, 2006 — the original empirical basis); Jakob Nielsen ("Progressive Disclosure", NN/g, 2006 — formalized the usability guidelines and the two-level recommendation)

Keywords: ux, information-architecture, documentation, cognitive-load, layering
