---
id: mj-g87045n6
slug: idempotence
name:
  zh: 幂等性
  en: Idempotence
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 同一操作执行多次，结果与执行一次相同
  en: A property of an operation whereby performing it several times has exactly the same effect as performing it once.
checklist:
  - id: p1
    zh: 重复执行的结果与执行一次相同
    en: Running the operation repeatedly gives the same outcome as running it once
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 重复调用时参数相同
    en: Parameters are the same across repeated calls
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 多余的执行不产生额外影响
    en: Extra executions have no additional effect
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: idempotent-consumer-pattern
    boundary:
      zh: 幂等消费者是让消息消费者对重复消息幂等的具体模式
      en: Idempotent Consumer is a specific pattern making message consumers safe against duplicate messages.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 重复执行没副作用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 多次调用结果一样
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 幂等
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 重复请求不出错
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: safe to retry
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: same result when repeated
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Make this operation idempotent: with the same parameters, executing it multiple times must produce the same outcome as executing it once, with no additional effect.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 让该操作具备幂等性（Idempotence）：参数相同时，执行多次的结果必须与执行一次相同，不产生额外影响。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:idempotence
---

In maths or computer science, idempotence describes an operation that always leads to the same outcome, no matter how many times you execute it. If the parameters are the same, executing an idempotent operation several times will have no additional effect.
