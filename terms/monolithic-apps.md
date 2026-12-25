---
id: mj-qh51hgze
slug: monolithic-apps
name:
  zh: 单体应用
  en: Monolithic Apps
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 所有功能都在同一个程序里、作为一个整体部署的应用
  en: An application with all its functions in a single program, which is deployed as one unit.
checklist:
  - id: p1
    zh: 所有功能在同一个代码库中
    en: All functionality lives in one codebase
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 作为单个程序构建和部署
    en: It is built and deployed as a single program
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 所有开发者在同一代码库上协作
    en: Developers all work on the same codebase
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 没有拆成独立部署的服务
    en: It is not split into separately deployed services
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: distributed-apps
    boundary:
      zh: 分布式应用把功能拆成多个独立运行的部分
      en: Distributed Apps break functionality into multiple separately running parts
    src: ai-draft-claude-sonnet-5-5
  - term: microservices-architecture
    boundary:
      zh: 微服务把应用拆成多个可独立部署的小服务
      en: Microservices split the application into independently deployable small services
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 一个大程序全包
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 整体式应用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 大一统应用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 所有功能打成一个包
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: single deployable app
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: all-in-one application
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Build this as a monolithic app: all functionality in a single codebase and a single deployable program, with no separately deployed services.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 按单体应用（Monolithic App）构建:所有功能在同一个代码库中，打包成单个可部署程序，不拆分独立部署的服务。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-opus-5-6
upstream_key: cncf-glossary:monolithic-apps
---

A monolithic application contains all functionality in a single deployable program. This is often the simplest and easiest place to start when making an application. However, once the application grows in complexity, monoliths can become hard to maintain. With more developers working on the same codebase, the likelihood of conflicting changes and the need for interpersonal communication between developers increases.

### Problem it addresses

Devolving an application into microservices increases its operational overhead — there are more things to test, deploy, and keep running. Early in a product’s lifecycle, it may be advantageous to defer this complexity and build a monolithic application until the product is determined successful.

### How it helps

A well-designed monolith can uphold lean principles by being the simplest way to get an application up and running. When the business value of the monolithic application proves successful, it can be decomposed into microservices. Crafting a microservices-based app before it has proven valuable may be premature spending of engineering effort. If the application yields no value, that effort becomes wasted.
