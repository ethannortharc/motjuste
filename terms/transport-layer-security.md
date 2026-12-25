---
id: mj-je9s7f9s
slug: transport-layer-security
name:
  zh: 传输层安全性协议（TLS）
  en: Transport Layer Security (TLS)
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 给网络通信加密、并验证对方身份的协议
  en: A cryptographic protocol that encrypts and authenticates traffic between two endpoints on a network.
checklist:
  - id: p1
    zh: 客户端与服务器之间传输的数据已加密
    en: Data between client and server is encrypted in transit
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 第三方无法查看传输中的数据
    en: Third parties cannot read the transmitted data
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 数据在传输中被篡改会被发现
    en: Data cannot be altered in transit without detection
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 服务端和客户端应用都已配置支持 TLS
    en: Both server and client applications are configured to support TLS
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 可用于网页、消息、邮件等通信
    en: Applies to protocols such as web, messaging and e-mail
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: mutual-transport-layer-security
    boundary:
      zh: mTLS 要求客户端和服务端双方互相验证身份，普通 TLS 通常只验证服务端
      en: mTLS makes both client and server authenticate each other, while plain TLS typically authenticates only the server
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: HTTPS 的加密协议
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 网络传输加密
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 浏览器小锁那个协议
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: SSL 的升级版
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: HTTPS encryption protocol
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: SSL successor
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: encrypt data in transit
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Use Transport Layer Security (TLS) for all client-server communication so data in transit is encrypted, cannot be read by third parties, and cannot be altered undetected. Configure both server and client to support TLS.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 所有客户端与服务器的通信都使用传输层安全性协议（TLS），确保传输中的数据被加密、不被第三方查看、不被暗中篡改，并让服务端和客户端都支持 TLS。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.zh: ai-draft-claude-opus-5-6
  definition.en: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:transport-layer-security
---

Transport Layer Security (TLS) is a protocol designed to provide increased security to communication over a network. It ensures the secure delivery of data sent over the Internet, avoiding possible monitoring and/or alteration of the data. This protocol is widely used in applications such as messaging, e-mail, etc.

### Problem it addresses

Without TLS, sensitive information such as browsing habits, e-mail correspondence, online chats, and conferencing calls can easily be traced and modified by others during the transmission. Enabling server and client applications to support TLS ensures that data transmitted between them is encrypted and not viewable by third parties.

### How it helps

TLS uses a combination of encoding techniques that provide security while transmitting data over a network. TLS allows for an encrypted connection between a client application and a server, like a web browser and a banking site. It also allows client applications to positively identify the server they are calling to, which reduces the risk of a client talking to a fraudulent site. This ensures that third parties are unable to see and monitor data transmitted between applications using TLS, which protects sensitive and private information such as credit card numbers, passwords, location, etc.
