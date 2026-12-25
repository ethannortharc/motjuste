---
id: mj-fzdj549f
slug: linddun
name:
  zh: LINDDUN（隐私威胁建模）
  en: LINDDUN
type: methodology
domains:
  - engineering/testing
definition:
  zh: 按七类隐私威胁分析系统的建模方法
  en: A privacy threat modeling methodology that analyzes systems against seven categories of privacy threat.
checklist:
  - id: p1
    zh: 可关联性：攻击者无需知道数据主体身份即可关联两个相关项（如数据、消息或操作）
    en: 'Linkability: Attacker can link two items of interest (e.g., data items, messages, or actions) without knowing the identity of the data subject'
  - id: p2
    zh: 可识别性：攻击者可通过相关项从一组数据主体中识别出某个主体
    en: 'Identifiability: Attacker can identify a data subject from a set of data subjects through items of interest'
  - id: p3
    zh: 不可否认性：数据主体无法否认其执行的操作或发送的消息，系统日志成为隐患
    en: 'Non-repudiation: Data subject cannot deny having performed an action or having sent a message; system logs become a liability'
  - id: p4
    zh: 可检测性：攻击者即使无法访问内容，也能推断数据或通信是否存在
    en: 'Detectability: Attacker can deduce the existence or absence of a data item or communication, even without access to its content'
  - id: p5
    zh: 信息泄露：未经数据主体同意向他方未授权暴露数据，是隐私角度的典型保密性破坏
    en: 'Disclosure of Information: Unauthorized exposure of data to a party without the data subject''s consent; classical confidentiality breach from a privacy perspective'
  - id: p6
    zh: 不知情：数据主体未被充分告知其个人数据的收集、处理、存储和共享，违反透明性原则
    en: 'Unawareness: Data subjects are not sufficiently informed about the collection, processing, storage, and sharing of their personal data; violates transparency principles'
  - id: p7
    zh: 不合规：系统不符合隐私法律、法规或组织隐私政策（如 GDPR、CCPA、HIPAA）
    en: 'Non-compliance: System does not comply with privacy legislation, regulations, or organizational privacy policies (e.g., GDPR, CCPA, HIPAA)'
confusables:
  - term: owasp-top-10
    boundary:
      zh: OWASP Top 10 列的是常见Web安全漏洞，不是隐私威胁建模框架
      en: OWASP Top 10 lists common web security risks, not a privacy threat modeling framework.
    src: ai-draft-claude-sonnet-5-5
  - term: owasp-asvs
    boundary:
      zh: OWASP ASVS 是应用安全验证标准清单，侧重安全控制而非隐私威胁分类
      en: OWASP ASVS is an application security verification standard focused on security controls, not privacy threat categories.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: LINDDUN Privacy Threat Modeling Framework
    lang: en
    src: semantic-anchors
  - text: LINDDUN GO
    lang: en
    src: semantic-anchors
  - text: Privacy Threat Modeling
    lang: en
    src: semantic-anchors
  - text: Privacy STRIDE
    lang: en
    src: semantic-anchors
  - text: 隐私威胁建模
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 隐私版STRIDE
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 七类隐私威胁分析
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 隐私风险分析法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: privacy version of STRIDE
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: privacy threat categories
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply LINDDUN privacy threat modeling: review the system for Linkability, Identifiability, Non-repudiation, Detectability, Disclosure of Information, Unawareness, and Non-compliance.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用 LINDDUN（隐私威胁建模）：逐项检查系统是否存在可关联性、可识别性、不可否认性、可检测性、信息泄露、不知情和不合规七类威胁。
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
upstream_key: semantic-anchors:linddun
---

### Core concepts

- **Linkability:** Attacker can link two items of interest (e.g., data items, messages, or actions) without knowing the identity of the data subject
- **Identifiability:** Attacker can identify a data subject from a set of data subjects through items of interest
- **Non-repudiation:** Data subject cannot deny having performed an action or having sent a message; system logs become a liability
- **Detectability:** Attacker can deduce the existence or absence of a data item or communication, even without access to its content
- **Disclosure of Information:** Unauthorized exposure of data to a party without the data subject's consent; classical confidentiality breach from a privacy perspective
- **Unawareness:** Data subjects are not sufficiently informed about the collection, processing, storage, and sharing of their personal data; violates transparency principles
- **Non-compliance:** System does not comply with privacy legislation, regulations, or organizational privacy policies (e.g., GDPR, CCPA, HIPAA)

### When to use

- Conducting privacy threat modeling during the design or architecture phase
- Performing privacy impact assessments (PIA) or data protection impact assessments (DPIA)
- Identifying privacy risks in systems that handle personal data
- Evaluating compliance with GDPR, CCPA, HIPAA, and other privacy regulations
- Integrating Privacy by Design into the software development lifecycle
- Training development teams on privacy engineering concepts

### Criticism and later changes

- Current LINDDUN (KU Leuven) is a family of three flavors — GO (33-card lightweight deck, 2024 redesign), PRO (systematic), and MAESTRO (most thorough) — built on a 2024-updated threat knowledge base where the "U" became "Unawareness & Unintervenability"

### Key proponents

Kim Wuyts, Riccardo Scandariato, Wouter Joosen (KU Leuven / DistriNet Research Group, published 2014)

Keywords: privacy, threat-modeling, privacy-engineering, GDPR, data-protection, threat-analysis, privacy-by-design
