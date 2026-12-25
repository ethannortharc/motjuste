---
id: mj-ve3tggk4
slug: sender-receiver-discrepancy
name:
  zh: 收发信息偏差
  en: Sender-Receiver Discrepancy
type: writing
domains:
  - communication/presentation
definition:
  zh: 发送者想表达的意思和接收者理解的意思不一致
  en: The gap between the meaning a sender intends and the meaning a receiver reconstructs from the same message.
checklist:
  - id: p1
    zh: 指明发送者意图的含义与接收者重构的含义之间存在差距
    en: Names a gap between the meaning the sender intended and the meaning the receiver reconstructed.
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 把编码与解码视为各自受自身语境影响的独立过程
    en: Treats encoding and decoding as separate acts, each shaped by that party's own context.
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 不预设原因：噪声、信息侧面差异、文化解读不同或缺乏共同基础都可能导致
    en: 'Is cause-neutral: noise, differing message facets, differing cultural reading or missing common ground can each produce it.'
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 认为意义由接收者重构，而非原样传递
    en: Assumes meaning is reconstructed by the receiver, not transmitted intact.
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 关注意义的错位，而不仅是信号丢失或失真
    en: Concerns the mismatch of meaning, not just lost or garbled signal.
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: curse-of-knowledge
    boundary:
      zh: 知识的诅咒是专家无法想象他人不懂，只是造成偏差的一种具体原因
      en: 'Curse of Knowledge is one specific cause: experts cannot imagine not knowing, whereas the discrepancy is cause-agnostic.'
    src: ai-draft-claude-sonnet-5-5
  - term: four-sides-model
    boundary:
      zh: 四面模型只是解释偏差的一种视角，强调信息同时含事实、自我表露、关系、诉求
      en: Four-Sides Model is just one lens for explaining the gap, via factual, self-revealing, relationship and appeal layers.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Communication Gap
    lang: en
    src: semantic-anchors
  - text: Encoding-Decoding Gap
    lang: en
    src: semantic-anchors
  - text: Intended-vs-Received Gap
    lang: en
    src: semantic-anchors
  - text: 说的和听的不一样
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 沟通理解偏差
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 表达与理解错位
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 鸡同鸭讲
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: miscommunication
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: message misunderstood by receiver
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Diagnose the sender-receiver discrepancy: compare the intended meaning with the meaning a reader would reconstruct. Check noise, which of the four message sides is stressed, the reader''s context, and missing common ground.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请诊断收发信息偏差（Sender-Receiver Discrepancy）：对比作者意图与读者可能还原出的意思，检查噪声、四面信息的侧重、读者背景以及缺失的共同基础。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - curse-of-knowledge
    - four-sides-model
    - feynman-technique
    - problem-space-nvc
    - plain-english-strunk-white
    - bluf
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:sender-receiver-discrepancy
---

### Core concepts

- **Intended meaning ≠ received meaning:** The sender constructs a message with a particular intent; the receiver reconstructs a meaning from that message. These are independent cognitive acts. The reconstructed meaning is not guaranteed to match the intended one.
- **Encoding and decoding are separate processes:** The sender encodes meaning into words, signs, or structure. The receiver decodes them through their own context, knowledge, and assumptions. Any mismatch between the sender's encoding frame and the receiver's decoding frame produces a discrepancy.
- **Cause-agnostic umbrella — four diagnostic lenses:**
  - **Noise (Shannon & Weaver, 1948):** Physical or semantic interference in the channel distorts the signal before it reaches the receiver; the discrepancy originates outside either party.
  - **Four sides of a message (Schulz von Thun, 1981):** The sender stresses one of four facets — factual content, self-disclosure, relationship, or appeal; the receiver decodes through a different "ear", producing a systematic mismatch without any channel failure.
  - **Active decoding positions (Hall, 1973/1980):** Receivers are not passive; they construct meaning from their own social and cultural context. The same encoded message yields dominant, negotiated, or oppositional readings depending on the receiver's framework.
  - **Insufficient common ground (Clark & Brennan, 1991):** Communication succeeds only when sender and receiver have accumulated enough shared knowledge, beliefs, and assumptions — their common ground. Without adequate grounding, the receiver fills gaps with their own model rather than the sender's intent.
- **Meaning is reconstructed, not transmitted:** No meaning travels intact from sender to receiver. The receiver always re-creates meaning by combining what the message provides with what they already know. The illusion of transparent transmission is itself a source of discrepancy.

### When to use

- Naming the root phenomenon before choosing a diagnostic framework — use this term to describe the problem, then choose Shannon-Weaver, Schulz von Thun, Hall, or Clark to diagnose its cause
- Reviewing a document, email, or specification to ask whether the receiver's likely decoding matches the sender's intent
- Debriefing after a miscommunication in a team: "We had a sender-receiver discrepancy — which layer broke down?"
- Prompting an LLM to evaluate a draft from the reader's perspective, not the writer's
- Framing a communication training or workshop before introducing specific models

Keywords: communication, encoding-decoding, audience, misunderstanding, shared-understanding
