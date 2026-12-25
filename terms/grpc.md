---
id: mj-f3ey4s51
slug: grpc
name:
  en: gRPC
type: protocol
domains:
  - infrastructure/cloud-native
definition:
  zh: 开源的远程过程调用框架：程序像调用自己的函数一样，经网络调用另一个程序里的函数
  en: 'An open-source framework for remote procedure calls: a program calls a function in another program over the network as if it were its own.'
checklist:
  - id: p1
    zh: 一个程序远程调用另一个程序的函数
    en: One program calls functions on another program remotely
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 消息用紧凑格式而非文本传输
    en: Messages are sent in a compact format rather than text
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 支持不同编程语言编写的程序互通
    en: Works across programs written in different languages
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 通信遵循事先约定的明确规则
    en: Communication follows clear shared rules defined in advance
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: application-programming-interface
    boundary:
      zh: API 是程序间交互的泛称，不限定用紧凑格式远程调用
      en: An API is the general notion of programs interacting; it does not imply compact-format remote calls.
    src: ai-draft-claude-sonnet-5-5
  - term: function-calling-in-ai-agents
    boundary:
      zh: AI 的函数调用是让模型选择并调用工具，不是服务间的通信协议
      en: Function calling in AI agents lets a model choose and invoke tools; it is not a service-to-service wire protocol.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 谷歌远程调用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 高性能RPC
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 微服务间调用协议
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 二进制接口调用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: remote procedure call framework
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: fast binary API protocol
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Google RPC
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Use gRPC so one service can call another remotely, sending compact binary messages instead of text. Define the shared contract up front so services in different languages can interoperate.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 gRPC 让一个服务远程调用另一个服务，以紧凑的二进制消息代替文本传输。事先定义共享契约，使不同语言的服务能够互通。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:grpc
---

gRPC is a way for different programs to talk to each other over a network. Think of it like a phone system where one program can call another and request information or ask it to do something. Unlike older methods that send messages as text (which is slow and uses more data), gRPC sends messages in a compact format that computers can read faster.

### Problem it addresses

When programs need to share information frequently, sending text-based messages back and forth can be slow. Imagine sending a detailed letter every time you need to ask a simple question—it takes time to write, send, and read. This becomes a bigger problem when you have many programs working together, each needing quick answers from the others.

Additionally, when different programs are built using different programming languages, they need a common way to understand each other. Without clear rules for how they should communicate, errors and misunderstandings can occur.

### How it helps

gRPC solves this by using a compact format to send information, which is faster to transmit and process. It also lets you define once how programs should talk to each other, and then for various programming languages the protocol supports automatically creates the necessary code.

gRPC allows programs to send and receive information at the same time, like having a conversation instead of exchanging letters. For example, in a ride-sharing app, a driver's phone can continuously send location updates while receiving new passenger requests and route changes.
