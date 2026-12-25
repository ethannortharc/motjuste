---
id: mj-0666h14j
slug: mvp
name:
  zh: MVP（最小可行产品）
  en: Minimum Viable Product (MVP)
type: methodology
domains:
  - business/strategy
definition:
  zh: 用最小成本验证一个用户需求假设的产品
  en: An MVP is the smallest product that lets a team test one hypothesis about user needs and gain validated learning.
checklist:
  - id: p1
    zh: 测试假设的最小物：MVP 是以最少投入让团队验证某个用户需求假设是否成立的最小产品
    en: 'Smallest thing that tests a hypothesis: An MVP is the minimum product that allows a team to learn whether a specific hypothesis about user needs is valid — with the least amount of effort.'
  - id: p2
    zh: 产出是经验证的学习：核心产出不是功能集、收入或用户数，而是学习
    en: 'Validated learning is the output: The defining output is not a feature set, not revenue, not users — it is *learning*.'
  - id: p3
    zh: 一次只验证一个假设：MVP 针对单个可证伪的假设（如“用户愿意为 X 付费”）
    en: 'One hypothesis at a time: An MVP targets a single, falsifiable hypothesis ("users will pay for X", "users need feature Y more than feature Z").'
  - id: p4
    zh: 最小就是最小：手绘原型、落地页或人工代办服务能验证假设，它们就是 MVP
    en: 'Minimum means minimum: If a hand-drawn mockup, a landing page, or a concierge service can test the hypothesis, that *is* the MVP.'
  - id: p5
    zh: 构建-度量-学习循环：MVP 是紧密反馈循环的第一圈：做出最小物，度量真实用户反应，从数据中学习，再决定转向还是坚持
    en: 'Build-measure-learn loop: the MVP is the first turn of a tight cycle: build little, measure real users, learn, then decide whether to pivot or persevere'
  - id: p6
    zh: 不是缩小版 v1：常见误用是把精心打磨产品的首次发布称为“MVP”
    en: 'Not a small v1: A common misuse is calling the first release of a polished product "the MVP".'
  - id: p7
    zh: 转向或坚持：MVP 提供证据来选择继续当前方向（坚持）或根据所学改变方向（转向）
    en: 'Pivot or persevere: The MVP gives you the evidence to choose: continue in the same direction (persevere) or change course based on what you learned (pivot).'
  - id: p8
    zh: 区别于行走骨架：行走骨架验证架构，MVP 验证市场需求
    en: 'Distinct from Walking Skeleton: A Walking Skeleton validates *architecture*; an MVP validates *market demand*.'
confusables:
  - term: walking-skeleton
    boundary:
      zh: 行走骨架是端到端的最小架构实现，验证架构而非市场需求
      en: A Walking Skeleton is a minimal end-to-end implementation that validates architecture, not market demand.
    src: ai-draft-claude-sonnet-5-5
  - term: model-view-presenter-mvp-pattern
    boundary:
      zh: Model-View-Presenter 是分离界面与业务逻辑的代码架构模式，缩写相同但与产品验证无关
      en: Model-View-Presenter is a UI architecture pattern sharing the acronym, unrelated to product validation.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Minimum Viable Product
    lang: en
    src: semantic-anchors
  - text: MVP
    lang: en
    src: semantic-anchors
  - text: Lean Startup MVP
    lang: en
    src: semantic-anchors
  - text: 最小可行产品
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 先做个最简版试试
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 验证需求的小产品
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 精益创业试水产品
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: smallest product to test an idea
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: lean startup prototype
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Define the MVP (Minimum Viable Product) as the smallest thing that tests one falsifiable hypothesis about user needs, with validated learning as its output. It can be a mockup or landing page, and is not a polished small v1.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请把 MVP（最小可行产品）定义为验证单一可证伪用户需求假设的最小产物，产出是经验证的学习。它可以是原型或落地页，而不是精致的小型 v1。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - jobs-to-be-done
    - impact-mapping
    - user-story-mapping
    - walking-skeleton
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:mvp
---

### Core concepts

- **Smallest thing that tests a hypothesis:** An MVP is the minimum product that allows a team to learn whether a specific hypothesis about user needs is valid — with the least amount of effort.
- **Validated learning is the output:** The defining output is not a feature set, not revenue, not users — it is *learning*. "Did we learn whether our hypothesis is true?" is the only success criterion.
- **One hypothesis at a time:** An MVP targets a single, falsifiable hypothesis ("users will pay for X", "users need feature Y more than feature Z"). Bundling hypotheses into one MVP makes the learning ambiguous.
- **Minimum means minimum:** If a hand-drawn mockup, a landing page, or a concierge service can test the hypothesis, that *is* the MVP. Code is often not required. The "P" stands for product, but the product can be an illusion.
- **Build-measure-learn loop:** The MVP is the first turn of a tight feedback cycle: build a minimal thing, measure how real users respond, learn from the data, then decide whether to pivot or persevere.
- **Not a small v1:** A common misuse is calling the first release of a polished product "the MVP". A real MVP would be embarrassing to ship in production — its job is learning, not market entry.
- **Pivot or persevere:** The MVP gives you the evidence to choose: continue in the same direction (persevere) or change course based on what you learned (pivot).
- **Distinct from Walking Skeleton:** A Walking Skeleton validates *architecture*; an MVP validates *market demand*. You can have one without the other.

### When to use

- Validating whether a new product or feature solves a real user problem before investing in full development
- Testing pricing, positioning, or target-segment hypotheses with minimal risk
- Early-stage startups with limited runway who cannot afford to build the wrong thing
- Internal product experimentation where feature ideas need evidence before prioritization
- LLM prompting: "design an MVP for X" signals *test the hypothesis, don't ship a complete product*

### Criticism and later changes

- The term is diluted in practice: Nielsen Norman Group (Sara Paul, "Minimum Viable Product (MVP): Definition") notes that "'MVP' often means different things to different people" — from paper prototype to released product — and advises defining what you are testing and what you expect to learn before using the word
- Henrik Kniberg's widely cited corrective "Making sense of MVP — and why I prefer Earliest Testable/Usable/Lovable" (Crisp, 2016 — the skateboard→car drawing) argues "Minimum" and "Product" mislead teams into shipping useless fragments; each increment should be a smaller complete solution to the user's need, not a piece of the final one
- Disambiguation advice: state which sense you mean — Ries's learning vehicle ("maximum validated learning for least effort") or Kniberg's Earliest Testable/Usable/Lovable staging — rather than relying on the bare acronym

### Key proponents

Eric Ries ("The Lean Startup", 2011); Frank Robinson coined the term in 2001

Keywords: lean-startup, validated-learning, hypothesis-testing, product, mvp
