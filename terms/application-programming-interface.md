---
id: mj-6zrxkqtx
slug: application-programming-interface
name:
  zh: 应用程序接口 (API)
  en: Application Programming Interface (API)
type: protocol
domains:
  - infrastructure/cloud-native
definition:
  zh: 程序之间按约定方式互相调用、交换数据的接口
  en: An API is a way for computer programs to interact with each other.
checklist:
  - id: p1
    zh: 规定一个程序能向另一个程序请求什么
    en: Defines what one program can request from another
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 交互限定在一组明确的操作内
    en: Limits interaction to a defined set of operations
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 以约定且可理解的格式交换信息
    en: Exchanges information in a defined, understandable format
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 由程序调用，而非人直接使用
    en: Is used by programs, not directly by human users
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 保持应用模块化，内部改动不影响其他应用
    en: Keeps applications modular so internal changes don't break others
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: api-gateway
    boundary:
      zh: API 网关是管理和转发多个 API 的入口工具，本身不是接口约定
      en: An API gateway is an entry-point tool managing many APIs, not the interface contract itself.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 接口
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 程序调用接口
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 后端接口
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 数据接口
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: how programs talk to each other
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: interface for apps to share data
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Expose functionality through a well-defined API: a limited set of documented operations with defined request and response formats, so other programs can integrate without depending on internals.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 通过定义清晰的 API（应用程序接口）暴露功能：提供有限且有文档的操作，以及明确的请求与响应格式，使其他程序无需依赖内部实现即可集成。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:application-programming-interface
---

An API is a way for computer programs to interact with each other. Just as humans interact with a website via a web page, an API allows computer programs to interact with each other. Unlike human interactions, APIs have limitations on what can and cannot be asked of them. The limitation on interaction helps to create stable and functional communication between programs.

### Problem it addresses

As applications become more complex, small code changes can have drastic effects on other functionality. Applications need to take a modular approach to their functionality if they can grow and maintain stability simultaneously. Without APIs, there is a lack of a framework for the interaction between applications. Without a shared framework, it is challenging for applications to scale and integrate.

### How it helps

APIs allow computer programs or applications to interact and share information in a defined and understandable manner. They are the building blocks for modern applications and they provide developers with a way to integrate applications together. Whenever you hear about microservices working together, you can infer that they interact via an API.
