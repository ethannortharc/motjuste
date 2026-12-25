---
id: mj-s4ate3f5
slug: continuous-deployment
name:
  zh: 持续部署 (CD)
  en: Continuous Deployment (CD)
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 测试通过的代码自动直接发布到生产环境
  en: An automated pipeline in which every change that passes testing is released straight to production without manual approval.
checklist:
  - id: p1
    zh: 通过自动检查的变更自动部署到生产环境
    en: Changes that pass automated checks are deployed to production automatically
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 从合并到生产之间没有人工审批环节
    en: No manual approval step between merge and production
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 代码自动依次经过各环境，从测试到生产
    en: Code moves automatically through environments from test to production
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 以验证变更的持续集成流程为基础
    en: It builds on a continuous integration process that validates changes
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: continuous-delivery
    boundary:
      zh: 持续交付只自动部署到验收环境，上生产通常需要人工决定
      en: Continuous delivery stops at an acceptance environment; release to production is typically a manual decision
    src: ai-draft-claude-sonnet-5-5
  - term: continuous-integration
    boundary:
      zh: 持续集成只做合并与测试，不负责把代码部署出去
      en: Continuous integration only merges and tests code, and does not deploy it
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 自动上线到生产
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 提交后自动发布
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 全自动发布
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 无人工上线
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: auto deploy to production
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: push to prod automatically
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Implement Continuous Deployment (CD): after CI validates a change, automatically deploy it through each environment to production with no manual approval step.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 实现持续部署（Continuous Deployment, CD）：CI 验证通过后，变更自动依次部署各环境直至生产，无需人工审批。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:continuous-deployment
---

Continuous deployment, often abbreviated as CD, goes a step further than continuous delivery by deploying finished software directly to production. Continuous deployment (CD) goes hand in hand with continuous integration (CI), and is often referred to as CI/CD. The CI process tests if the changes to a given application are valid, and the CD process automatically deploys the code changes through an organization's environments from test to production.

### Problem it addresses

Releasing new software versions can be a labor-intensive and error-prone process. It is also often something that organizations will only want to do infrequently to avoid production incidents and reduce the number of time engineers need to be available outside of regular business hours. Traditional software deployment models leave organizations in a vicious cycle where the process of releasing software fails to meet organizational needs around both stability and feature velocity.

### How it helps

By automating the release cycle and forcing organizations to release to production more frequently, CD does what CI did for development teams for operations teams. Specifically, it forces operations teams to automate the painful and error-prone portions of production deployments, reducing overall risk. It also makes organizations better at accepting and adapting to production changes, which leads to higher stability.
