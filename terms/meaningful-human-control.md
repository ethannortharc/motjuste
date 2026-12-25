---
id: mj-519v8rpp
slug: meaningful-human-control
name:
  zh: 有意义的人类控制（MHC）
  en: Meaningful Human Control (MHC)
type: methodology
domains:
  - business/strategy
definition:
  zh: 人对自主系统的高风险决策保有真正的控制权
  en: A principle that humans keep genuine, substantive control and accountability over autonomous systems making high-stakes decisions.
checklist:
  - id: p1
    zh: 实质性人类控制：人必须对做高风险决策的自主系统保有真正的控制，而非流于形式的“人在回路”监督
    en: 'Substantive human control: Humans must retain genuine, substantive control over autonomous systems making high-stakes decisions — not merely formulaic "human-in-the-loop" oversight'
  - id: p2
    zh: 态势感知：操作者需要掌握目标、环境、武器/系统行为和可预见后果的充分信息，才能做出明智判断
    en: 'Situational awareness: Human operators require adequate information about the target, context, weapon/system behavior, and foreseeable effects to make informed judgments'
  - id: p3
    zh: 问责链：负责评估信息和执行行动的人必须明确可识别并对结果负责；责任不能推给机器
    en: 'Accountability chain: whoever assesses the information and carries out the action must be identifiable and answer for the outcome; responsibility cannot be passed to the machine'
  - id: p4
    zh: 沙基五级模型：L1 人在每次攻击前审慎考虑；L2 程序推荐目标，由人选择；L3 程序选定目标，由人批准；L4 程序自行行动，人只有有限的否决权；L5 程序自行选择并攻击，没有人参与
    en: 'Sharkey''s five levels: L1 a human deliberates before every attack; L2 the program suggests targets and a human chooses; L3 the program selects and a human approves; L4 the program acts and a human has only a restricted veto; L5 the program selects and attacks without human involvement'
  - id: p5
    zh: 积极的人类行动：发起关键行动（尤其是使用武力）需要人明确授权，而非仅被动监控
    en: 'Positive human action: Initiating critical actions (especially use of force) requires affirmative human authorization, not merely passive monitoring'
  - id: p6
    zh: 可预测、可靠、透明的技术：自主系统须设计为可预测、可平稳降级且透明，才能实现有意义的控制
    en: 'Predictable, reliable, transparent technology: Autonomous systems must be designed for predictability, graceful degradation, and transparency to enable meaningful control'
  - id: p7
    zh: 及时干预：操作者必须保有及时干预、覆盖或中止的能力，而不只是预设约束
    en: 'Timely intervention: Human operators must retain the capability for timely intervention, override, or abort — not just pre-programmed constraints'
aliases:
  - text: Meaningful Human Control
    lang: en
    src: semantic-anchors
  - text: MHC
    lang: en
    src: semantic-anchors
  - text: Meaningful Human Control over Individual Attacks
    lang: en
    src: semantic-anchors
  - text: 人类实质控制
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 人在回路里真正说了算
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 自主武器人类控制
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: AI决策人工把关
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: real human oversight of autonomous systems
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: human control over autonomous weapons
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Meaningful Human Control (MHC): humans keep substantive control over high-stakes autonomous decisions, with adequate situational awareness, clear accountability, affirmative authorization of critical actions, and timely ability to intervene or abort.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用有意义的人类控制（Meaningful Human Control, MHC）：人对高风险自主决策保有实质控制，具备充分的态势感知、明确的问责、对关键行动的明确授权，以及及时干预或中止的能力。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - regulated-environment
    - cynefin-framework
    - luhmann-system-theory
    - simon-constructivism
    - systemic-consulting
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:meaningful-human-control
---

### Core concepts

- **Substantive human control:** Humans must retain genuine, substantive control over autonomous systems making high-stakes decisions — not merely formulaic "human-in-the-loop" oversight
- **Situational awareness:** Human operators require adequate information about the target, context, weapon/system behavior, and foreseeable effects to make informed judgments
- **Accountability chain:** Those responsible for assessing information and executing actions must be clearly identifiable and accountable for outcomes; accountability cannot be transferred to machines
- **Sharkey's five levels:** Operational framework for human supervisory control: (L1) human deliberates before attack → (L2) program suggests targets, human chooses → (L3) program selects, human approves → (L4) program acts, human has restricted veto → (L5) fully autonomous without human involvement
- **Positive human action:** Initiating critical actions (especially use of force) requires affirmative human authorization, not merely passive monitoring
- **Predictable, reliable, transparent technology:** Autonomous systems must be designed for predictability, graceful degradation, and transparency to enable meaningful control
- **Timely intervention:** Human operators must retain the capability for timely intervention, override, or abort — not just pre-programmed constraints

### When to use

- Designing or evaluating autonomous systems in high-stakes domains (weapons systems, medical AI, autonomous driving, critical infrastructure)
- Assessing whether human oversight of an AI system is genuinely effective or merely procedural
- Defining accountability chains for autonomous decision-making
- Requirements engineering for systems with autonomy in critical functions
- AI governance and ethics discussions in product management and policy
- Legal and compliance review of AI systems under emerging regulations (EU AI Act)

### When not to use

- Low-stakes automation decisions (content recommendations, spam filtering, routine data processing)
- As a substitute for domain-specific legal requirements (IHL, medical device regulation, data protection law)

### Key proponents

Article 36 (coined the term, 2013), Noel Sharkey (five-level framework, 2014), ICRC (endorsed MHC as legal/ethical requirement, 2018), UN CCW GGE (Guiding Principles, 2019), IEEE Global Initiative (Ethically Aligned Design, 2019)

Keywords: ethics, human-control, autonomy, weapons, ai-governance, accountability, human-rights
