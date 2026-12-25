---
id: mj-e7sahb01
slug: site-reliability-engineering
name:
  zh: 网站可靠性工程（SRE）
  en: Site Reliability Engineering
type: methodology
domains:
  - engineering/workflow
  - infrastructure/cloud-native
definition:
  zh: 用软件工程的方法做运维，让大型系统保持可靠
  en: A discipline that applies software engineering practices to operations problems in order to keep large systems reliable.
checklist:
  - id: p1
    zh: 把运维当软件问题：用软件工程方法做运维工作，而不是手工管理
    en: 'Operations as a software problem: Apply software engineering to operations work instead of manual administration.'
  - id: p2
    zh: SLI / SLO / SLA：服务水平指标衡量行为，目标设定内部指标，协议是对外承诺
    en: 'SLI / SLO / SLA: Service Level Indicators measure behavior; Objectives set internal targets; Agreements are external commitments.'
  - id: p3
    zh: 错误预算：100% 可靠不是正确目标，允许的不可靠部分（1 − SLO）是用于功能迭代速度和风险的预算
    en: 'Error budget: 100% reliability is the wrong target; the allowed unreliability (1 − SLO) is a budget spent on feature velocity and risk.'
  - id: p4
    zh: 拥抱风险：可靠性要与变更的成本和速度权衡，而非盲目最大化
    en: 'Embrace risk: Reliability is balanced against the cost and speed of change, not maximized blindly.'
  - id: p5
    zh: 消除琐事：减少重复、手工、可自动化的运维工作，将运维负载限制在约 50% 以保护工程时间
    en: 'Eliminate toil: Reduce repetitive, manual, automatable operational work; cap operational load (~50%) to protect engineering time.'
  - id: p6
    zh: 无责复盘：通过分析系统和流程从事故中学习，而不是追责
    en: 'Blameless postmortems: Learn from incidents by analyzing systems and processes rather than assigning blame.'
  - id: p7
    zh: 监控与可观测性：衡量四个黄金信号——延迟、流量、错误、饱和度
    en: 'Monitoring & observability: Measure the four golden signals — latency, traffic, errors, saturation.'
  - id: p8
    zh: 发布与容量工程：自动化上线、发布和容量规划，使变更安全且可重复
    en: 'Release & capacity engineering: Automate launches, rollouts, and capacity planning to make change safe and repeatable.'
confusables:
  - term: reliability
    boundary:
      zh: 可靠性是系统在故障下仍能正常响应的特性，而 SRE 是保障它的工程方法与岗位
      en: Reliability is the property of a system coping with failure; SRE is the engineering discipline for achieving it
    src: ai-draft-claude-sonnet-5-5
  - term: platform-engineering
    boundary:
      zh: 平台工程侧重构建供开发者自助使用的工具与平台，而不是以 SLO 和错误预算管理可靠性
      en: Platform engineering builds self-service tools and platforms for developers rather than managing reliability via SLOs and error budgets
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Site Reliability Engineering (SRE)
    lang: en
    src: semantic-anchors
  - text: Operations as a software problem
    lang: en
    src: semantic-anchors
  - text: Google SRE
    lang: en
    src: semantic-anchors
  - text: 谷歌那套运维方法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 用写代码的方式做运维
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 错误预算那套方法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 站点可靠性工程
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: operations as software engineering
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: error budget approach
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Site Reliability Engineering (SRE): treat operations as a software problem, define SLIs/SLOs with an error budget, automate away toil, and run blameless postmortems. Monitor the four golden signals: latency, traffic, errors, saturation.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请应用网站可靠性工程（SRE）：把运维当作软件问题，定义 SLI/SLO 并设立错误预算，自动化消除琐事，开展无责复盘。监控四个黄金信号：延迟、流量、错误、饱和度。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - five-whys
    - spc
    - control-chart-shewhart
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-opus-5-6
  name.zh: cncf-glossary
upstream_key: semantic-anchors:site-reliability-engineering
---

### Core concepts

- **Operations as a software problem:** Apply software engineering to operations work instead of manual administration.
- **SLI / SLO / SLA:** Service Level Indicators measure behavior; Objectives set internal targets; Agreements are external commitments.
- **Error budget:** 100% reliability is the wrong target; the allowed unreliability (1 − SLO) is a budget spent on feature velocity and risk.
- **Embrace risk:** Reliability is balanced against the cost and speed of change, not maximized blindly.
- **Eliminate toil:** Reduce repetitive, manual, automatable operational work; cap operational load (~50%) to protect engineering time.
- **Blameless postmortems:** Learn from incidents by analyzing systems and processes rather than assigning blame.
- **Monitoring & observability:** Measure the four golden signals — latency, traffic, errors, saturation.
- **Release & capacity engineering:** Automate launches, rollouts, and capacity planning to make change safe and repeatable.

### When to use

- Operating production services where reliability must be measured and managed
- Defining SLOs and error budgets to balance reliability against feature velocity
- Establishing on-call, incident response, and blameless postmortem practices
- Reducing operational toil through automation
- Distinguishing reliability ownership from generic DevOps culture

### Criticism and later changes

- What moved since the books is the organisational frame: SRE practice increasingly converges with platform engineering, with reliability capabilities embedded into internal platforms rather than delivered solely by standalone SRE teams — reflected in Google's own platform engineering guidance

### Key proponents

Ben Treynor Sloss (coined the term at Google); Betsy Beyer, Chris Jones, Jennifer Petoff, Niall Richard Murphy ("Site Reliability Engineering", O'Reilly 2016, and "The Site Reliability Workbook")

Keywords: sre, reliability, slo, error-budget, observability, devops, incident-response, toil, resilience, feedback

---

*From [Cloud Native Glossary (CNCF)](https://glossary.cncf.io/) (CC-BY-4.0)*

Site Reliability Engineering or SRE is a discipline that combines operations and software engineering. The latter is applied to infrastructure and operations problems, specifically. Meaning, instead of building product features, Site Reliability Engineers build systems to run applications. There are similarities with DevOps, but while DevOps focuses on getting code to production, SRE ensures that code running in production works properly.

### Problem it addresses

Ensuring applications run reliably requires multiple capabilities, from performance monitoring, alerting, debugging to troubleshooting. Without these, system operators can only react to problems vs. proactively working towards avoiding them — downtime only becomes a matter of time.

### How it helps

An SRE approach minimizes the cost, time, and effort of the software development process by continuously improving the underlying system. The system continuously measures and monitors the infrastructure and application components. When something goes wrong, the system points Site Reliability Engineers to when, where, and how to fix it. This approach helps create highly scalable and reliable software systems by automating operational tasks.
