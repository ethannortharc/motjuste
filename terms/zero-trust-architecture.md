---
id: mj-rttjh6sw
slug: zero-trust-architecture
name:
  zh: 零信任架构
  en: Zero Trust Architecture
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 默认不信任任何用户、设备和网络位置，每次请求都要验证的安全设计
  en: A security design that trusts no user, device or network by default and verifies every request explicitly.
checklist:
  - id: p1
    zh: 遵循“永不信任，始终验证”的原则
    en: Follows the principle "never trust, always verify".
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 组件在与其他组件通信前必须先验证自身身份
    en: Components must verify themselves before communicating with other components.
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 身处网络边界之内并不自动获得信任
    en: Being inside the network perimeter grants no automatic trust.
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 每次通信都要验证，而不只是在网络边界验证
    en: Verification happens for every communication, not only at the network edge.
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: layered-architecture-pattern
    boundary:
      zh: 分层架构是按职责把应用代码分成若干层，讨论的是代码组织而非通信信任
      en: Layered Architecture organizes application code into responsibility layers; it concerns code structure, not communication trust.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 永不信任始终验证
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 内网也不信任
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 零信任
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不信内网的安全架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: never trust always verify
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: no trusted internal network
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: zero trust security
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply zero trust architecture: never trust, always verify. Every component must authenticate itself before communicating, even inside the network perimeter.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用零信任架构（Zero Trust Architecture）：永不信任，始终验证。即使在网络边界之内，每个组件通信前也必须先完成身份验证。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:zero-trust-architecture
---

Zero trust architecture prescribes to an approach to the design and implementation of IT systems where trust is completely removed. The core principle being "never trust, always verify", devices or systems themselves, whilst communicating to other components of a system, always verify themselves before doing so. In many networks today, within the corporate network, systems and devices inside may freely communicate with each other as they are within the trusted boundary of the corporate network perimeter. Zero trust architecture takes the opposite approach where although inside the network perimeter, components within the system first have to pass verification before any communication is made.

### Problem it addresses

With the traditional trust based approach where systems and devices that exist within a corporate network perimeter, the assumption is that because there is trust, there is no problem. Zero trust architecture however, recognises that trust is a vulnerability. In the event where an attacker has gained access to a trusted device, depending on the level of trust and access that has been given to that device, the system is now vulnerable to attack as the attacker is within the "trusted" network perimeter and is able to move laterally throughout the system. In a zero trust architecture, trust is removed, therefore reducing the attack surface as an attacker is now forced to verify before going any further throughout the system.

### How it helps

Adopting a zero trust architecture brings the principal benefit of increased security with a reduction in the attack surface. Removing trust from your corporate system now increases the number and strength of security gates that an attacker has to go through to gain access to other areas of the system.
