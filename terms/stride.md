---
id: mj-eb6vay8f
slug: stride
name:
  zh: STRIDE（威胁建模）
  en: STRIDE Threat Model
type: methodology
domains:
  - engineering/testing
definition:
  zh: 按六类威胁逐项排查系统安全风险的建模方法
  en: 'A threat modeling method that examines a system for six threat categories: spoofing, tampering, repudiation, information disclosure, denial of service, and elevation of privilege.'
checklist:
  - id: p1
    zh: 仿冒：冒充其他用户、进程或系统以获得未授权访问；用强身份认证缓解
    en: 'Spoofing: Impersonating another user, process, or system to gain unauthorized access; mitigated by strong authentication'
  - id: p2
    zh: 篡改：未经授权修改传输中或存储中的数据；用完整性控制、数字签名和访问控制缓解
    en: 'Tampering: Unauthorized modification of data in transit or at rest; mitigated by integrity controls, digital signatures, and access controls'
  - id: p3
    zh: 抵赖：否认自己做过某操作；用审计日志和不可抵赖机制缓解
    en: 'Repudiation: Denying that an action was performed when it actually was; mitigated by audit logging and non-repudiation mechanisms'
  - id: p4
    zh: 信息泄露：敏感数据暴露给未授权方；用加密、访问控制和数据最小化缓解
    en: 'Information Disclosure: Exposing sensitive data to unauthorized parties; mitigated by encryption, access control, and data minimization'
  - id: p5
    zh: 拒绝服务：让合法用户无法使用或使用变差；用限流、冗余和韧性设计缓解
    en: 'Denial of Service: Disrupting or degrading availability of a system or service for legitimate users; mitigated by rate limiting, redundancy, and resilience'
  - id: p6
    zh: 权限提升：获得超出合法授权的能力或权限；用最小权限原则和授权检查缓解
    en: 'Elevation of Privilege: Gaining capabilities or permissions beyond what is legitimately authorized; mitigated by the principle of least privilege and authorization checks'
confusables:
  - term: linddun
    boundary:
      zh: LINDDUN 针对隐私威胁分七类，STRIDE 针对安全威胁
      en: LINDDUN is a privacy threat model with seven categories, whereas STRIDE targets security threats.
    src: ai-draft-claude-sonnet-5-5
  - term: owasp-top-10
    boundary:
      zh: OWASP Top 10 是按严重程度排序的 Web 风险清单，不是建模方法
      en: OWASP Top 10 is a ranked list of web risks, not a modeling method.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: STRIDE Threat Modeling Framework
    lang: en
    src: semantic-anchors
  - text: Microsoft STRIDE
    lang: en
    src: semantic-anchors
  - text: 六类威胁分析法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 微软威胁建模
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 仿冒篡改抵赖那套
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 安全威胁分类法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: six threat categories model
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Microsoft threat modeling
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply a STRIDE threat model: for each component and data flow, check Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, and Elevation of Privilege, and list a mitigation for each.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 STRIDE 威胁模型（STRIDE Threat Model）：对每个组件和数据流逐项检查仿冒、篡改、抵赖、信息泄露、拒绝服务和权限提升，并为每项给出缓解措施。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - owasp-top-10
    - regulated-environment
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:stride
---

### Core concepts

- **Spoofing:** Impersonating another user, process, or system to gain unauthorized access; mitigated by strong authentication
- **Tampering:** Unauthorized modification of data in transit or at rest; mitigated by integrity controls, digital signatures, and access controls
- **Repudiation:** Denying that an action was performed when it actually was; mitigated by audit logging and non-repudiation mechanisms
- **Information Disclosure:** Exposing sensitive data to unauthorized parties; mitigated by encryption, access control, and data minimization
- **Denial of Service:** Disrupting or degrading availability of a system or service for legitimate users; mitigated by rate limiting, redundancy, and resilience
- **Elevation of Privilege:** Gaining capabilities or permissions beyond what is legitimately authorized; mitigated by the principle of least privilege and authorization checks

### When to use

- Performing structured threat modeling during software design and architecture reviews
- Identifying and categorizing potential threats in security assessments
- Training developers to think adversarially about system security
- Prioritizing security controls and mitigations during system design
- Conducting security design reviews and red-team exercises
- Establishing a shared vocabulary for discussing security threats across teams

### Key proponents

Loren Kohnfelder and Praerit Garg (Microsoft, 1999); popularized by Adam Shostack ("Threat Modeling: Designing for Security", 2014)

Keywords: security, threat-modeling, appsec, risk, threats
