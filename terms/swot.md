---
id: mj-yywrge2q
slug: swot
name:
  zh: SWOT 分析
  en: SWOT
type: methodology
domains:
  - business/strategy
definition:
  zh: 从优势、劣势、机会、威胁四方面评估现状的方法
  en: A strategic planning method that assesses a subject by its internal strengths and weaknesses and its external opportunities and threats.
checklist:
  - id: p1
    zh: 分为四个象限：优势、劣势、机会、威胁
    en: 'Organized into four quadrants: Strengths, Weaknesses, Opportunities, Threats'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 优势与劣势属内部因素；机会与威胁属外部因素
    en: Strengths and weaknesses are internal to the subject; opportunities and threats are external
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 优势/机会为有利因素，劣势/威胁为不利因素，构成2×2矩阵
    en: Strengths/opportunities are helpful, weaknesses/threats are harmful, forming a 2×2 grid
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 用于描述评估现状，策略随后产生(交叉配对属于TOWS)
    en: Describes and assesses a situation; strategies come afterward (cross-pairing is TOWS)
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 针对一个明确的对象，如公司、产品或项目
    en: Applies to one defined subject such as a company, product, or project
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: pugh-matrix
    boundary:
      zh: Pugh 矩阵以基准方案为参照，按标准对比多个备选方案，而非分析内外部因素
      en: Pugh-Matrix compares alternatives against a reference option on criteria, rather than analyzing internal and external factors.
    src: ai-draft-claude-sonnet-5-5
  - term: moscow
    boundary:
      zh: MoSCoW 把需求按必须、应该、可以、不会做排序，用于优先级而非环境分析
      en: MoSCoW sorts requirements into Must/Should/Could/Won't for prioritization, not situational analysis.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: SWOT Analysis
    lang: en
    src: semantic-anchors
  - text: SWOT Matrix
    lang: en
    src: semantic-anchors
  - text: TOWS Analysis
    lang: en
    src: semantic-anchors
  - text: 优劣势分析
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 四象限分析
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 优势劣势机会威胁
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: SWOT 矩阵
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: strengths weaknesses opportunities threats
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: four quadrant strategy analysis
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Run a SWOT analysis: list internal Strengths and Weaknesses and external Opportunities and Threats in four quadrants, then optionally cross-reference them (TOWS) to derive strategies.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 进行 SWOT 分析（SWOT）：用四个象限列出内部优势与劣势、外部机会与威胁，并可交叉对照（TOWS）推导策略。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - pugh-matrix
    - wardley-mapping
    - moscow
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:swot
---

### Core concepts

- **Strengths:** Internal positive attributes and resources that give the subject an advantage over others
- **Weaknesses:** Internal negative attributes or limitations that place the subject at a disadvantage relative to others
- **Opportunities:** External factors or trends that the subject could exploit to its advantage
- **Threats:** External factors or conditions that could cause problems or jeopardise the subject's success
- **Internal vs. External:** Strengths and Weaknesses are internal (within control); Opportunities and Threats are external (environmental)
- **Present vs. Future orientation:** Strengths and Weaknesses reflect the current state; Opportunities and Threats look toward future conditions
- **TOWS variant:** Systematic derivation of strategies by cross-referencing SWOT quadrants (SO, ST, WO, WT strategies)
- **Key Proponent:** Albert Humphrey (Stanford Research Institute, 1960s–1970s)

### When to use

- Strategic planning for a product, project, organisation, or technology choice
- Competitive analysis to understand market positioning
- Evaluating an architectural or technology decision holistically
- Team retrospectives to assess current state before planning next steps
- Business case preparation and stakeholder communication

### Criticism and later changes

- Hill & Westbrook, "SWOT Analysis: It's Time for a Product Recall" (Long Range Planning, 1997) — in a study of 20 companies, SWOT produced long, vague, unweighted bullet lists that were never verified and never used in the subsequent strategy process
- Criticized as a static snapshot: no prioritisation, no probability or impact weighting, and no built-in step from analysis to action — the TOWS variant exists precisely to patch this gap
- Alternatives named in the discourse: structured option evaluation and evolution-aware positioning where SWOT's four static quadrants fall short

Keywords: swot, strategic-planning, analysis, strengths, weaknesses, opportunities, threats, business-analysis
