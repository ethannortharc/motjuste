---
id: mj-vvs92gv3
slug: mutual-transport-layer-security
name:
  zh: 双向传输层安全性协议（mTLS）
  en: Mutual Transport Layer Security (mTLS)
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 通信双方互相验证身份并加密的 TLS
  en: Mutual TLS (mTLS) is a technique used to authenticate and encrypt messages sent between two services.
checklist:
  - id: p1
    zh: 客户端和服务端互相验证对方身份
    en: Both client and server validate each other's identity
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 基于标准 TLS 协议
    en: Built on the standard TLS protocol
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 双方之间的消息被加密
    en: Messages between the two parties are encrypted
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 可验证没有登录流程的设备，如物联网设备
    en: Can verify devices without a login process, such as IoT devices
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: transport-layer-security
    boundary:
      zh: 普通 TLS 通常只验证服务端身份，mTLS 双方都要验证
      en: Standard TLS validates the identity of just one side; mTLS validates both.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 双向TLS
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 双向证书认证
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 客户端证书验证
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 互相验证的TLS
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: two-way TLS
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: mutual TLS authentication
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: client certificate authentication
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Secure service-to-service traffic with mutual TLS (mTLS): standard TLS where both client and server present and validate certificates, so traffic is authenticated and encrypted in both directions.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请用双向传输层安全性协议（mTLS）保护服务间通信：基于标准 TLS，客户端和服务端都出示并校验证书，双向认证并加密流量。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:mutual-transport-layer-security
---

Mutual TLS (mTLS) is a technique used to authenticate and encrypt messages sent between two services. Mutual TLS is the standard Transport Layer Security (TLS) protocol but, instead of validating the identity of just one connection, both sides are validated.

### Problem it addresses

Microservices communicate over a network and, just like your wifi network, communication in transit over that network can be hacked. mTLS ensures that no unauthorized party can listen in on or impersonate legitimate requests.

### How it helps

mTLS ensures that traffic is secure and trusted in both directions between a client and server, providing an additional layer of security for users who log in to a network or applications. It also verifies connections with client devices that do not follow a login process, such as Internet of Things (IoT) devices. Attacks like on-path attacks, spoofing attacks, credential stuffing, brute force attacks, etc. can be prevented by mTLS.
