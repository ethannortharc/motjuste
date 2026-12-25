---
id: mj-2kw0z2ed
slug: policy-as-code
name:
  zh: 策略即代码 (PaC)
  en: Policy as Code (PaC)
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 把规则和策略写成机器能读的文件，从而可以管理版本、测试并自动执行
  en: Writing rules and policies as machine-readable files that can be versioned, tested and enforced automatically.
checklist:
  - id: p1
    zh: 策略以机器可读的文件定义，而不只是写在给人看的文档里
    en: Policies are defined in machine-readable files rather than only in human-readable documents
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 策略文件可由工具自动处理
    en: Policy files can be processed automatically by tools
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 应用和基础设施自动对照策略检查，而非人工审查
    en: Applications and infrastructure are checked against the policies automatically, not by manual review
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 检查可重复，结果一致
    en: Checks are repeatable and give consistent results
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 策略可被执行，例如禁止源码存密钥、禁止超级用户运行容器
    en: Example policies are enforceable, e.g. no secrets in source code or no superuser containers
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: docs-as-code
    boundary:
      zh: 文档即代码是用代码工作流管理文档，而不是把策略写成可执行的机器规则
      en: Docs-as-Code manages documentation with code workflows, rather than expressing policies as machine-enforceable rules
    src: ai-draft-claude-sonnet-5-5
  - term: least-privilege
    boundary:
      zh: 最小权限是一条具体的安全原则，可以被写成策略，但本身不是把策略代码化的做法
      en: Least privilege is a specific security principle that can be encoded as a policy, not the practice of codifying policies
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 把规章写成代码
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 自动合规检查
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 策略代码化
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 用代码管规则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: compliance rules as code
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: automated policy enforcement
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Policy as Code (PaC): define the policies as machine-readable files kept in version control, and check applications and infrastructure against them automatically, instead of relying on manual review of policy documents.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用策略即代码（Policy as Code）：把策略定义为机器可读的文件并放入版本控制，用工具自动对照检查应用和基础设施，而不是靠人工对照策略文档审查。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:policy-as-code
---

Policy as Code is the practice of storing the definition of policies as one or more files in machine-readable and processable form. This replaces the traditional model where policies are documented in human-readable form in separate documents.

### Problem it addresses

Building applications and infrastructures are often constrained by many policies that an organization defines, e.g. security policies that forbid storing secrets in source code, running a container with superuser permissions, or storing some data outside a specific geo region. It is very labor-intensive and error-prone for developers and reviewers to manually check applications and infrastructure against documented policies. Manual processes cannot meet the responsiveness and scale requirements of cloud native applications.

### How it helps

Describing policies through code enables repeatability and reduces errors (unlike when done manually). Another advantage of Policy as Code is that code can be managed by a version control system like Git. Git creates a change log history which is particularly helpful when something does not work as expected. It allows the user to determine who made the change and revert back to a previous version.
