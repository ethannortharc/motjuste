---
id: mj-zdnb2nrt
slug: problem-space-nvc
name:
  zh: 非暴力沟通（NVC）
  en: Nonviolent Communication (Rosenberg)
type: methodology
domains:
  - product/requirements
  - communication/presentation
definition:
  zh: 按观察、感受、需要、请求四步表达诉求的沟通法
  en: A way of voicing concerns that separates observation from judgment and expresses feelings, needs and a request instead of demands.
checklist:
  - id: p1
    zh: 按顺序包含四部分：观察、感受、需要、请求
    en: 'Follows four parts in order: observation, feeling, need, request.'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 观察只陈述具体事实，不含评价、贴标签或概括(如不用“总是”)
    en: The observation states concrete facts with no evaluation, label or generalisation (e.g. no “always”).
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 感受是说话者自己的情绪，而非伪装成感受的对他人的评判
    en: The feeling is the speaker's own emotion, not a judgment of the other person disguised as feeling.
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 需要是普遍的人类需要(如可靠、清晰),而非某种偏好的做法
    en: The need is a universal human need (e.g. reliability, clarity), not a preferred strategy.
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 请求具体、可行，且允许对方说“不”,不是命令
    en: The request is specific, doable and open to a “no”; it is not a demand.
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: four-sides-model
    boundary:
      zh: 四面模型用来分析一条信息同时带有的四个层面，而不是指导如何表达诉求
      en: The Four-Sides Model analyzes the four layers every message carries, rather than prescribing how to phrase a request.
    src: ai-draft-claude-sonnet-5-5
  - term: bluf
    boundary:
      zh: BLUF 是结论先行的结构，不处理感受与需要
      en: BLUF is a conclusion-first structure and does not address feelings or needs.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: NVC
    lang: en
    src: semantic-anchors
  - text: Problem Space NVC
    lang: en
    src: semantic-anchors
  - text: Gewaltfreie Kommunikation (GFK)
    lang: en
    src: semantic-anchors
  - text: 不带指责的沟通法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 观察感受需要请求
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 四步表达法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 爱的语言沟通
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: observation feeling need request
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: communicate without blame
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Rewrite this using Nonviolent Communication (Rosenberg): state a concrete observation without judgment, name the feeling, identify the underlying need, then make a specific, actionable request rather than a demand.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用非暴力沟通（NVC，Rosenberg）改写：先陈述不带评判的具体观察，再说感受，点明背后的需要，最后提出具体可行的请求，而不是命令。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - jobs-to-be-done
    - impact-mapping
    - user-story-mapping
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:problem-space-nvc
---

### Core concepts

- **Observations:** Concrete, objective facts without evaluation or judgment. "The deploy failed three times this week" instead of "The deploy always fails."
- **Feelings:** Emotions arising from observations. "I feel frustrated" instead of "This is frustrating."
- **Needs:** Universal human needs underlying feelings. Reliability, autonomy, clarity, safety. The real driver behind every request.
- **Requests:** Specific, actionable asks (not demands). "Could we add a pre-deploy check?" instead of "Fix the deploy process."
- **Four-step process:** Observe → Feel → Need → Request. Each step builds on the previous one.
- **Key Proponent:** Marshall Rosenberg ("Nonviolent Communication: A Language of Life", 1999)

### When to use

- Tell an LLM: "Reformulate this complaint using NVC according to Rosenberg"
- Tell an LLM: "Write this stakeholder email in NVC style — observation, feeling, need, request"
- Requirements elicitation that uncovers real user needs behind feature requests
- Conflict resolution in teams and retrospectives
- Transforming vague complaints into actionable requirements

Keywords: nvc, communication, empathy, conflict-resolution, requirements
