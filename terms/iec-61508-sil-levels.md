---
id: mj-g0k91ach
slug: iec-61508-sil-levels
name:
  zh: IEC 61508 SIL 等级（安全完整性等级）
  en: IEC 61508 SIL Levels
type: methodology
domains:
  - engineering/testing
definition:
  zh: 按风险降低程度划分的四级功能安全等级
  en: A four-level classification from IEC 61508 grading safety functions by required risk reduction, measured by probability of failure on demand.
checklist:
  - id: p1
    zh: 恰好四个离散等级，SIL 1 至 SIL 4,SIL 4 最高
    en: Exactly four discrete levels, SIL 1 to SIL 4, with SIL 4 the highest
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每个等级针对安全功能，而非整个产品或人员
    en: Each level applies to a safety function, not to a whole product or person
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 等级由所需风险降低量定义，以(低要求模式下的)按需失效概率表示
    en: Levels are defined by required risk reduction, expressed as probability of failure on demand (low-demand mode)
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 每升一级失效概率约降低十倍
    en: Each step up corresponds to roughly a tenfold lower failure probability
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 等级来自危害与风险分析，并需由硬件和系统性措施满足
    en: Level is derived from hazard and risk analysis, then must be met by hardware and systematic measures
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: fmea
    boundary:
      zh: FMEA 是自下而上列出部件失效及其影响的分析方法，不是安全等级划分
      en: FMEA is a bottom-up analysis of component failures and effects, not a safety level scale.
    src: ai-draft-claude-sonnet-5-5
  - term: misra-c
    boundary:
      zh: MISRA C 是 C 语言安全编码规范，不是风险等级体系
      en: MISRA C is a safe C coding standard, not a risk level scheme.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: IEC 61508 Safety Integrity Levels
    lang: en
    src: semantic-anchors
  - text: Functional Safety Levels
    lang: en
    src: semantic-anchors
  - text: SIL Classification
    lang: en
    src: semantic-anchors
  - text: 功能安全等级
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: SIL等级
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 安全完整性等级
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 四级安全等级
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: SIL 1 to SIL 4
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Classify each safety function by IEC 61508 SIL level (SIL 1 to SIL 4), derived from hazard analysis and risk assessment, with target PFD ranges and lifecycle requirements.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 按 IEC 61508 SIL 等级（SIL 1 至 SIL 4）划分每个安全功能，等级由危害分析和风险评估确定，并给出目标 PFD 范围及生命周期要求。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - testing-pyramid
    - mutation-testing
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:iec-61508-sil-levels
---

### Core concepts

- **Four Safety Integrity Levels:**
  - **SIL 1 (lowest):** 10⁻² ≤ PFD < 10⁻¹ (tolerable risk reduction)
  - **SIL 2:** 10⁻³ ≤ PFD < 10⁻² (moderate risk reduction)
  - **SIL 3:** 10⁻⁴ ≤ PFD < 10⁻³ (substantial risk reduction)
  - **SIL 4 (highest):** 10⁻⁵ ≤ PFD < 10⁻⁴ (maximum risk reduction)
- **Risk-based classification:** SIL level determined by hazard analysis and risk assessment
- **Safety lifecycle:** Systematic approach from concept to decommissioning
- **Hardware requirements:** Architectural constraints and systematic capability
- **Software requirements:** Development methods, verification, and validation techniques
- **Probability of Failure on Demand (PFD):** Key metric for safety function reliability
- **Safety instrumented systems (SIS):** Protection layers implementing safety functions
- **Verification and validation:** Independent assessment of safety claims
- **Systematic failures:** Focus on preventing design and specification errors
- **Random hardware failures:** Statistical analysis and fault tolerance
- **Key Standard:** IEC 61508 "Functional Safety of Electrical/Electronic/Programmable Electronic Safety-related Systems" (first edition 1998, second edition 2010)

### When to use

- Developing safety-critical embedded systems
- Assessing risk in industrial automation and control systems
- Certifying safety instrumented systems
- Designing fail-safe mechanisms and redundancy
- Establishing software development processes for safety applications
- Conducting hazard and operability (HAZOP) studies
- Implementing functional safety management systems

### Criticism and later changes

- Edition 2 (2010) has been the published standard for more than 15 years; the SIL tables and lifecycle phases described here are from it
- Edition 3 was in final approval in mid-2026, with publication forecast for around October 2026. It adds cybersecurity alignment with IEC 62443 and guidance on AI/ML in safety functions — check the IEC webstore for the edition in force

Keywords: safety, functional-safety, SIL, standards, certification, risk-assessment
