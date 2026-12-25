---
id: mj-wsdc9bkh
slug: lehmans-classification
name:
  zh: Lehman 软件分类（S/P/E 型）
  en: Lehman's Software Classification
type: methodology
domains:
  - engineering/architecture
definition:
  zh: 把软件分为规格型、问题型、嵌入型三类
  en: Meir Lehman's classification of software into S-type (specification), P-type (problem) and E-type (embedded) programs, tied to his laws of software evolution.
checklist:
  - id: p1
    zh: 把程序恰好分为 S、P、E 三类
    en: 'Sorts programs into exactly three types: S, P and E.'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: S 型：问题已完全形式化，正确性即满足固定规格说明
    en: 'S-type: the problem is fully formalised, and correctness means meeting a fixed specification.'
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: P 型：通过对现实问题的近似或抽象来求解，成功取决于方案与问题的契合度，而非形式化规格
    en: 'P-type: solves a real-world problem via an approximation or abstraction of it. Success is judged by how well the solution fits the problem, not by a formal spec.'
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: E 型：程序嵌入其所建模的现实世界，使用本身会改变环境与需求，因此必须持续演化
    en: 'E-type: the program is embedded in the real world it models, so using it changes the environment and requirements, and it must keep evolving.'
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 与 Lehman 软件演化定律(如持续变化、复杂度增长)相关联，主要适用于 E 型系统
    en: Linked to Lehman's laws of software evolution (e.g., continuing change, growing complexity), which apply chiefly to E-type systems.
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: cohesion-criteria
    boundary:
      zh: 内聚性等级是给模块内聚程度分级，不是给软件类型分类
      en: Cohesion Criteria grades how closely a module's parts belong together, not what kind of software it is
    src: ai-draft-claude-sonnet-5-5
  - term: iec-61508-sil-levels
    boundary:
      zh: SIL 按所需风险降低程度给安全功能分四级，不按软件与现实的关系分类
      en: SIL grades safety functions into four levels by required risk reduction, not by software's relation to the real world
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Lehman's laws of software evolution
    lang: en
    src: semantic-anchors
  - text: SPE Classification
    lang: en
    src: semantic-anchors
  - text: Lehman's SPE Taxonomy
    lang: en
    src: semantic-anchors
  - text: S型P型E型软件
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 软件三分类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 莱曼软件分类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 软件演化定律分类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: S P E software types
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Lehman software evolution types
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Classify the system using Lehman's S/P/E classification (S-type specification, P-type problem, E-type embedded) and plan for the laws of software evolution.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 Lehman 软件分类（S/P/E 型：规格型、问题型、嵌入型）对系统归类，并按软件演化定律规划后续变更。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - arc42
    - cohesion-criteria
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:lehmans-classification
---

### Core concepts

- **S-type (Specification):** Fully defined by a formal specification: either correct or not, and stable once it is
- **P-type (Problem):** Solves a real problem by approximation: judged by how well it works in practice, and changed as the problem is understood better
- **E-type (Embedded):** Part of the world it serves, which it changes by being used, so it has to keep evolving
- **Laws of Software Evolution:** Statements on how E-type systems develop, among them continuing change, and growing complexity unless work is done against it; "Laws of Software Evolution Revisited" (1996) lists eight

### When to use

- Explaining why "finished" business software still needs ongoing investment
- Deciding how much effort to spend on formal specification vs. validation with users
- Framing requirements discussions — E-type means requirements will keep changing by nature, not by failure
- Reasoning about why TDD and formal proofs map cleanly onto S-type but are subtler for E-type
- Estimating maintenance budgets and justifying them to stakeholders
- Architectural trade-offs: E-type systems need change-friendliness above all

### Key proponents

Meir M. Lehman ("Programs, life cycles, and laws of software evolution", Proceedings of the IEEE, 1980); later developed with Laszlo Belady ("Program Evolution: Processes of Software Change", 1985).

Keywords: classification, software-evolution, requirements, maintenance, s-type, p-type, e-type
