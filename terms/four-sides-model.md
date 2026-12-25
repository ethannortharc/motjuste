---
id: mj-r16xq712
slug: four-sides-model
name:
  zh: 沟通四面模型（Schulz von Thun）
  en: Four-Sides Model (Schulz von Thun)
type: writing
domains:
  - communication/presentation
definition:
  zh: 一句话同时含事实、自我表露、关系、诉求四面
  en: A communication model in which every message simultaneously carries factual, self-revelation, relationship and appeal sides, heard by four matching ears.
checklist:
  - id: p1
    zh: 每条信息同时带有四个层面：事实、自我表露、关系、诉求
    en: 'Every single message is said to carry four sides at once: factual, self-revelation, relationship, appeal'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 接收者对应有“四只耳朵”,发送者有“四张嘴”
    en: Receiver is modeled with four matching “ears”, and sender with four “beaks”
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 关系层面指发送者如何看待对方，通过语气和措辞体现，而非内容本身
    en: Relationship side covers what the sender thinks of the receiver, shown by tone and phrasing, not just content
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 误解被解释为发送者强调某一面而接收者听成另一面
    en: Misunderstanding is explained as sender stressing one side while receiver hears another
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 每个层面既可明说也可暗含；语气、措辞和没说出口的部分传递暗含的信息
    en: Each side can be sent explicitly or implicitly; tone, wording and what is left unsaid carry the implicit messages
    src: ai-draft-claude-opus-5-5
confusables:
  - term: sender-receiver-discrepancy
    boundary:
      zh: 收发信息偏差指双方理解出现落差这一现象，不拆分信息的四个层面
      en: Sender-Receiver Discrepancy names the gap in understanding itself, without splitting a message into four sides
    src: ai-draft-claude-sonnet-5-5
  - term: problem-space-nvc
    boundary:
      zh: 非暴力沟通是观察、感受、需要、请求的表达方法，而非信息分析模型
      en: Nonviolent Communication is an expression method (observation, feeling, need, request), not a model for analysing messages
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Four-Sides Model of Communication
    lang: en
    src: semantic-anchors
  - text: Communication Square
    lang: en
    src: semantic-anchors
  - text: Four-Ears Model
    lang: en
    src: semantic-anchors
  - text: Vier-Seiten-Modell
    lang: en
    src: semantic-anchors
  - text: 沟通四耳模型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 沟通方块
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 一句话四层含义
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 四张嘴四只耳朵
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: four sides of a message
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Analyse the message with the Four-Sides Model: separate factual information, self-revelation, relationship and appeal, and note which side the receiver is likely to hear.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用沟通四面模型（Four-Sides Model）分析信息：区分事实、自我表露、关系和诉求四个层面，并指出接收者可能听到哪一面。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - sender-receiver-discrepancy
    - curse-of-knowledge
    - problem-space-nvc
tasks:
  - id: writing/chat-message
    prompt: 'A team lead wrote to a colleague in the team chat: "The report still isn''t done?" The colleague felt attacked. Explain what went wrong and write a better version of the message. Approach: {{term}}. Reply with the explanation and the new message only.'
    output: text
    zh: 组长在团队群里对同事说：“报告还没写完？”同事觉得被指责。解释问题出在哪，再改写这条消息，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:four-sides-model
---

### Core concepts

- **Four sides of a message:** Every message carries four facets simultaneously; the sender speaks with "four beaks" and the receiver listens with "four ears"
  - **Factual information (Sachinhalt):** The data and facts the message states; the receiver checks it for truth, relevance, and completeness
  - **Self-revelation (Selbstoffenbarung):** What the message discloses about the sender — motives, values, emotions, intentions, consciously or not
  - **Relationship (Beziehung):** What the sender thinks of the receiver and how they stand to each other, carried by tone, phrasing, and body language
  - **Appeal (Appell):** What the sender wants the receiver to do, think, or feel — open advice or hidden manipulation
- **Four ears:** The receiver decodes through four matching ears; a one-sidedly developed ear (for example an over-sensitive relationship ear) causes recurring misunderstanding
- **Mismatched ears:** Misunderstanding arises when the sender stresses one side but the receiver hears another; the classic example is the passenger saying "The traffic light is green" — a factual remark heard as an appeal or a relationship message
- **Theoretical roots:** Combines Karl Bühler's Organon model (sender, receiver, subject) with Paul Watzlawick's axiom that every message has a content and a relationship aspect

### When to use

- Diagnosing recurring misunderstandings in teams or coaching conversations
- Teaching active listening and feedback skills
- Giving or receiving feedback by separating the factual side from the relationship side
- Defusing conflict by surfacing the self-revelation and appeal layers of a charged statement
- Prompting an LLM to analyze a message on all four communication levels

### Key proponents

Friedemann Schulz von Thun ("Miteinander reden 1: Störungen und Klärungen", 1981)

Keywords: communication, psychology, message, misunderstanding, interpersonal
