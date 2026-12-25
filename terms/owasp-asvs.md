---
id: mj-6gyb9gav
slug: owasp-asvs
name:
  zh: OWASP ASVS（应用安全验证标准）
  en: OWASP ASVS (Application Security Verification Standard)
type: methodology
domains:
  - engineering/testing
definition:
  zh: 把应用安全要求编号并分级、可逐条验证的标准
  en: A standard of numbered, individually testable application security requirements, organised by chapter and graded into three verification levels.
checklist:
  - id: p1
    zh: 重在要求而非意识：Top 10 只对风险类别排序，ASVS 则给出可通过或不通过的具体要求
    en: 'Requirements, not awareness: the Top 10 ranks categories of risk; ASVS states what an application must do, each point with a pass or a fail'
  - id: p2
    zh: 分三个级别且必须选一个：L1 是最低基线，L2 面向处理敏感数据的应用，L3 面向银行、医疗等高保障系统
    en: 'Three Levels, and You Have to Pick One: L1 is the minimum baseline, L2 is the level intended for applications handling sensitive data, L3 is for high-assurance systems such as banking or healthcare.'
  - id: p3
    zh: 编号要求是核心机制：要求按“章.节.条”编号，渗透测试发现、待办项和测试用例都能指向同一编号
    en: 'Numbered Requirements Are the Mechanism: Requirements carry IDs in a chapter.section.requirement scheme, so a pentest finding, a backlog item and a test case can all point at the same string.'
  - id: p4
    zh: 按章节拆分：认证、会话管理、访问控制、校验与编码、密码学、错误处理与日志、数据保护、通信等
    en: 'Chapters divide the subject: authentication, session management, access control, validation and encoding, cryptography, error handling and logging, data protection, communications and more'
  - id: p5
    zh: 要写明版本，因为编号会变：v5.0.0 重组了章节并重新编号
    en: 'Name the Version, Because the IDs Moved: v5.0.0 reorganised the chapters and renumbered requirements.'
  - id: p6
    zh: 核心动作是验证：ASVS 不仅写给开发者，也写给检查者
    en: 'Verification Is the Verb: ASVS is written for the person checking, not only for the person building.'
confusables:
  - term: owasp-top-10
    boundary:
      zh: OWASP Top 10 是按风险类别排序的意识清单，不是可逐条通过或失败的编号要求
      en: OWASP Top 10 is an awareness list of ranked risk categories, not numbered pass/fail requirements.
    src: ai-draft-claude-sonnet-5-5
  - term: stride
    boundary:
      zh: STRIDE 是用于识别威胁的建模方法，不是验证要求的标准
      en: STRIDE is a threat-modeling method for finding threats, not a standard of verifiable requirements.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: OWASP Application Security Verification Standard
    lang: en
    src: semantic-anchors
  - text: ASVS
    lang: en
    src: semantic-anchors
  - text: 应用安全验证标准
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 安全验证清单
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 安全要求分级清单
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: ASVS 二级
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: application security checklist with levels
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: numbered security requirements
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Verify the application against OWASP ASVS, naming the version and level (e.g. ASVS 5.0 L2). Cite each finding by its chapter.section.requirement ID and mark every requirement as pass or fail.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请按 OWASP ASVS（应用安全验证标准）验证该应用，并写明版本和级别（如 ASVS 5.0 L2）。每个发现都引用“章.节.条”编号，并将每条要求标为通过或不通过。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - owasp-top-10
    - stride
    - linddun
    - regulated-environment
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:owasp-asvs
---

### Core concepts

- **Requirements, Not Awareness:** The Top 10 ranks *categories of risk* so that people know what to worry about. ASVS states what a given application must *do*, as individually numbered, individually testable requirements. Name the OWASP Top 10 and you get a list of concerns; name ASVS and you get controls somebody can pass or fail. The two do different jobs, which is why the catalog keeps both.
- **Three Levels, and You Have to Pick One:** L1 is the minimum baseline, L2 is the level intended for applications handling sensitive data, L3 is for high-assurance systems such as banking or healthcare. "Apply ASVS" is therefore an underspecified instruction -- the work at L1 and at L3 differs by an order of magnitude. Say *ASVS L2*.
- **Numbered Requirements Are the Mechanism:** Requirements carry IDs in a chapter.section.requirement scheme, so a pentest finding, a backlog item and a test case can all point at the same string. That traceability spine, not the prose, is what ASVS adds over a generic review.
- **Chapters Are the Decomposition:** Authentication, session management, access control, validation and encoding, cryptography, error handling and logging, data protection, communications, configuration, business logic, file handling, APIs. The chapter list is the reason an ASVS review covers the unglamorous half of application security instead of stopping at injection.
- **Name the Version, Because the IDs Moved:** v5.0.0 reorganised the chapters and renumbered requirements. A V2.1.1 quoted from v4.0.3 does not denote the same requirement under v5.0. Any prompt or document that cites IDs has to say which version it cites.
- **Verification Is the Verb:** ASVS is written for the person checking, not only for the person building. Requirements are phrased "Verify that…", so the standard reads as a test plan and can be handed to QA rather than only to a pentester.

### When to use

- Preparing or running a security review that needs a defined scope and a pass/fail outcome
- Turning "make it secure" into a backlog -- requirement IDs are estimable work items
- Writing security acceptance criteria a QA engineer can execute
- Procurement and audit, where a named level and version is a contractual statement, as in regulated environments
- As the requirement layer under a threat model: STRIDE or LINDDUN names the threat, ASVS supplies the control to verify

### Common misreadings

- ✗ "ASVS is the long version of the Top 10" -- different artefacts: one is an awareness ranking, the other a requirement catalogue with levels and IDs
- ✗ "Apply ASVS" -- incomplete; without a level the instruction has no scope
- ✗ "A requirement ID identifies a requirement forever" -- v5.0 renumbered, so an ID without a version is ambiguous
- ✗ "Level 1 can be verified entirely from the outside" -- disputed inside the project itself (see Criticism and later changes)
- ✓ "Verify against ASVS L2, v5.0.0, and report each requirement with pass, fail or not applicable" -- the form that actually produces a checklist

### Criticism and later changes

- *The claim that Level 1 is black-box testable is contested inside the project.* Version 4.0.3 says that Level 1 can be checked by tools, or by hand without the source code. Kevin W. Wall answers that most of its requirements on validation, sanitisation and encoding cannot reasonably be tested that way, and calls the claim over-promising. Wall, OWASP/ASVS discussion #1651 (6 June 2023).
- *Part of the standard may not apply, and deciding which part is work of its own.* Mateusz Gołąbek took an existing product through Level 2 of version 4.0.3: 267 requirements, 80 of them judged not applicable, and careful review and research to find out which. Gołąbek, "Implementing OWASP ASVS", SoftwareMill (3 February 2025).
- *The "checkbox security" objection has no citable owner.* The charge that verification standards invite tick-the-box compliance is repeated widely in vendor and consultancy writing, but searches in English and German produced no named author making it against ASVS specifically in a retrievable piece. It is recorded here as an open objection, not a sourced one.

Keywords: OWASP ASVS, Application Security Verification Standard, ASVS L1, ASVS L2, ASVS L3, verification level, security requirements, requirement ID, application security, security review, pass/fail checklist
