---
id: mj-c0rs9xm9
slug: continuous-integration
name:
  zh: 持续集成 (CI)
  en: Continuous integration (CI)
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 每个人的改动都频繁合入主干，每次合入都自动构建和测试
  en: The practice of merging every developer's changes into a shared mainline frequently, with an automatic build and tests on each merge.
checklist:
  - id: p1
    zh: 开发者频繁向共享代码仓库提交变更
    en: Developers commit changes to a shared source control repository frequently
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每次提交自动触发检查，确认变更能顺利合并
    en: Each commit automatically triggers a check that changes merge cleanly
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 每次变更都自动运行测试
    en: Automated tests run on every change
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 流程以可交给 CD 系统的已测试构件结束
    en: The process ends with a tested artifact ready for a CD system
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: continuous-delivery
    boundary:
      zh: 持续交付在 CI 之后把构件自动部署到验收环境，CI 本身不部署
      en: Continuous delivery goes beyond CI by deploying the artifact to an acceptance environment; CI itself does not deploy
    src: ai-draft-claude-sonnet-5-5
  - term: continuous-deployment
    boundary:
      zh: 持续部署把通过测试的代码自动发布到生产，CI 只到构建和测试为止
      en: Continuous deployment automatically releases tested code to production; CI stops at build and test
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 提交后自动构建测试
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 自动跑测试的流水线
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 频繁合并代码
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: CI 流水线
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: automatically build and test on every commit
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: frequent merge with automated tests
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Set up Continuous Integration (CI): on every commit, automatically check that changes merge cleanly, then build and run tests, producing a tested artifact.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 配置持续集成（Continuous Integration, CI）：每次提交都自动检查能否顺利合并，并构建、运行测试，产出已测试的构件。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:continuous-integration
---

Continuous integration, often abbreviated as CI, is the practice of integrating code changes as regularly as possible. CI is a prerequisite for continuous delivery (CD). Traditionally, the CI process begins when code changes are committed to a source control system (Git, Mercurial, or Subversion) and ends with a tested artifact ready to be consumed by a CD system.

### Problem it addresses

Software systems are often large and complex, with numerous developers maintaining and updating them. Working in parallel on different parts of the system, these developers may make conflicting changes and inadvertently break each other’s work. Additionally, with multiple developers working on the same project, any everyday tasks such as testing and calculating code quality would need to be repeated by each developer, wasting time.

### How it helps

CI software automatically checks that code changes merge cleanly whenever a developer commits a change. It's a near-ubiquitous practice to use the CI server to run code quality checks, tests, and even deployments. As such, it becomes a concrete implementation of quality control within teams. CI allows software teams to turn every code commit into either a concrete failure or a viable release candidate.
