---
id: mj-y0ncmdyd
slug: quality-attribute-scenario
name:
  zh: 质量属性场景
  en: Quality Attribute Scenario
type: methodology
domains:
  - engineering/architecture
  - product/requirements
definition:
  zh: 用六要素把模糊的质量要求写成可测试的具体场景
  en: A structured statement of a quality requirement in six parts, ending in a measurable response, that makes a vague quality goal testable.
checklist:
  - id: p1
    zh: 目的：把“系统要快”这类模糊目标变成具体可测试的陈述
    en: 'Purpose: Turn a vague quality goal ("the system must be fast") into a concrete, testable statement.'
  - id: p2
    zh: 六要素：每个场景由来源、刺激、制品、环境、响应和响应度量六部分描述
    en: 'Six parts: source, stimulus, artifact, environment, response and response measure'
  - id: p3
    zh: 响应度量：最关键的部分
    en: 'Response Measure: The decisive part.'
  - id: p4
    zh: 通用场景与具体场景：通用场景是质量属性的可复用模板，具体场景用实际数值为某个系统实例化
    en: 'General vs. Concrete Scenarios: A general scenario is a reusable template for a quality attribute; a concrete scenario instantiates it for one specific system with literal values.'
  - id: p5
    zh: 与质量属性的关系：场景让 ISO/IEC 25010 的各特性可操作，每个特性（性能效率、可靠性、安全性等）用一个或多个场景表达
    en: 'Relation to quality attributes: scenarios make the ISO/IEC 25010 characteristics usable, each one stated as one or more scenarios that can be tested'
confusables:
  - term: iso-25010
    boundary:
      zh: ISO/IEC 25010 是质量特性的分类模型，本身不给出可测试的场景
      en: ISO/IEC 25010 is a taxonomy of quality characteristics and does not itself give testable scenarios
    src: ai-draft-claude-sonnet-5-5
  - term: ears-requirements
    boundary:
      zh: EARS 用固定句式模板写需求，不要求来源、刺激、制品等六要素
      en: EARS writes requirements with fixed sentence templates and does not require source, stimulus, artifact and the other six parts
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Quality Scenario
    lang: en
    src: semantic-anchors
  - text: Six-Part Scenario
    lang: en
    src: semantic-anchors
  - text: 质量场景
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 六要素场景
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 非功能需求场景
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 可测试的质量需求写法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: testable non-functional requirement
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Write this quality requirement as a Quality Attribute Scenario with Source, Stimulus, Artifact, Environment, Response and a quantified Response Measure (e.g., latency at a percentile) so it can be tested.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请把这条质量要求写成质量属性场景（Quality Attribute Scenario），包含来源、刺激、制品、环境、响应，以及量化的响应度量（如某百分位延迟），使其可被测试。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - atam
    - arc42
    - iso-25010
    - ears-requirements
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:quality-attribute-scenario
---

### Core concepts

- **Purpose:** Turn a vague quality goal ("the system must be fast") into a concrete, testable statement. A scenario without a measurable response is a wish, not a requirement.
- **Six Parts:** Every scenario is specified through six elements: *Source* (the entity generating the stimulus), *Stimulus* (the condition arriving at the system), *Artifact* (the part of the system stimulated), *Environment* (the conditions under which it occurs — normal load, overload, startup, degraded mode), *Response* (the activity that results), *Response Measure* (the response quantified so the requirement is verifiable).
- **Response Measure:** The decisive part. Without a measure — a latency, a percentile, a throughput, a recovery time — a scenario cannot be tested and is not a requirement.
- **General vs. Concrete Scenarios:** A general scenario is a reusable template for a quality attribute; a concrete scenario instantiates it for one specific system with literal values.
- **Relation to Quality Attributes:** Scenarios make ISO/IEC 25010 characteristics operational — each characteristic (performance efficiency, reliability, security...) is expressed as one or more concrete scenarios.

### When to use

- Writing arc42 Chapter 10 quality requirements as testable statements rather than adjectives
- Building an ATAM utility tree, where each leaf is a prioritized concrete scenario
- Specifying non-functional requirements that QA must later verify
- Recovering quality requirements from a brownfield codebase — deriving the response measure from a literal threshold, timeout, or budget in the code

### Key proponents

Len Bass, Paul Clements, Rick Kazman ("Software Architecture in Practice", SEI / Carnegie Mellon University)

Keywords: quality attributes, quality requirements, scenarios, SEI, testable requirements, response measure
