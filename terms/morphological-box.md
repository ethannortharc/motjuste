---
id: mj-3hab8bzk
slug: morphological-box
name:
  zh: 形态学矩阵（形态分析法）
  en: Morphological Box
type: methodology
domains:
  - thinking/problem-solving
definition:
  zh: 把问题拆成多个参数，列出各自选项再组合找方案的表格
  en: A method that splits a problem into independent parameters, lists options for each in a matrix, and systematically combines them to find solutions.
checklist:
  - id: p1
    zh: 多维拆解：把复杂问题拆成相互独立的参数或维度
    en: 'Multi-dimensional decomposition: Break complex problem into independent parameters/dimensions'
  - id: p2
    zh: 列举变体：为每个参数找出可能的取值或选项
    en: 'Variant enumeration: Identify possible values/options for each parameter'
  - id: p3
    zh: 构建矩阵：用表格或方框形式组织参数和变体
    en: 'Matrix construction: Organize parameters and variants in table/box form'
  - id: p4
    zh: 组合探索：系统地检查各变体之间的组合
    en: 'Combinatorial exploration: Systematically examine combinations of variants'
  - id: p5
    zh: 约束过滤：剔除不可行或相互矛盾的组合
    en: 'Constraint filtering: Eliminate infeasible or contradictory combinations'
  - id: p6
    zh: 发现新方案：通过系统重组找到不显而易见的方案
    en: 'Novel solution discovery: Find non-obvious solutions through systematic recombination'
  - id: p7
    zh: 完整解空间：确保所有可能性都被考虑
    en: 'Complete solution space: Ensure all possibilities are considered'
  - id: p8
    zh: 结构化创意：用系统方法进行创新和构思
    en: 'Structured creativity: Systematic approach to innovation and ideation'
confusables:
  - term: mece
    boundary:
      zh: MECE 是分类时不重不漏的原则，不要求列出选项再组合出方案
      en: MECE is a no-overlap, no-gap grouping principle; it does not enumerate options per parameter and recombine them into solutions.
    src: ai-draft-claude-sonnet-5-5
  - term: pugh-matrix
    boundary:
      zh: Pugh 矩阵按标准给已有方案打分比较，不负责生成组合
      en: A Pugh matrix scores existing alternatives against criteria; it compares options rather than generating combinations.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: morphological analysis
    lang: en
    src: semantic-anchors
  - text: Morphologischer Kasten
    lang: en
    src: semantic-anchors
  - text: 参数选项组合表
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 把问题拆成表格排列组合
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 形态分析
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 茨维基矩阵
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: parameter options combination table
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Zwicky box
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a Morphological Box: break the problem into independent parameters, list the possible variants of each in a matrix, then systematically combine them and filter out infeasible combinations to surface non-obvious solutions.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用形态学矩阵（Morphological Box）：把问题拆成相互独立的参数，在矩阵中列出每个参数的可选变体，系统地组合并剔除不可行的组合，找出不显而易见的方案。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - mece
    - pugh-matrix
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:morphological-box
---

### Core concepts

- **Multi-dimensional decomposition:** Break complex problem into independent parameters/dimensions
- **Variant enumeration:** Identify possible values/options for each parameter
- **Matrix construction:** Organize parameters and variants in table/box form
- **Combinatorial exploration:** Systematically examine combinations of variants
- **Constraint filtering:** Eliminate infeasible or contradictory combinations
- **Novel solution discovery:** Find non-obvious solutions through systematic recombination
- **Complete solution space:** Ensure all possibilities are considered
- **Structured creativity:** Systematic approach to innovation and ideation
- **Key Proponent:** Fritz Zwicky (1940s-1960s, California Institute of Technology)
- **Historical Context:** Developed for aerospace engineering problems (jet engines, spacecraft propulsion), now widely applied in product development, system design, and innovation management.

### When to use

- Exploring design alternatives for complex systems
- Product feature combination analysis
- Technology selection with multiple dimensions
- Architecture decision-making with independent parameters
- Innovation workshops and ideation sessions
- Requirements engineering for product variants
- Solution space mapping before evaluation

### With other methods

- MECE Principle (for parameter independence)
- Pugh Matrix (for evaluating generated alternatives)
- Design of Experiments (DOE)
- Combinatorial design
- Solution space exploration
- Use *Morphological Box* to generate alternatives
- Then apply *Pugh Matrix* to evaluate and select best option
- Use *MECE* to ensure parameter independence

### Common mistakes

- Parameters that are not independent (violates combinatorial logic)
- Too many parameters leading to combinatorial explosion
- Stopping at matrix creation without exploring combinations
- Forgetting to filter out infeasible combinations

Keywords: innovation, creativity, problem-solving, systematic-design, combinatorial-analysis
