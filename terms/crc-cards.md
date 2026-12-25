---
id: mj-nhwhd39j
slug: crc-cards
name:
  zh: CRC 卡片（类-职责-协作者卡片）
  en: CRC-Cards
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 用索引卡片梳理类、职责与协作者的设计法
  en: A design technique using index cards that record a class, its responsibilities and its collaborators, used to model objects through role-play.
checklist:
  - id: p1
    zh: 类：被建模的类或对象的名称，每个类一张索引卡
    en: 'Class: The name of the class or object being modeled — one index card per class'
  - id: p2
    zh: 职责：类知道什么（持有的数据）和做什么（提供的行为），写在卡片左侧
    en: 'Responsibilities: What the class knows (data it holds) and what it does (behavior it provides) — listed on the left side of the card'
  - id: p3
    zh: 协作者：该类为履行职责所依赖的其他类，写在卡片右侧
    en: 'Collaborators: Other classes this class depends on to fulfill its responsibilities — listed on the right side of the card'
  - id: p4
    zh: 以索引卡为设计媒介：刻意低技术，实体卡片让讨论轻量，鼓励丢弃重来，避免过度设计
    en: 'Index cards as design medium: Deliberately low-tech: physical cards keep design discussions lightweight, encourage discarding and rethinking, and prevent over-engineering'
  - id: p5
    zh: 角色扮演场景：成员手持卡片走查场景，模拟对象间传递消息以验证设计
    en: 'Role-playing scenarios: Team members physically hold cards and walk through scenarios, simulating message passing between objects to validate design'
  - id: p6
    zh: 协作头脑风暴：鼓励跨职能参与，无需深厚技术背景也能贡献
    en: 'Collaborative brainstorming: Encourages cross-functional participation; everyone can contribute without needing deep technical background'
  - id: p7
    zh: 发现类：从问题描述中的名词入手，候选类是被发现的而非预先规定的
    en: 'Finding classes: Start with nouns in the problem description; candidate classes are discovered, not prescribed'
  - id: p8
    zh: 迭代改进：卡片丢弃成本低，设计通过多轮角色扮演和评审逐步演化
    en: 'Iterative refinement: Cards are cheap to discard — designs are evolved through multiple rounds of role-playing and critique'
confusables:
  - term: grasp
    boundary:
      zh: GRASP (General Responsibility Assignment Software Patterns) 是一组分配职责的设计原则，不是用卡片做的协作练习
      en: GRASP (General Responsibility Assignment Software Patterns) is a set of principles for assigning responsibilities, not a card-based collaborative exercise.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Class-Responsibility-Collaboration Cards
    lang: en
    src: semantic-anchors
  - text: CRC Cards
    lang: en
    src: semantic-anchors
  - text: CRC Card Method
    lang: en
    src: semantic-anchors
  - text: Class-Responsibility-Collaborator Cards
    lang: en
    src: semantic-anchors
  - text: 索引卡片做类设计
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 面向对象设计卡片
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 类职责协作卡
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 卡片角色扮演设计
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: index card class design
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use CRC cards: one index card per class, with responsibilities on the left and collaborators on the right. Find classes from nouns in the problem, then role-play scenarios to validate and refine the design.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 CRC 卡片（CRC Cards）：每个类一张索引卡，左侧写职责，右侧写协作者。从问题描述的名词中找类，通过角色扮演走查场景来验证并迭代设计。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - grasp
    - gof-design-patterns
    - domain-driven-design
tasks:
  - id: code-pattern/library-design-session
    prompt: 'A team of four is starting the object design of a library''s book-lending system. Prepare the material and the plan for their first two-hour design session. Approach: {{term}}.'
    output: outline
    zh: 四人小组要开始设计图书馆借书系统的对象模型，为第一次两小时的设计会准备材料和流程，方法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:crc-cards
---

### Core concepts

- **Class:** The name of the class or object being modeled — one index card per class
- **Responsibilities:** What the class knows (data it holds) and what it does (behavior it provides) — listed on the left side of the card
- **Collaborators:** Other classes this class depends on to fulfill its responsibilities — listed on the right side of the card
- **Index cards as design medium:** Deliberately low-tech: physical cards keep design discussions lightweight, encourage discarding and rethinking, and prevent over-engineering
- **Role-playing scenarios:** Team members physically hold cards and walk through scenarios, simulating message passing between objects to validate design
- **Collaborative brainstorming:** Encourages cross-functional participation; everyone can contribute without needing deep technical background
- **Finding classes:** Start with nouns in the problem description; candidate classes are discovered, not prescribed
- **Iterative refinement:** Cards are cheap to discard — designs are evolved through multiple rounds of role-playing and critique

### When to use

- Early OO design phases — discovering classes, responsibilities, and relationships before writing code
- Collaborative design sessions where multiple stakeholders or developers shape the domain model
- Teaching object-oriented thinking by making abstract concepts tangible and interactive
- Validating design with LLMs by describing cards and role-playing request flows
- Lightweight architecture exploration before committing to a UML tool or full model

### Criticism and later changes

- The definition is intact — index cards with Class, Responsibilities, Collaborators, exactly as Beck & Cunningham published at OOPSLA 1989; the original paper is still hosted on Ward Cunningham's site
- The technique survives mainly as a teaching and workshop tool for object-oriented thinking — its original stated purpose ("A Laboratory for *Teaching* Object-Oriented Thinking") — and remains a defined entry in the Agile Alliance glossary; day-to-day design discussion has largely moved to whiteboard sketches and lightweight diagrams

### Key proponents

Ward Cunningham, Kent Beck ("A Laboratory For Teaching Object-Oriented Thinking", OOPSLA 1989)

Keywords: crc-cards, oop, object-oriented-design, brainstorming, collaborative-design, class-responsibility-collaboration
