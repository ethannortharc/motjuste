---
id: mj-8fg7ngqs
slug: digital-certificate
name:
  zh: 数字证书
  en: Digital Certificate
type: protocol
domains:
  - infrastructure/cloud-native
definition:
  zh: 用来证明网络通信方身份并支持加密的电子文件
  en: A (digital) certificate — also often referred to as a public key certificate, or SSL certificate — is a digital document used to help secure communications over the network.
checklist:
  - id: p1
    zh: 是一种电子文件，也称公钥证书或SSL证书
    en: Is a digital document, also called a public key certificate or SSL certificate
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 让通信一方能验证对方身份属实
    en: Lets one party verify the entity it communicates with is who it claims to be
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 支持对网络收发的数据加密
    en: Enables encryption of data sent and received over the network
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 防止用户名、密码等流量被第三方截获
    en: Protects against interception of traffic such as usernames and passwords
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 客户端会向用户提示，如浏览器的小锁图标
    en: Surfaced to users by clients, e.g. the browser lock icon
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 网站小锁证书
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: HTTPS证书
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: SSL证书
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 公钥证书
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 证明网站身份的文件
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: SSL certificate
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: public key certificate
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: HTTPS lock certificate
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Use a digital certificate (public key / SSL certificate) to verify the identity of the remote party and encrypt traffic, so communications cannot be impersonated or intercepted.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用数字证书（Digital Certificate，即公钥/SSL证书）来验证通信对方身份并加密传输数据，防止被冒充或截获。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:digital-certificate
---

A (digital) certificate — also often referred to as a public key certificate, or SSL certificate — is a digital document used to help secure communications over the network. Certificates allow us to know that the particular entity we're communicating with is who they say they are. They also allow us to ensure that our communications are private by encrypting the data we send and receive.

### Problem it addresses

When devices communicate over a network there is no inherent guarantee that a particular device is who it says it is. Additionally, we can't guarantee that the traffic between any two devices won't be intercepted by a third party. Consequently, any communication can potentially be intercepted, compromising sensitive information like usernames and passwords.

### How it helps

Modern email clients that utilize certificates can notify you if a sender's identity is correct, as will web browsers (notice the little lock in front of the address bar of your web browser). On the other side, certificates can be used to encrypt communication between entities on the internet. They provide an encryption technique that makes it nearly impossible, for someone who intercepts the communication, to actually read the data.
