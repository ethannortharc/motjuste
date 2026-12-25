---
id: mj-a7wfhrta
slug: shift-left
name:
  zh: 左移 (Shift Left)
  en: Shift Left
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 把测试、安全等工作提前到开发早期阶段去做
  en: Moving testing, security and quality work to earlier stages of the development lifecycle, where problems are cheaper to fix.
checklist:
  - id: p1
    zh: 测试、安全等检查被提前到生命周期早期，而不是留到最后
    en: Tests, security or other checks are moved to early lifecycle stages rather than the end
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 把生命周期看作从左到右的时间线，早期阶段在左边
    en: The lifecycle is viewed as a left-to-right line, with earlier stages on the left
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 测试和安全贯穿整个开发过程，而不只在后期某一阶段
    en: Testing and security happen throughout development, not only in one late phase
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 缺陷和安全问题在上线生产之前就被发现
    en: Defects and security issues are found before deployment to production
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 测试前移
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 安全前置
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 提前测试
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 越早测越好
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: test earlier in the lifecycle
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: move testing and security earlier
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Shift Left: move testing, security checks and other quality practices to the earliest stages of the development lifecycle instead of leaving them until the end, so defects are caught before deployment.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用左移（Shift Left）：把测试、安全检查等质量实践提前到开发生命周期的最早阶段，而不是留到最后，以便在部署前发现缺陷。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:shift-left
---

Left in Shift Left refers to earlier stages in a software development lifecycle, thinking of the lifecycle as a line where stages are executed from left to right. Shift Left is the practice of implementing tests, security, or other development practices early in the software development lifecycle rather than towards the end.

Although originally used to refer to the process of testing early, Shift Left can now also be applied to other aspects of software development and DevOps, such as security and deployment.

### Problem it addresses

Security issues, bugs, and software defects can be more difficult and expensive to fix if they are discovered late in the development cycle or after deployment, particularly if the software has already been deployed into production.

### How it helps

By adopting a Shift Left mindset for software development, teams can implement testing and security throughout the development lifecycle. And because responsibility for testing and security is shared across the development team — from software engineers to quality assurance to operations — everyone plays a part in ensuring the stability and security of an application.

In addition, shifting left enables continuous improvement and follows an agile rather than waterfall approach to development. Teams can make small iterative improvements and identify problems earlier on. This approach allows engineers to adopt security and secure development practices as early as the design and architecture phase. Testing throughout the development cycle, decreases the time required for testing before a software release.

Many software tools and SaaS solutions help shift these practices left. However, shift left can also be implemented through improved processes and cultural changes within a team.
