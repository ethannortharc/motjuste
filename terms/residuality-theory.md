---
id: mj-98pas5h6
slug: residuality-theory
name:
  zh: 残余理论（Residuality Theory）
  en: Residuality Theory
type: methodology
domains:
  - engineering/architecture
definition:
  zh: 先画简单架构，再用冲击测试看剩下什么的设计方法
  en: A way to design software architecture by attacking a naive first design with imagined shocks and reshaping it around what remains.
checklist:
  - id: p1
    zh: 朴素架构：刻意的起点，只覆盖典型使用（顺利路径和最明显的错误），本就不充分，用来被攻击
    en: 'Naive architecture: a deliberate starting point that covers only typical use, meant to be attacked'
  - id: p2
    zh: 压力源：冲击系统的任何因素，如技术故障、流量激增、法规变化、供应商倒闭、竞争对手降价、用户异常行为
    en: 'Stressor: anything that hits the system: a technical failure, a rush of traffic, a new regulation, a supplier collapsing, a competitor cutting prices, users behaving oddly'
  - id: p3
    zh: 残余：压力源出现后系统剩下的部分；设计问题反转为“冲击来临时什么能留存”
    en: 'Residue: what remains of the system after a stressor; the question becomes what survives, not what to build'
  - id: p4
    zh: 五步法：画出朴素架构，施加压力源，看什么坏掉、什么留存，重新设计让失效可控，再用许多压力源重复
    en: 'The five-step method: sketch the naive architecture, apply stressors, see what breaks and what survives, redesign so that the failure is controlled, and repeat with many stressors'
  - id: p5
    zh: 传染分析：各个残余合并成一个架构后，可能比单独任何一个都更不稳健
    en: 'Contagion Analysis: Individual residues, merged into one architecture, can be *less* robust than any of them alone.'
  - id: p6
    zh: 加固：用 ATAM 和 FMEA 继续对剩余架构施压，而不是直接宣告完成
    en: 'Hardening: The remaining architecture is stressed further with ATAM and FMEA rather than declared finished.'
  - id: p7
    zh: 复杂性科学根基：理论借鉴复杂性科学，尤其是 Stuart Kauffman 关于适应度景观和吸引子的研究
    en: 'Roots in complexity science: the theory draws on Stuart Kauffman''s work on fitness landscapes and attractors'
  - id: p8
    zh: 反转的设计问题：先问“每一种冲击过后还有什么能留下来”，而不是先问该拆出什么、先做什么
    en: 'Inverted Design Question: Ask what survives every stressor, not what to extract or build first.'
confusables:
  - term: circuit-breaker
    boundary:
      zh: 熔断器模式是运行时防止故障扩散的具体模式，不是架构设计方法
      en: Circuit Breaker pattern is a concrete runtime pattern that stops failures spreading, not an architecture design method
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: residue-based architecture
    lang: en
    src: semantic-anchors
  - text: stressor analysis
    lang: en
    src: semantic-anchors
  - text: 压力源架构分析
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 先攻击再设计架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 残余架构法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 用冲击测试架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: stressor-based architecture design
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: design by attacking a naive architecture
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Residuality Theory: sketch a naive architecture, list stressors (technical and business), identify the residue of each, then analyse contagion between residues and harden the result with ATAM and FMEA.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用残余理论（Residuality Theory）：先画朴素架构，列出技术与业务压力源，找出每个的残余，再做传染分析，并用 ATAM 和 FMEA 加固。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - strangler-fig
    - cynefin-framework
    - domain-driven-design
    - circuit-breaker
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:residuality-theory
---

### Core concepts

- **Naive Architecture:** The deliberate starting point — "an architectural design that initially covers the typical use of the system, i.e. the happy path and only the most obvious possible errors". It is meant to be inadequate. You build it in order to attack it.
- **Stressor:** Any load that hits the system: technical failure, sudden traffic, a regulatory change, a supplier collapsing, a competitor cutting prices, users behaving unexpectedly. Stressors are explicitly *not* limited to technical failure — business and organisational shocks count.
- **Residue:** "What remains of the system when a stressor occurs." The design question inverts: not "what shall we build?" but "what survives, and what is left standing when this hits?" The work is to turn unacceptable residues into business-acceptable system states.
- **The Five-Step Method:** 1. sketch the naive architecture; 2. apply stressors; 3. identify the residue — what breaks, what survives; 4. redesign so the failure happens in a controlled way; 5. repeat across many stressors.
- **Contagion Analysis:** Individual residues, merged into one architecture, can be *less* robust than any of them alone. Contagion analysis is a matrix-based technique — the approach borrows from aerospace practice — for surfacing the coupling that only shows itself in production, and finding true cohesion between components under stress.
- **Hardening:** The remaining architecture is stressed further with ATAM and FMEA rather than declared finished.
- **Complexity Science Roots:** The theory draws on complexity science, notably Stuart Kauffman's work on fitness landscapes and attractors; later papers add random simulation and attractor networks as formal tools.
- **Inverted Design Question:** Conventional architecture asks what to extract or build first; Residuality asks what survives every stressor — which reframes an unchangeable compliance module from "a thing to encapsulate" into a residue to design *around*.

### When to use

- Designing systems that must hold up under unpredictable load, failure, regulatory shift, or organisational change
- Architecture reviews where hidden coupling and fragility need to be made visible
- Legacy migration: separating what *must* survive from what can be replaced
- Any design conversation that has settled too early on the happy path
- As a complement to Cynefin: Residuality is a method for the Complex domain, where prediction fails and probing is the only way forward

### Common misreadings

- ✗ "Residuality is Chaos Engineering" — Chaos Engineering injects failure into a *running* system; Residuality stresses a design on paper, before it exists
- ✗ "A residue is technical debt" — a residue is what remains *after* a stressor, not the sediment of past decisions
- ✗ "Stressors are failure modes" — they include price changes, new regulation and competitor moves, none of which are failures
- ✓ "It composes borrowed ideas into its own method" — fitness landscapes are Kauffman's, antifragility is Taleb's, constraints are Goldratt's; what is Residuality-specific is residues, stressor analysis and contagion analysis

### Criticism and later changes

- *The author names the empirical gap himself.* The book states that "the inclusion of case studies is marketing rather than science" (via Daniel Lebrero's book notes, 2025) — the theory's evidence base is worked examples, not controlled comparison. Independent replication by researchers other than the originator is still thin.
- *A steep and unusual learning curve.* O'Reilly, via InfoQ (Ben Linders, October 2025): "A small number of developers find the jump from the linear, logical, mathematical world we are trained for to the lateral, imaginative techniques very difficult." He puts the effort to master it on a par with learning object-oriented programming — a real adoption barrier, not a detail.
- *Single-originator framework.* Vocabulary, method and evidence all trace to one author. That is normal for a young theory, but it means the usual cross-checking of a mature body of knowledge has not happened yet.
- *Emerging, but genuinely published.* Beyond the Leanpub book, the theory has a peer-reviewed trail in Elsevier's _Procedia Computer Science_: "An Introduction to Residuality Theory: Software Design Heuristics for Complex Systems" (170, 2020, 875–880), "The Philosophy of Residuality Theory" (2021) and "Residuality Theory, random simulation, and attractor networks" (2022), plus a 2024 Springer chapter, "Embracing Residuality Theory in Software Architecture to Address Uncertainty: Key Challenges and Strategies".

### Key proponents

Barry M. O'Reilly, founder of Black Tulip Technology; PhD research in complexity science and software engineering at The Open University. Book: "Residues: Time, Change, and Uncertainty in Software Architecture" (Leanpub, complete as of 2 June 2024).

Keywords: residuality, residues, stressors, contagion analysis, complexity science, uncertainty, software architecture, naive architecture
