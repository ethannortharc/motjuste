---
id: mj-zg5pwvc2
slug: defense-in-depth
name:
  zh: 纵深防御
  en: Defense in Depth
type: methodology
domains:
  - engineering/architecture
  - engineering/testing
definition:
  zh: 用多层相互独立的防护，单层被攻破也不致失守
  en: A security strategy that stacks several independent protective layers so that the failure of one does not expose the system.
checklist:
  - id: p1
    zh: 独立、多样、假定失效：这三个条件决定一组控制措施是纵深防御还是简单堆砌
    en: 'Independence, Diversity, Assumed Failure: Three conditions decide whether a set of controls is defence in depth or just a pile.'
  - id: p2
    zh: 说不出提出者：这个想法来自军事上以空间换时间的防守，后来才用到信息安全
    en: 'Nobody Owns the Phrase: The idea comes from the military, where space is traded for time, and was later taken over into information security.'
  - id: p3
    zh: NSA 的表述不是层层叠盒子：信息保障需均衡关注人员、技术和运营三要素
    en: 'The NSA wording is not a stack of boxes: information assurance needs people, technology and operations in balance'
  - id: p4
    zh: 各层轻重不同：各信息保障组件的安全强度应随其保护对象的价值而定
    en: 'Layers are weighted, not uniform: how strong a component must be follows from the value of what it protects and the threat at that point'
  - id: p5
    zh: 检测与恢复也是一层：既然每层都可能失效，就必须有环节察觉
    en: 'Detection and Recovery Are Layers Too: If every layer may fail, something must notice.'
  - id: p6
    zh: 与最小权限的关系：最小权限限定攻破后攻击者能触及的范围，让单层失效可承受
    en: 'Relation to Least Privilege: least privilege is what makes a layer''s failure survivable -- it bounds what the attacker reaches after the breach.'
confusables:
  - term: least-privilege
    boundary:
      zh: 最小权限限制每个主体的权限范围，是单项措施；纵深防御是多层措施的组合策略
      en: Least privilege limits each actor's permissions, a single control; defense in depth is a strategy combining multiple layers.
    src: ai-draft-claude-sonnet-5-5
  - term: defensive-programming
    boundary:
      zh: 防御式编程关注代码内部对异常输入的处理，纵深防御关注多层独立的安全控制
      en: Defensive programming handles bad inputs inside code; defense in depth is about multiple independent security controls.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: layered security
    lang: en
    src: semantic-anchors
  - text: layered defense
    lang: en
    src: semantic-anchors
  - text: the castle model
    lang: en
    src: semantic-anchors
  - text: defence in depth
    lang: en
    src: semantic-anchors
  - text: 分层防御
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 多层安全防护
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 多道防线
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 城堡式防御
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 层层设防
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: multiple layers of protection
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Defense in Depth: use multiple independent, diverse layers of control, design each assuming the previous layer has been breached, and include detection and recovery as layers, not just prevention.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用纵深防御（Defense in Depth）：采用多层相互独立、手段各异的控制，每层都假定前一层已被攻破，并把检测与恢复也作为一层，而不只做预防。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - stride
    - owasp-top-10
    - fmea
    - poka-yoke
    - least-privilege
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:defense-in-depth
---

### Core concepts

- **Independence, Diversity, Assumed Failure:** Three conditions decide whether a set of controls is defence in depth or just a pile. *Independence*: a layer must not fail for the same reason as its neighbour. *Diversity*: different mechanisms, so one exploit does not pass through all of them. *Assumed failure*: every layer is designed on the premise that the one in front of it has already been breached. A set of correlated controls -- same vendor, same parser, same identity provider, same misconfiguration -- is one layer wearing several names. The name alone does not say this, so state it.
- **Nobody Owns the Phrase:** No single author can be named for it. The concept is military doctrine -- trade space for time, make the attacker spend resources rather than stopping them at a single line -- adapted to information security. The NSA paper is the citable information-assurance formulation; the safety-engineering counterpart is James Reason's Swiss cheese model of accident causation, where the holes in individual layers only matter when they line up.
- **The NSA Formulation Is Not a Stack of Boxes:** The paper's organising claim is that information assurance "requires a balanced focus on three primary elements: People, Technology and Operations" -- so training, policy and incident response are layers in the same sense as a firewall. Its first recommended principle is "Defense in Multiple Places", on the reasoning that insiders as well as outsiders can attack from several points. It calls itself a "best practices" strategy that balances protection against cost, performance and operations.
- **Layers Are Weighted, Not Uniform:** The same paper asks for the strength of each component to follow from the value of what it protects and the threat at that point, and gives the example that stronger mechanisms often do more good at the network boundary than on the user's desktop. Defence in depth is therefore a budgeting argument, not an instruction to harden everything equally.
- **Detection and Recovery Are Layers Too:** If every layer may fail, something must notice. Monitoring, alerting, incident response and backups belong in the decomposition, not as an afterthought to prevention.
- **Relation to Least Privilege:** Least privilege is what makes a layer's failure survivable -- it bounds what the attacker reaches after the breach. Defence in depth is the arrangement; least privilege sizes each compartment.

### Where it comes from

The idea is military and was taken over by information security. For information assurance the usual reference is a paper of the NSA, _Defense in Depth: A practical strategy for achieving Information Assurance in today's highly networked environments_.

### When to use

- Designing a control set for a single risky operation -- file upload, document rendering, deserialisation, arbitrary code execution
- Reviewing a security design for correlated failure: which two layers die to the same bug
- Sandboxing and isolation decisions, where the question is what the next layer assumes
- Bridging security and safety thinking next to FMEA and poka-yoke
- After a STRIDE threat model, to decide how many independent controls each high-rated threat gets

### Common misreadings

- ✗ "More controls means more depth" -- correlated controls are one layer; the count is of *independent* failures required, not of products
- ✗ "Defence in depth is about the network perimeter" -- the NSA formulation puts People and Operations alongside Technology
- ✗ "It is only prevention" -- detection, response and recovery are layers
- ✗ "Zero Trust replaced it" -- Zero Trust removes trust in network location; it does not say how many independent controls a given operation needs
- ✓ "Name each layer, say what it catches when the previous one fails, and show the two are not correlated" -- the form that makes the term mean something

### Criticism and later changes

- *The sharpest charge is that the strategy, as practised, fails against an adversary who cannot be removed.* Prescott Small argues from the breaches of RSA, HBGary and others that defence in depth as it is practised cannot be sustained and leaves an organisation more vulnerable, and proposes a posture called Sustained Cyber-Siege Defense. The paper attacks the practice, not the principle. Small, "Defense in Depth: An Impractical Strategy for a Cyber World" (SANS Institute, 20 February 2012).
- *Read as a shopping list, it produces the opposite of security.* Armin Recha calls this the central error of many security strategies. Every component is there on paper, but nobody can classify an attack and answer it in a controlled way, so the security is deceptive. Recha, "Defense in Depth: Integration statt Einkaufsliste für Resilienz", _Security-Insider_ (8 April 2026). Recha is a regional vice president at Fastly, so read it as a vendor's argument too.
- *The staffing cost is the practical objection.* Jochen Koehler argues that the strategy, as practised, is out of reach for most organisations: without massive staffing very few can run it successfully, and more tools do not automatically mean more security. Koehler, "Defense in depth: Klingt gut, aber ist es das auch?", _iavcworld_ (21 November 2023). Koehler is VP EMEA Sales at Ontinue; same caveat.
- *The NSA paper is gone from its old address, and it carries no date.* The link at nsa.gov is dead; the Internet Archive has the five pages in a snapshot of 11 April 2016. "Around 2000", the year usually given, is a secondary claim, because the document prints no date, version or revision.

Keywords: defense in depth, defence in depth, layered security, layered defense, independent layers, diversity of defense, assume breach, Swiss cheese model, blast radius, compartmentalization, people technology operations
