---
id: mj-w8tg08wf
slug: cynefin-framework
name:
  zh: Cynefin 框架
  en: Cynefin Framework
type: methodology
domains:
  - business/strategy
definition:
  zh: 把情境分成清晰、繁杂、复杂、混乱几类来选对策的框架
  en: Cynefin, created by Dave Snowden, is a sense-making framework that sorts situations into five domains — Clear, Complicated, Complex, Chaotic, and Disorder — each with a different cause-and-effect relationship.
checklist:
  - id: p1
    zh: 情境被归入具名领域：清晰、繁杂、复杂、混沌，中央为无序
    en: 'Situations are sorted into named domains: Clear, Complicated, Complex, Chaotic, plus a central Disorder'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每个领域由因果关系界定(显而易见、可分析、事后才可见、无法辨识)
    en: Each domain is defined by its cause-and-effect relationship (obvious, analyzable, only visible in hindsight, none discernible)
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 每个领域都有对应的响应模式，如感知-归类-响应或探测-感知-响应
    en: Each domain prescribes its own response pattern, such as sense-categorize-respond or probe-sense-respond
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 复杂领域要求进行可安全失败的探测，而非预先分析或套用最佳实践
    en: The complex domain calls for safe-to-fail probes rather than upfront analysis or best practice
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 它是用于理解情境的归类工具，而非选项的2x2排序；情境可在领域间转移
    en: It is a sense-making tool for categorizing the situation, not a 2x2 ranking of options; situations can shift between domains
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: wardley-mapping
    boundary:
      zh: Wardley 地图按价值链和演化阶段绘制战略地图，而不是按因果关系给情境分类
      en: Wardley Mapping charts a value chain by evolution stage, rather than classifying situations by cause-and-effect type
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Cynefin Framework according to Dave Snowden
    lang: en
    src: semantic-anchors
  - text: Cynefin sensemaking framework
    lang: en
    src: semantic-anchors
  - text: 四象限判断问题类型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按问题复杂度选对策
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 库内芬框架
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 情境分类决策模型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Snowden sensemaking framework
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: clear complicated complex chaotic model
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Cynefin Framework: classify the situation as Clear, Complicated, Complex, Chaotic, or Disorder, and choose the matching response (sense-categorize-respond, sense-analyze-respond, probe-sense-respond, act-sense-respond). For complex cases, propose safe-to-fail probes.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请用 Cynefin 框架（Cynefin Framework）：先判断情境属于清晰、繁杂、复杂、混乱或无序，再采用对应响应方式（感知-归类-响应、感知-分析-响应、探测-感知-响应、行动-感知-响应）。复杂情境请给出安全失败的探针实验。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - wardley-mapping
    - residuality-theory
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:cynefin-framework
---

Cynefin, created by Dave Snowden, is a sense-making framework that sorts situations into five domains — Clear, Complicated, Complex, Chaotic, and Disorder — each with a different cause-and-effect relationship. It helps choose the right response, from applying best practice in ordered domains to probing and experimenting in the complex one.

### Core concepts

- **Five domains:**
  - **Clear (formerly "Simple"):** Best practices apply, sense-categorize-respond
  - **Complicated:** Good practices exist, sense-analyze-respond
  - **Complex:** Emergent practices, probe-sense-respond
  - **Chaotic:** Novel practices needed, act-sense-respond
  - **Confused (center):** Don't know which domain you're in
- **Domain transitions:** How situations move between domains
- **Safe-to-fail probes:** Experiments in complex domain
- **Complacency risk:** Moving from clear to chaotic
- **Decision-making context:** Different domains require different approaches
- **Facilitation tool:** Helps teams discuss and categorize challenges

### When to use

- Understanding what type of problem you're facing
- Choosing appropriate decision-making approaches
- Facilitating team discussions about complexity
- Strategic planning in uncertain environments

### Key proponents

Dave Snowden (1999)

Keywords: complexity, decision-making, sensemaking, strategy, domains, emergence
