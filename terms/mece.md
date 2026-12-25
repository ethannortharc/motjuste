---
id: mj-cbr2cg7v
slug: mece
name:
  zh: MECE（相互独立，完全穷尽）
  en: MECE Principle
type: writing
domains:
  - communication/presentation
definition:
  zh: 分类时各类不重叠，合起来又覆盖全部
  en: A rule for sorting items into categories that do not overlap and that together cover everything.
checklist:
  - id: p1
    zh: 相互独立：类别之间没有重叠，每个条目只属于一个类别
    en: 'Mutually Exclusive: Categories have no overlap - each item belongs to exactly one category'
  - id: p2
    zh: 完全穷尽：类别覆盖所有可能，没有遗漏
    en: 'Collectively Exhaustive: Categories cover all possibilities - nothing is left out'
  - id: p3
    zh: 组织框架：系统地梳理信息和问题的方法
    en: 'Framework for organization: Systematic approach to structuring information and problems'
  - id: p4
    zh: 防止重复：相互独立保证没有冗余覆盖
    en: 'Prevents duplication: Mutual exclusivity ensures no redundant coverage'
  - id: p5
    zh: 防止遗漏：完全穷尽保证覆盖完整
    en: 'Prevents gaps: Collective exhaustiveness ensures complete coverage'
  - id: p6
    zh: 边界清晰：分类标准明确，没有歧义
    en: 'Clear boundaries: Unambiguous categorization with well-defined criteria'
  - id: p7
    zh: 层级应用：可在多个层级递归使用
    en: 'Hierarchical application: Can be applied recursively at multiple levels'
  - id: p8
    zh: 验证方法：分别检查独立性和穷尽性两个维度
    en: 'Validation approach: Check both dimensions independently (exclusivity and exhaustiveness)'
confusables:
  - term: pyramid-principle
    boundary:
      zh: 金字塔原理是先结论后论据的整体表达结构，MECE 只是其中分组的要求
      en: The Pyramid Principle is an overall conclusion-first structure for communication; MECE is only the grouping rule used within it.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: MECE (Mutually Exclusive, Collectively Exhaustive)
    lang: en
    src: semantic-anchors
  - text: 不重不漏
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 分类不重叠不遗漏
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 麦肯锡分类法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 穷尽且互斥
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: no overlap no gaps
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: mutually exclusive collectively exhaustive
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: non-overlapping complete categories
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Organize the categories using the MECE principle: they must be mutually exclusive (no overlap, each item in exactly one category) and collectively exhaustive (nothing left out). Check both properties separately, at every level.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请按 MECE 原则（相互独立，完全穷尽）组织分类：类别之间不重叠，每项只属于一类，且合起来无遗漏。每个层级都分别检查这两点。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - pyramid-principle
    - bluf
    - morphological-box
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:mece
---

MECE — Mutually Exclusive, Collectively Exhaustive — is a grouping principle from Barbara Minto’s Pyramid Principle: split a topic into categories that do not overlap and together cover everything. It yields clean, gap-free, duplication-free structures for analysis, communication, and problem decomposition.

### Core concepts

- **Mutually Exclusive:** Categories have no overlap - each item belongs to exactly one category
- **Collectively Exhaustive:** Categories cover all possibilities - nothing is left out
- **Framework for organization:** Systematic approach to structuring information and problems
- **Prevents duplication:** Mutual exclusivity ensures no redundant coverage
- **Prevents gaps:** Collective exhaustiveness ensures complete coverage
- **Clear boundaries:** Unambiguous categorization with well-defined criteria
- **Hierarchical application:** Can be applied recursively at multiple levels
- **Validation approach:** Check both dimensions independently (exclusivity and exhaustiveness)
- **Key Proponent:** Barbara Minto (McKinsey & Company, late 1960s)

### When to use

- Problem decomposition and analysis
- Software architecture and component design
- Module boundary definition to avoid overlapping responsibilities
- Requirements organization and breakdown
- API endpoint structure and design
- Decision tree construction
- Issue tree development
- Organizing complex information
- System design and modular architecture
- Foundational to the Pyramid Principle
- Supports Single Responsibility Principle
- Enables Separation of Concerns
- Used in logic trees and issue trees

Keywords: MECE, mutually exclusive collectively exhaustive, Barbara Minto, structuring, McKinsey
