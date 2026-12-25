---
id: mj-mfv8mkw9
slug: kano-model
name:
  zh: 卡诺模型（Kano Model）
  en: Kano Model
type: methodology
domains:
  - business/strategy
  - product/requirements
definition:
  zh: 按用户满意度反应把功能分成五类的分析模型
  en: A way of sorting product features by how their presence or absence affects customer satisfaction.
checklist:
  - id: p1
    zh: 二维质量：满意不是不满意的简单反面，是功能有无与满意度两条独立的轴
    en: 'Two-dimensional Quality: Customer satisfaction is not the simple inverse of dissatisfaction — they are two separate axes (presence/absence of a feature × resulting satisfaction)'
  - id: p2
    zh: 五类功能：每个功能属于五类之一，在满意度曲线上表现各不相同
    en: 'Five Feature Categories: Every feature falls into one of five classes that map differently onto the satisfaction curve'
  - id: p3
    zh: 必备型：期望的底线，缺失会强烈不满，具备则被视为理所当然（如汽车有轮子、应用不丢数据）
    en: 'Must-be (Basic, Threshold): Expected baseline — absence causes strong dissatisfaction, presence is taken for granted and earns no credit (e.g., car has wheels, app does not lose data)'
  - id: p4
    zh: 一维型（期望型）：满意度随功能做得好坏大致线性增长（如油耗、响应时间、续航）
    en: 'One-dimensional (Performance, Linear): Satisfaction grows roughly linearly with how well the feature is delivered (e.g., fuel efficiency, response time, battery life)'
  - id: p5
    zh: 魅力型：出乎意料，缺失不会不满，具备则带来惊喜和差异化（如贴心的上手引导、意外的快捷方式）
    en: 'Attractive (Excitement, Delighter): Unexpected — absence causes no dissatisfaction, presence delights and differentiates (e.g., a thoughtful onboarding gesture, a surprising shortcut)'
  - id: p6
    zh: 无差异型：用户无所谓，可考虑削减成本
    en: 'Indifferent: Customer does not care either way — flag for cost reduction'
  - id: p7
    zh: 反向型：对目标人群反而造成不满，应考虑移除或分群
    en: 'Reverse: Presence actually causes dissatisfaction for the target segment — flag for removal or segmentation'
  - id: p8
    zh: 正反问卷：对每个候选功能问两个成对问题，“有这个功能你感觉如何”和“没有时你感觉如何”
    en: 'Functional / Dysfunctional Questionnaire: For each candidate feature, ask the user two paired questions: "How would you feel if this feature were present?" and "How would you feel if it were absent?".'
confusables:
  - term: moscow
    boundary:
      zh: MoSCoW 是按必须、应该、可以、不要排优先级，Kano 则按用户满意度反应分类
      en: MoSCoW ranks priority as Must/Should/Could/Won't; Kano classifies by customer satisfaction response.
    src: ai-draft-claude-sonnet-5-5
  - term: jobs-to-be-done
    boundary:
      zh: JTBD 研究用户要完成的任务，不对功能做满意度分类
      en: JTBD studies the job users want done and does not classify features by satisfaction response.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Kano Analysis
    lang: en
    src: semantic-anchors
  - text: Kano-Modell
    lang: en
    src: semantic-anchors
  - text: Customer Satisfaction Model
    lang: en
    src: semantic-anchors
  - text: 功能分类满意度模型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 必备型魅力型分类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: KANO模型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 惊喜功能分类法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: must-be, performance, delighter features
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: feature satisfaction categories
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Use the Kano Model to classify each feature as must-be, one-dimensional, attractive, indifferent or reverse, based on paired questions about how users feel when it is present and absent.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用卡诺模型（Kano Model）把每个功能分为必备型、一维型、魅力型、无差异型或反向型，依据是询问用户“有此功能”和“没有此功能”时的感受这组成对问题。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - moscow
    - jobs-to-be-done
    - ears-requirements
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:kano-model
---

### Core concepts

- **Two-dimensional Quality:** Customer satisfaction is not the simple inverse of dissatisfaction — they are two separate axes (presence/absence of a feature × resulting satisfaction)
- **Five Feature Categories:** Every feature falls into one of five classes that map differently onto the satisfaction curve
- **Must-be (Basic, Threshold):** Expected baseline — absence causes strong dissatisfaction, presence is taken for granted and earns no credit (e.g., car has wheels, app does not lose data)
- **One-dimensional (Performance, Linear):** Satisfaction grows roughly linearly with how well the feature is delivered (e.g., fuel efficiency, response time, battery life)
- **Attractive (Excitement, Delighter):** Unexpected — absence causes no dissatisfaction, presence delights and differentiates (e.g., a thoughtful onboarding gesture, a surprising shortcut)
- **Indifferent:** Customer does not care either way — flag for cost reduction
- **Reverse:** Presence actually causes dissatisfaction for the target segment — flag for removal or segmentation
- **Functional / Dysfunctional Questionnaire:** For each candidate feature, ask the user two paired questions: "How would you feel if this feature were present?" and "How would you feel if it were absent?". The cross-tab of answers maps the feature to one of the five categories
- **Time Decay:** Categories migrate over time. Today's *Delighter* becomes tomorrow's *Performer* and eventually a *Must-be* as the market matures (mobile camera, HTTPS, dark mode)
- **Key Proponent:** Noriaki Kano (Tokyo University of Science), originally published in 1984 in the Japanese journal *Hinshitsu* ("Quality")
- **Historical Context:** Developed in the context of Japanese quality management, alongside Total Quality Management and the Kaizen movement; widely adopted in product management, UX research, and requirements engineering since the late 1990s.

### When to use

- Prioritising features in a product backlog beyond raw business value
- Distinguishing the "non-negotiables" (Must-be) from the "wow features" (Delighter) before estimation
- User research where you need to understand *why* a feature affects satisfaction, not just whether users like it
- MVP scoping: ensure all *Must-be* features are covered before investing in *Delighters*
- Product strategy reviews: spot *Delighters* that have decayed into *Performers* or *Must-be* and update positioning
- Combining with *MoSCoW Method* — Must-be → Must, Performance → Should, Delighter → Could

Keywords: customer-satisfaction, feature-prioritization, product-management, requirements
