---
id: mj-vy3t9qz1
slug: continuous-delivery
name:
  zh: 持续交付 (CD)
  en: Continuous Delivery (CD)
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 代码变更自动构建测试，随时可发布到验收环境
  en: A practice in which every change is automatically built and tested so the software is always ready to release.
checklist:
  - id: p1
    zh: 代码变更自动部署到验收环境
    en: Code changes are automatically deployed to an acceptance environment
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每次部署前自动运行测试
    en: Automated tests run before every deployment
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 具备回滚变更的机制
    en: A rollback mechanism exists for changes
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 从合并到可发布版本的路径完全自动化
    en: The path from merge to deployable release is fully automated
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: continuous-deployment
    boundary:
      zh: 持续部署通过后直接自动发布到生产，不需要人工放行
      en: Continuous deployment pushes passing changes straight to production automatically, with no manual release step
    src: ai-draft-claude-sonnet-5-5
  - term: continuous-integration
    boundary:
      zh: 持续集成只负责频繁合并并测试代码，产出可交付的构件，不负责部署
      en: Continuous integration only merges and tests code frequently, producing an artifact, and does not handle deployment
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 自动发布到测试环境
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 随时可上线的流水线
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 自动化发布流程
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: CD 流水线
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: automated release pipeline
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: always-releasable pipeline
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Set up Continuous Delivery (CD): every change that passes automated tests is automatically deployed to an acceptance environment, ready for release, with a rollback path available.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 搭建持续交付（Continuous Delivery, CD）：通过自动化测试的每次变更都自动部署到验收环境，随时可发布，并提供回滚方式。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:continuous-delivery
---

Continuous delivery, often abbreviated as CD, is a set of practices in which code changes are automatically deployed into an acceptance environment (or, in the case of continuous deployment, into production). CD crucially includes procedures to ensure that software is adequately tested before deployment and provides a way to rollback changes if deemed necessary. Continuous integration (CI) is the first step towards continuous delivery (i.e., changes have to merge cleanly before being tested and deployed).

### Problem it addresses

Deploying reliable updates becomes a problem at scale. Ideally, we'd deploy more frequently to deliver better value to end-users. However, doing it manually translates into high transaction costs for every change. Historically, to avoid these costs, organizations have released less frequently, deploying more changes at once and increasing the risk that something goes wrong.

### How it helps

CD strategies create a fully automated path to production that tests and deploys the software using various deployment strategies such as canary or blue-green releases. This allows developers to deploy code frequently, giving them peace of mind that the new revision has been tested.
