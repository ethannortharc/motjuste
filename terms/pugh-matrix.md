---
id: mj-twcv0xg3
slug: pugh-matrix
name:
  zh: Pugh 矩阵（普氏决策矩阵）
  en: Pugh-Matrix
type: methodology
domains:
  - business/strategy
definition:
  zh: 以基准方案为参照，逐项比较各备选方案的打分表
  en: A decision matrix that compares alternatives against a designated reference option on each criterion, scoring them better, same or worse.
checklist:
  - id: p1
    zh: 矩阵布局：评价标准为行，备选方案为列
    en: 'Matrix layout: Criteria as ROWS, alternatives as COLUMNS'
  - id: p2
    zh: 基准：指定一个方案为参照，全部记为 0/S
    en: 'Reference (baseline): One alternative is designated as reference — scored entirely as 0/S'
  - id: p3
    zh: 相对打分：每个方案与基准比较，更好(+)、相同(S)、更差(−)
    en: 'Relative scoring: Each alternative rated against the reference: Better (+), Same (S), Worse (−)'
  - id: p4
    zh: 汇总行：矩阵底部给出每个方案的 Σ(+)、Σ(−)、Σ(S) 和净得分
    en: 'Summary rows: Σ(+), Σ(−), Σ(S), and Net Score per alternative at bottom of matrix'
  - id: p5
    zh: 结构化评估：跨多个维度系统比较
    en: 'Structured evaluation: Systematic comparison across multiple dimensions'
  - id: p6
    zh: 团队决策：促进小组达成共识
    en: 'Team decision-making: Facilitates group consensus'
  - id: p7
    zh: 混合方案：结合不同方案的优点
    en: 'Hybrid solutions: Combine strengths of different alternatives'
  - id: p8
    zh: 迭代优化：多轮收敛到最佳方案
    en: 'Iterative refinement: Multiple rounds to converge on best solution'
confusables:
  - term: decisional-balance-sheet
    boundary:
      zh: 决策平衡单列出各选项的得失并按重要性加权，不以某个基准方案做相对比较
      en: Decisional Balance Sheet lists each option's gains and losses weighted by importance, with no reference option for relative comparison
    src: ai-draft-claude-sonnet-5-5
  - term: qfd
    boundary:
      zh: QFD 把客户需求通过质量屋矩阵转化为技术特性，而非在备选方案间选优
      en: QFD deploys customer needs into technical characteristics via matrices such as the House of Quality, rather than choosing between alternatives
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Pugh Decision Matrix
    lang: en
    src: semantic-anchors
  - text: Pugh Controlled Convergence
    lang: en
    src: semantic-anchors
  - text: 方案对比打分表
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 与基准方案比较的矩阵
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 加减号对比表
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 普氏矩阵
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: compare options against a baseline with plus and minus
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: controlled convergence matrix
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Build a Pugh Matrix: list criteria as rows and alternatives as columns, designate one alternative as the reference scored all S, and rate every other alternative per criterion as better (+), same (S) or worse (−). Add summary rows for Σ(+), Σ(−), Σ(S) and net score.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 构建 Pugh 矩阵（Pugh Matrix）：评价标准为行，备选方案为列，指定一个方案为基准（全部记为 S），其余方案逐项评为更好(+)、相同(S)或更差(−)，并在底部汇总 Σ(+)、Σ(−)、Σ(S) 和净得分。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - morphological-box
    - swot
    - decisional-balance-sheet
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:pugh-matrix
---

### Core concepts

- **Matrix layout:** Criteria as ROWS, alternatives as COLUMNS
- **Reference (baseline):** One alternative is designated as reference — scored entirely as 0/S
- **Relative scoring:** Each alternative rated against the reference: Better (+), Same (S), Worse (−)
- **Summary rows:** Σ(+), Σ(−), Σ(S), and Net Score per alternative at bottom of matrix
- **Structured evaluation:** Systematic comparison across multiple dimensions
- **Team decision-making:** Facilitates group consensus
- **Hybrid solutions:** Combine strengths of different alternatives
- **Iterative refinement:** Multiple rounds to converge on best solution
- **Key Proponent:** Stuart Pugh ("Total Design", 1991)
- **Unweighted 3-Point Pugh Matrix:** Original form. Default when no qualifier is given.
- **Weighted 3-Point Pugh Matrix:** Criteria carry importance weights. Standard in Six Sigma / QFD contexts.
- **Weighted 5-Point Pugh Matrix:** Finer granularity for closely ranked alternatives.
- **Pugh Controlled Convergence:** Iterative multi-round process with elimination, hybrid creation, and reference rotation.

### When to use

- Multiple viable alternatives exist
- Decision criteria are known but trade-offs are unclear
- Team needs to reach consensus
- Architecture or technology selection decisions

Keywords: Pugh matrix, decision matrix, Stuart Pugh, trade-off analysis, weighted criteria
