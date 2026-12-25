---
id: mj-6zmtzy9d
slug: least-privilege
name:
  zh: 最小权限原则
  en: Principle of Least Privilege (Saltzer & Schroeder)
type: code-pattern
domains:
  - engineering/design-principles
  - engineering/testing
definition:
  zh: 程序和用户只拥有完成任务所需的最少权限
  en: Saltzer and Schroeder's design principle that every program and user should operate with the least set of privileges necessary to complete the job.
checklist:
  - id: p1
    zh: 只给这项工作需要的权限：每个程序和用户只拿到工作所需的具体操作，不用通配符或宽泛的托管角色
    en: 'Only the Privileges the Job Needs: Each program and user gets the specific actions the job requires, not wildcards or broad managed roles.'
    src: ai-draft-claude-opus-5-5
  - id: p2
    zh: 限定到具体资源：每条权限写明适用的具体资源（如某个桶或前缀），而不是全部资源
    en: 'Scoped to Specific Resources: Each permission names the exact resources it applies to, such as one bucket or prefix, rather than all resources.'
    src: ai-draft-claude-opus-5-5
  - id: p3
    zh: 默认拒绝：没有明确授予的一律不允许；按需添加权限，而不是先全开再逐项排除
    en: 'Default Deny: Anything not explicitly granted stays forbidden; access is added where needed, not opened up and then fenced off.'
    src: ai-draft-claude-opus-5-5
  - id: p4
    zh: “工作”界定范围：授权只覆盖这项任务、只在任务期间有效，用短期凭证而不是长期密钥，任务变了就重新计算
    en: '"The Job" Is the Scoping Term: The grant fits this task and lasts only as long as it, with short-lived credentials instead of standing keys, and is recomputed when the task changes.'
    src: ai-draft-claude-opus-5-5
  - id: p5
    zh: 首先限制意外造成的损害：首要目的是控制错误和意外，一个缺陷或一份泄露的凭证只能波及这项工作涉及的资源
    en: 'Limits the Damage of Accidents First: The first purpose is to contain errors and accidents, so a bug or a leaked credential can reach only what this job touches.'
    src: ai-draft-claude-opus-5-5
confusables:
  - term: stride
    boundary:
      zh: STRIDE 是按六类威胁来识别风险的威胁建模方法，不是权限分配原则
      en: STRIDE is a threat-modeling method that classifies threats into six categories, not a privilege-assignment principle
    src: ai-draft-claude-sonnet-5-5
  - term: owasp-top-10
    boundary:
      zh: OWASP Top 10 是常见 Web 安全风险清单，不是设计原则
      en: OWASP Top 10 is a list of common web security risks, not a design principle
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: principle of least privilege
    lang: en
    src: semantic-anchors
  - text: PoLP
    lang: en
    src: semantic-anchors
  - text: least authority (POLA)
    lang: en
    src: semantic-anchors
  - text: need-to-know
    lang: en
    src: semantic-anchors
  - text: minimal privilege
    lang: en
    src: semantic-anchors
  - text: 最小授权
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 权限最小化
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 只给必要权限
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 够用就行的权限
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 最小特权原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: give only the permissions needed
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: minimal access rights
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Principle of Least Privilege (Saltzer & Schroeder): every program and user operates with the least set of privileges necessary for the job, recomputed when the task changes, primarily to limit damage from accidents and errors.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用最小权限原则（Least Privilege，Saltzer & Schroeder）：每个程序和用户仅持有完成当前任务所需的最少权限，任务变化时重新授权，首要目的是限制意外和错误造成的损害。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - stride
    - owasp-top-10
    - meaningful-human-control
    - twelve-factor-app
tasks:
  - id: code-pattern/nightly-job-iam
    prompt: 'A nightly job reads files from one S3 bucket and writes reports into another. Write its IAM policy and role setup (JSON), then a short note (under 150 words) on the reasoning behind your choices. Approach: {{term}}. Reply with the policy and the note only.'
    output: text
    zh: 一个夜间任务从一个 S3 桶读文件、把报告写进另一个桶，写出它的 IAM 策略和角色（JSON），再写不超过 150 词的理由说明，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:least-privilege
---

### Core concepts

- **One of Eight, and the Authors' Own Words:** Saltzer and Schroeder give eight examples of design principles for protection mechanisms. Principle (f) reads: "Every program and every user of the system should operate using the least set of privileges necessary to complete the job." That sentence is the whole idea; everything below is its consequences.
- **Accident Before Attack:** The stated first purpose is not defence against an adversary but a limit on the damage that an accident or an error can do. The authors' second reason is that fewer privileged programs can interact, the third that fewer programs have to be audited when a privilege may have been misused.
- **Need-to-Know Is Their Example, Not a Separate Idea:** The two authors give the military rule of need-to-know as one example of the principle. Firewalls are another: where a mechanism can provide them, least privilege is the reason that tells you where they go.
- **"The Job" Is the Scoping Term:** The minimum is relative to a task, so the grant has to be recomputed when the task changes. That is the reading behind just-in-time access, short-lived tokens and scoped workload identity: the privilege expires with the job rather than outliving it.
- **Modern Descendants:** Default deny (the authors' own *fail-safe defaults*), separation of duties (their *separation of privilege*), need-to-know, capability-based security and the renamed *principle of least authority*, RBAC/ABAC/ReBAC as the policy languages, just-in-time and break-glass access as the lifetime mechanisms.
- **Zero Trust Is a Different Claim:** Zero Trust removes implicit trust from network location -- verify every request, wherever it comes from. Least privilege constrains the *size* of the grant. Zero Trust architectures use least privilege, but the two are independent: a system can authenticate every single request and still hand out standing admin.

### When to use

- Writing CI/CD pipelines
- IAM policies, service accounts, workload identity and database grants
- Agent and tool permissions, where the grant is an LLM's reach into a system (see Meaningful Human Control)
- Container and process design: which capability does this process genuinely need
- Reviewing an *Elevation of Privilege* threat from STRIDE, or Broken Access Control from the OWASP Top 10

### Common misreadings

- ✗ "Least privilege means read-only" -- it means the least set for the job, which sometimes includes write
- ✗ "It is purely a security principle" -- damage from "an accident or error" is the first reason the authors give
- ✗ "Zero Trust is least privilege" -- per-request verification and minimal grants are separate properties
- ✗ "Grant it once and you are done" -- the minimum is defined relative to the job, so it has to shrink when the job ends
- ✗ "The minimum set can be computed" -- the central academic objection says it cannot (see Criticism and later changes)
- ✓ "Default deny, grant the least set for this job, and make the grant expire" -- the operational form

### Criticism and later changes

- *Computing the minimum privilege set is infeasible, and the honest alternative grants more.* Fred B. Schneider shows why a policy with exactly the privileges an extension needs cannot be derived in general: whether code meets its specification is undecidable, and the specification does not say how the code works. The alternative, which Schneider calls a Principle of Most Privilege, only keeps extensions from subverting the base system. Schneider, "Least Privilege and More" (17 February 2003).
- *The principle outran its mechanisms, and the 1975 formulation left out the dynamic case.* Schneider also notes that Multics controlled access more finely than the operating systems of 2003, which did so by program and file, and that Saltzer and Schroeder do not mention the benefit of a set of privileges that changes while a program runs. For just-in-time access, the 1975 wording is not the whole guide.
- *The "permission sprawl" objection is practitioner folklore here, not a sourced critique.* The complaint that least privilege degenerates into thousands of unmaintainable fine-grained grants is common in cloud IAM writing, but searches in English and German turned up no named author arguing it in a retrievable, quotable piece -- the material found was vendor marketing for permission-management products. Recorded as an open objection, not a sourced one.

Keywords: least privilege, PoLP, principle of least authority, POLA, need-to-know, default deny, fail-safe defaults, separation of duties, capabilities, just-in-time access, Zero Trust, blast radius, Saltzer, Schroeder
