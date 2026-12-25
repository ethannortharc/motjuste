---
id: mj-wxyzgh4r
slug: service-proxy
name:
  zh: 服务代理
  en: Service Proxy
type: protocol
domains:
  - infrastructure/cloud-native
definition:
  zh: 夹在服务之间拦截、处理并转发流量的中间程序
  en: A program placed between two components that intercepts their traffic, applies some logic to it and forwards it on.
checklist:
  - id: p1
    zh: 位于服务之间充当中间人
    en: It sits between services as a go-between
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 拦截进出某服务的流量
    en: It intercepts traffic going to or from a service
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 应用逻辑，如收集数据或执行规则
    en: It applies logic such as collecting data or enforcing rules
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 转发、重定向或拒绝请求
    en: It forwards, redirects, or denies the request
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 该逻辑在平台层运行，而非嵌在各应用内
    en: This logic runs in the platform layer, not inside each app
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: service-mesh
    boundary:
      zh: 服务网格是由众多代理及控制面组成的整体网络，而非单个代理
      en: Service Mesh is a whole network of many proxies plus a control plane, not a single proxy
    src: ai-draft-claude-sonnet-5-5
  - term: proxy-pattern
    boundary:
      zh: 代理模式是在代码里用替身对象控制访问，不是网络流量代理
      en: The Proxy pattern is a code-level surrogate object controlling access, not a network traffic proxy
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 流量中间人
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 服务间转发程序
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 边车代理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 网络流量拦截转发
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: go-between for service traffic
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: traffic intercepting proxy
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a service proxy: place it between services to intercept traffic, apply rules or collect data, then forward, redirect, or deny requests, keeping this logic in the platform layer rather than in each app.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用服务代理（Service Proxy）：置于服务之间拦截流量，应用规则或收集数据后转发、重定向或拒绝请求，该逻辑放在平台层而非各应用内。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:service-proxy
---

A service proxy intercepts traffic to or from a given service, applies some logic to it, then forwards that traffic to another service. It essentially acts as a “go-between” that collects information about network traffic and/or applies rules to it.

### Problem it addresses

To keep track of service to service communication (aka network traffic) and potentially transform or redirect it, we need to collect data. Traditionally, the code enabling data collection and network traffic management was embedded within each application.

### How it helps

A service proxy allows us to “externalize” this functionality. No longer does it need to live within the apps. Instead, it’s now embedded into the platform layer (where your apps run).

Acting as gatekeepers between services, proxies provide insight into what type of communication is happening. Based on their insight, they determine where to send a particular request or even deny it entirely.

Proxies gather critical data, manage routing (spreading traffic evenly among services or rerouting if some services break down), encrypt connections, and cache content (reducing resource consumption).
