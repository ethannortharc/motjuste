---
id: mj-vgwp5fq2
slug: owasp-top-10
name:
  zh: OWASP Top 10（十大 Web 应用安全风险）
  en: OWASP Top 10
type: methodology
domains:
  - engineering/testing
definition:
  zh: OWASP 列出的十类最常见 Web 应用安全风险
  en: A ranked list of the ten most critical categories of web application security risk, published by OWASP.
checklist:
  - id: p1
    zh: A01 失效的访问控制：未能限制已认证用户可做的操作；最常见的 Web 应用风险
    en: 'A01 – Broken Access Control: Failure to enforce restrictions on what authenticated users can do; most prevalent web application risk'
  - id: p2
    zh: A02 加密失败：加密薄弱或缺失导致敏感数据暴露；以前称为“敏感数据泄露”
    en: 'A02 – Cryptographic Failures: Sensitive data exposed due to weak or absent encryption; previously called "Sensitive Data Exposure"'
  - id: p3
    zh: A03 注入：不可信数据作为命令或查询的一部分发给解释器（SQL、OS、LDAP 注入）
    en: 'A03 – Injection: Untrusted data sent to an interpreter as part of a command or query (SQL, OS, LDAP injection)'
  - id: p4
    zh: A04 不安全设计：设计和威胁建模有缺陷，导致安全控制缺失或无效
    en: 'A04 – Insecure Design: Missing or ineffective security controls resulting from flawed design and threat modeling'
  - id: p5
    zh: A05 安全配置错误：不安全的默认设置、配置不完整、开放的云存储、过于详细的错误信息
    en: 'A05 – Security Misconfiguration: Insecure default settings, incomplete configurations, open cloud storage, verbose error messages'
  - id: p6
    zh: A06 易受攻击和过时的组件：使用存在已知漏洞的库、框架等组件
    en: 'A06 – Vulnerable and Outdated Components: Use of components (libraries, frameworks) with known vulnerabilities'
  - id: p7
    zh: A07 身份识别和认证失败：认证、会话管理和凭据处理存在弱点
    en: 'A07 – Identification and Authentication Failures: Weaknesses in authentication, session management, and credential handling'
  - id: p8
    zh: A08 软件和数据完整性失败：代码和基础设施无法防范完整性破坏（如不安全的反序列化、CI/CD 篡改）
    en: 'A08 – Software and Data Integrity Failures: Code and infrastructure that does not protect against integrity violations (e.g., insecure deserialization, CI/CD tampering)'
confusables:
  - term: owasp-asvs
    boundary:
      zh: ASVS 是编号、分级、可逐条验证的安全要求，而非风险类别排名
      en: ASVS is a set of numbered, leveled, individually verifiable requirements rather than a ranking of risk categories.
    src: ai-draft-claude-sonnet-5-5
  - term: least-privilege
    boundary:
      zh: 最小权限是一条设计原则，只对应 Top 10 中访问控制类风险的防范思路
      en: Least privilege is a single design principle, relevant to only the access-control risk, not a list of risks.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: OWASP Top 10 Web Application Security Risks
    lang: en
    src: semantic-anchors
  - text: OWASP Top Ten
    lang: en
    src: semantic-anchors
  - text: Web Application Security Top 10
    lang: en
    src: semantic-anchors
  - text: 十大安全漏洞
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Web 十大漏洞
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: OWASP 十大风险
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 网站安全十大问题
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: top web security vulnerabilities
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: top ten web app risks
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Review the code against the OWASP Top 10 categories (A01 Broken Access Control through A08 Software and Data Integrity Failures and beyond). For each category, state whether it applies and cite the affected code.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请对照 OWASP Top 10（十大 Web 应用安全风险）各类别审查代码，从 A01 失效的访问控制到 A08 软件和数据完整性失败等。逐类说明是否适用，并指出受影响的代码。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - regulated-environment
    - iec-61508-sil-levels
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:owasp-top-10
---

### Core concepts

- **A01 – Broken Access Control:** Failure to enforce restrictions on what authenticated users can do; most prevalent web application risk
- **A02 – Cryptographic Failures:** Sensitive data exposed due to weak or absent encryption; previously called "Sensitive Data Exposure"
- **A03 – Injection:** Untrusted data sent to an interpreter as part of a command or query (SQL, OS, LDAP injection)
- **A04 – Insecure Design:** Missing or ineffective security controls resulting from flawed design and threat modeling
- **A05 – Security Misconfiguration:** Insecure default settings, incomplete configurations, open cloud storage, verbose error messages
- **A06 – Vulnerable and Outdated Components:** Use of components (libraries, frameworks) with known vulnerabilities
- **A07 – Identification and Authentication Failures:** Weaknesses in authentication, session management, and credential handling
- **A08 – Software and Data Integrity Failures:** Code and infrastructure that does not protect against integrity violations (e.g., insecure deserialization, CI/CD tampering)
- **A09 – Security Logging and Monitoring Failures:** Insufficient logging, detection, and response to breaches
- **A10 – Server-Side Request Forgery (SSRF):** Server fetches remote resources from attacker-controlled URLs without validation
- **Key Proponent:** OWASP Foundation (https://owasp.org/Top10/, first published 2003; the list above is the 2021 edition)

### When to use

- Performing security risk assessments on web applications
- Establishing secure coding guidelines and developer training programs
- Conducting threat modeling and security design reviews
- Prioritizing security findings during code reviews and penetration tests
- Defining acceptance criteria for security requirements
- Auditing third-party or open-source components for known vulnerabilities

### Criticism and later changes

- The list above is the *2021* edition. The current released edition is OWASP Top 10:2025 (RC November 2025, finalized around the turn of 2025/26): it adds *Software Supply Chain Failures* (A03) and *Mishandling of Exceptional Conditions* (A10), folds SSRF into Broken Access Control, and re-ranks several categories (what changed)
- Name the edition explicitly in prompts ("OWASP Top 10:2025" vs ":2021") — bare category IDs are ambiguous across editions: A03 means Injection in 2021 but Software Supply Chain Failures in 2025

Keywords: security, web-security, vulnerabilities, risk, appsec, owasp
