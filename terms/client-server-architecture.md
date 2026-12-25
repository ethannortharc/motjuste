---
id: mj-xgrf8p3p
slug: client-server-architecture
name:
  zh: 主从式架构
  en: Client-Server Architecture
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 应用拆成发请求的客户端和处理请求的服务器两部分
  en: A way of splitting an application into one part that requests work and another that processes those requests over a network.
checklist:
  - id: p1
    zh: 应用逻辑至少拆成客户端和服务器两个组件
    en: 'Application logic is split into at least two components: client and server'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 由客户端主动发起请求
    en: The client initiates requests for work
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 一个或多个服务器处理请求并返回结果
    en: One or more servers satisfy those requests and return results
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 客户端与服务器通过网络通信
    en: Client and server communicate over a network
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 核心处理在服务器端运行，而非像独立桌面应用那样全在本地
    en: Core processing runs on the server side, not all in one place as in a self-contained desktop app
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: layered-architecture-pattern
    boundary:
      zh: 分层架构按职责把代码在应用内部分成上下层，不要求跨网络的客户端与服务器
      en: Layered Architecture divides code into stacked responsibility layers inside an application, without requiring a networked client and server.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: C/S架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 客户端服务器模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 前端发请求后端处理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 浏览器加后端服务
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 主从架构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: client and server split
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: frontend requests backend does work
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: request-response architecture
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a client-server architecture: the client initiates requests over the network, and one or more servers handle them and return results. Keep core logic on the server rather than all in the client.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用客户端-服务器架构（Client-Server Architecture）：客户端通过网络发起请求，由一个或多个服务器处理并返回结果，核心逻辑放在服务器端，而不是全部放在客户端。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:client-server-architecture
---

In a client-server architecture, the logic (or code) that makes up an application is split between two or more components: a client that asks for work to be done (e.g. the Gmail web application running in your web browser), and one or more servers that satisfy that request (e.g. the "send email" service running on Google’s computers in the cloud). In this example, outgoing emails that you write are sent by the client (web application running in your web browser) to a server (Gmail's computers, which forward your outgoing emails to their recipients).

This contrasts with self-contained applications (such as desktop applications) that do all the work in one place. For example, a word processing program like Microsoft Word may be installed and run entirely on your computer.

### Problem it addresses

A client-server architecture solves a big challenge self-contained applications pose: regular updates. In a self-contained app, for each update, users would have to download and install the latest version. Imagine having to download all of Amazon’s product catalog to your own computer before being able to browse it!

### How it helps

By implementing application logic in a remote server or service, operators can update that without needing to change the logic on the client-side. This means updates can be made much more frequently. Storing data on the server allows many clients to all see and share the same data. Consider the difference between using an online word processor, compared to a traditional offline word processor. In the former, your files exist on the server-side and can be shared with other users who simply download them from the server. In the legacy world, files needed to be copied to removable media (floppy disks!) and shared with individuals.
