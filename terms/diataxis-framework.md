---
id: mj-0bhgfmxp
slug: diataxis-framework
name:
  zh: Diátaxis 框架（文档四象限）
  en: Diátaxis Framework
type: methodology
domains:
  - engineering/documentation
definition:
  zh: 把文档分成教程、指南、参考、解释四类的框架
  en: 'A framework by Daniele Procida that organizes documentation into four types: tutorials, how-to guides, reference, and explanation.'
checklist:
  - id: p1
    zh: 文档恰好分为四类：教程、操作指南、参考、说明
    en: 'Documentation is split into exactly four types: tutorials, how-to guides, reference, explanation'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 四类位于两条轴上：实践与理论，学习与工作
    en: 'The four types sit on two axes: practical vs. theoretical, and study vs. work'
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 每个页面只属于一种类型，不混杂，如教程中不夹杂说明
    en: Each page serves one type only and does not mix, e.g. no explanation inside a tutorial
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 教程带初学者在实践中学习；操作指南帮有能力的用户完成具体任务
    en: Tutorials guide a beginner through learning by doing; how-to guides solve a specific task for a competent user
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 参考内容中立，结构对应产品本身；说明则讨论背景与原因
    en: Reference is neutral and structured like the product; explanation discusses background and why
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: docs-as-code
    boundary:
      zh: 文档即代码是用代码工具链来编写和管理文档，而不是划分文档类型
      en: Docs-as-Code manages documentation with code tooling rather than classifying documentation types.
    src: ai-draft-claude-sonnet-5-5
  - term: arc42
    boundary:
      zh: arc42 是软件架构文档的模板，而不是通用的文档分类框架
      en: arc42 is a template for architecture documentation, not a general scheme for classifying docs.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Diátaxis Documentation Framework according to Daniele Procida
    lang: en
    src: semantic-anchors
  - text: 文档四象限
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 四类文档分法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 教程指南参考解释
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 文档四分法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: four types of documentation
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: tutorials how-to reference explanation
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Organize the documentation using the Diátaxis Framework: separate tutorials (learning), how-to guides (tasks), reference (information) and explanation (understanding). Keep each page to a single type.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用 Diátaxis 框架（Diátaxis Framework）组织文档：分开教程（学习）、操作指南（任务）、参考（信息）和解释（理解）四类，每页只属于一种类型。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - docs-as-code
    - arc42
    - inverted-pyramid-style
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:diataxis-framework
---

### Core concepts

- **Four documentation types:**
  - **Tutorials:** Learning-oriented, lessons for beginners
  - **How-to guides:** Task-oriented, directions for specific goals
  - **Reference:** Information-oriented, technical descriptions
  - **Explanation:** Understanding-oriented, conceptual discussions
- **Two dimensions:** Whether a text guides action or informs thinking, and whether it serves the learning of a skill or its use at work; the four types are the four combinations (the "compass" on diataxis.fr)
- **Separation of concerns:** Each type serves a distinct purpose
- **User needs:** Different users need different documentation at different times
- **Quality criteria:** Each type has specific quality indicators
- **Systematic approach:** Framework for organizing any documentation
- **Key Proponent:** Daniele Procida

### When to use

- Organizing technical documentation
- Improving existing documentation
- Planning documentation structure
- Evaluating documentation quality
- Complementing Docs-as-Code approaches

### Criticism and later changes

- The four-quadrant core (tutorials, how-to guides, reference, explanation) is stable; diataxis.fr is a living, unversioned site — the colophon says the work "continues to be elaborated and explored"
- The site has grown around the core: a theory section (the map, foundations, quality) and newer practical guidance such as "Diátaxis in complex hierarchies" — texts based on the older Divio article on the four quadrants (2014–2021) lack these refinements and the points that Procida has revised since

Keywords: Diataxis, documentation, tutorials, how-to, reference, explanation, Procida
