---
id: mj-9rf5p5xw
slug: immutable-infrastructure
name:
  zh: 不可变基础设施
  en: Immutable Infrastructure
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 部署后不再修改，要变更就整体替换的服务器或容器
  en: Servers or containers that are never modified after deployment; any change is made by replacing them with a new version.
checklist:
  - id: p1
    zh: 组件部署后不再被修改
    en: Components are not modified after deployment
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 变更通过创建新版本并替换旧版本完成
    en: Changes are made by creating a new version and replacing the old one
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 未授权的改动被阻止或自动覆盖
    en: Unauthorized changes are blocked or automatically overwritten
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 由既定镜像（如容器镜像）构建
    en: Built from a defined image, e.g. a container image
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 通常与基础设施即代码配合使用
    en: Usually paired with infrastructure as code
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: immutable-pattern
    boundary:
      zh: 不可变对象模式是代码里对象创建后状态不可变，不涉及服务器部署
      en: Immutable Object pattern is about object state in code that cannot change after construction, not deployed infrastructure.
    src: ai-draft-claude-sonnet-5-5
  - term: infrastructure-as-code
    boundary:
      zh: 基础设施即代码是用代码定义基础设施，不要求部署后不可改
      en: Infrastructure as Code defines infrastructure in code and does not by itself forbid changes after deployment.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 只换不改的服务器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不登录改配置的部署
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 替换式部署
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 一次性服务器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: replace servers instead of patching
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: never modify servers after deploy
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use immutable infrastructure: never modify servers or containers after deployment. Ship every change as a new image-built version that replaces the old one, and block or overwrite any unauthorized changes.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用不可变基础设施（Immutable Infrastructure）：服务器或容器部署后不再修改，每次变更都构建新镜像版本并替换旧版本，并阻止或自动覆盖任何未授权改动。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:immutable-infrastructure
---

Immutable Infrastructure refers to computer infrastructure (virtual machines, containers, network appliances) that cannot be changed once deployed. This can be enforced by an automated process that overwrites unauthorized changes or through a system that won't allow changes in the first place. Containers are a good example of immutable infrastructure because persistent changes to containers can only be made by creating a new version of the container or recreating the existing container from its image.

By preventing or identifying unauthorized changes, immutable infrastructures make it easier to identify and mitigate security risks. Operating such a system becomes a lot more straightforward because administrators can make assumptions about it. After all, they know no one made mistakes or changes they forgot to communicate. Immutable infrastructure goes hand-in-hand with infrastructure as code where all automation needed to create infrastructure is stored in version control (e.g. Git). This combination of immutability and version control means that there is a durable audit log of every authorized change to a system.
