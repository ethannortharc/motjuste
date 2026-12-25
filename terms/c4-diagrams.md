---
id: mj-9c6m73m0
slug: c4-diagrams
name:
  zh: C4 模型（C4 架构图）
  en: C4-Diagrams
type: methodology
domains:
  - engineering/architecture
definition:
  zh: 分四个层级由粗到细画软件架构的方框箭头图
  en: 'A set of simple boxes-and-arrows diagrams that describe software architecture at four zoom levels: context, container, component and code.'
checklist:
  - id: p1
    zh: 图分为四个嵌套的缩放层级：上下文、容器、组件、代码
    en: 'Diagrams exist at four nested zoom levels: context, container, component, code'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每一层都是对上一层某个元素的放大
    en: Each level zooms into one element of the level above
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 上下文层把系统画成单个方框，置于用户和外部系统之间
    en: Context level shows the system as a single box among users and external systems
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 容器指可独立运行或部署的单元，如应用和数据存储
    en: Containers are separately runnable or deployable units, such as apps and data stores
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 元素标注名称、类型和简述；箭头标明用途
    en: Elements carry a name, type and short description; arrows are labelled with purpose
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: four-plus-one-view-model
    boundary:
      zh: 4+1 视图模型按五种视角（逻辑、开发、进程、物理、场景）描述架构，而非按缩放层级
      en: The 4+1 View Model describes architecture from five viewpoints (logical, development, process, physical, scenarios), not zoom levels.
    src: ai-draft-claude-sonnet-5-5
  - term: arc42
    boundary:
      zh: arc42 是一套架构文档模板，C4 只是画图方法，二者可搭配使用
      en: arc42 is a whole documentation template, while C4 is only a diagramming approach; they can be combined.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: C4 Model for Software Architecture Diagrams
    lang: en
    src: semantic-anchors
  - text: 四层架构图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 架构缩放图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 上下文容器组件图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Simon Brown 架构图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: context container component code diagrams
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: zoomable software architecture diagrams
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Draw the architecture as C4 diagrams: System Context, Container, Component, and optionally Code levels. Use simple boxes and arrows, zoom in progressively, and tailor each diagram to its audience.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用 C4 模型（C4 Diagrams）画架构图：依次是系统上下文、容器、组件，以及可选的代码层。使用简单的方框和箭头，逐层放大，并按受众选择图。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - arc42
    - adr-according-to-nygard
    - domain-driven-design
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:c4-diagrams
---

### Core concepts

- **Four levels of abstraction:**
  - **Level 1 - Context:** System in its environment (users, external systems)
  - **Level 2 - Container:** Applications and data stores that make up the system
  - **Level 3 - Component:** Components within containers
  - **Level 4 - Code:** Class diagrams, entity relationships (optional)
- **Zoom in/out:** Progressive disclosure of detail
- **Simple notation:** Boxes and arrows, minimal notation overhead
- **Audience-appropriate:** Different diagrams for different stakeholders
- **Supplementary diagrams:** Deployment, dynamic views, etc.
- **Key Proponent:** Simon Brown

### When to use

- Communicating architecture to diverse stakeholders
- Onboarding new team members
- Architecture documentation and review
- Replacing or supplementing UML

### Criticism and later changes

- The four levels (System Context, Container, Component, Code) and the supporting diagrams (system landscape, dynamic, deployment) are stable; c4model.com remains actively maintained by Simon Brown with edits into 2026
- In September 2024 the site was rewritten from a single long page into a multi-page reference with new guidance (modelling microservices, queues and topics, a review checklist) — texts based on the old single page lack this guidance and the sharper line between diagramming and modelling that tools such as Structurizr draw

Keywords: C4, C4 model, architecture diagrams, context container component code, Simon Brown, visualization
