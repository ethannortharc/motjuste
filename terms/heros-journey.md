---
id: mj-ghq2xcmn
slug: heros-journey
name:
  zh: 英雄之旅
  en: Hero's Journey
type: writing
domains:
  - writing/narrative
definition:
  zh: 主角离家历险、历经考验、携收获归来的叙事模板
  en: A storytelling structure where a hero leaves the ordinary world, faces trials and a central ordeal, then returns transformed.
checklist:
  - id: p1
    zh: 平凡世界：冒险开始前主角熟悉的环境，确立基线和利害
    en: 'Ordinary World: The hero''s familiar environment before the adventure begins; establishes baseline and stakes'
  - id: p2
    zh: 冒险召唤：促使或迫使主角离开平凡世界的触发事件
    en: 'Call to Adventure: The inciting event that invites or compels the hero to leave the ordinary world'
  - id: p3
    zh: 拒绝召唤：主角最初的犹豫抗拒，增加真实感并抬高利害
    en: 'Refusal of the Call: Hero''s initial hesitation or reluctance, adding realism and raising stakes'
  - id: p4
    zh: 遇见导师：主角遇到提供智慧、工具或信心的引路人
    en: 'Meeting the Mentor: The hero encounters a guide who provides wisdom, tools, or confidence'
  - id: p5
    zh: 跨越门槛：主角下定决心进入特殊世界，无法回头
    en: 'Crossing the Threshold: Hero commits and enters the Special World of the adventure — point of no return'
  - id: p6
    zh: 考验、盟友与敌人：主角在陌生世界中建立关系并应对障碍
    en: 'Tests, Allies, and Enemies: Hero navigates the unfamiliar world, building relationships and facing obstacles'
  - id: p7
    zh: 终极磨难／最深洞穴：核心危机，一次死而重生的蜕变经历
    en: 'Ordeal / Innermost Cave: The central crisis — a death-and-rebirth experience that transforms the hero'
  - id: p8
    zh: 获得奖赏（夺剑）：主角挺过磨难，得到知识、物品或化解等奖赏
    en: 'Reward (Seizing the Sword): Hero survives the ordeal and claims a reward (knowledge, object, resolution)'
confusables:
  - term: story-circle-dan-harmon
    boundary:
      zh: 故事圈是 Dan Harmon 把它简化成的八步循环
      en: Story Circle is Dan Harmon's simplified eight-step cycle adapted from this structure.
    src: ai-draft-claude-sonnet-5-5
  - term: three-act-structure
    boundary:
      zh: 三幕结构只把故事分为铺垫、对抗、结局三大块，不含导师、门槛等具体阶段
      en: Three-Act Structure only splits a story into setup, confrontation and resolution, without stages like mentor or threshold.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Monomyth
    lang: en
    src: semantic-anchors
  - text: Campbell's Monomyth
    lang: en
    src: semantic-anchors
  - text: The Writer's Journey (Vogler adaptation)
    lang: en
    src: semantic-anchors
  - text: 英雄旅程
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 主角冒险成长模板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 单一神话
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 主角出门历险再回家
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: hero's quest story structure
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: protagonist leaves home and returns changed
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: monomyth story template
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Structure the story as a Hero''s Journey: start in the Ordinary World, add a Call to Adventure and Refusal, a Mentor, crossing the Threshold, tests and allies, the central Ordeal, then the Reward and return.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 按英雄之旅（Hero's Journey）组织故事：从平凡世界开始，经历冒险召唤与拒绝、遇见导师、跨越门槛、考验与盟友、核心磨难，最后获得奖赏并归来。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - three-act-structure
    - story-circle-dan-harmon
    - freytags-pyramid
tasks:
  - id: writing/film-outline
    prompt: 'Write the plot outline of a feature film about a nurse on the night shift, as a list of major story beats in order, each with one or two sentences. Structure: {{term}}.'
    output: outline
    zh: 按顺序列出一部夜班护士题材长片的主要情节节点，每个一两句话，结构：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:heros-journey
---

### Core concepts

- **Ordinary World:** The hero's familiar environment before the adventure begins; establishes baseline and stakes
- **Call to Adventure:** The inciting event that invites or compels the hero to leave the ordinary world
- **Refusal of the Call:** Hero's initial hesitation or reluctance, adding realism and raising stakes
- **Meeting the Mentor:** The hero encounters a guide who provides wisdom, tools, or confidence
- **Crossing the Threshold:** Hero commits and enters the Special World of the adventure — point of no return
- **Tests, Allies, and Enemies:** Hero navigates the unfamiliar world, building relationships and facing obstacles
- **Ordeal / Innermost Cave:** The central crisis — a death-and-rebirth experience that transforms the hero
- **Reward (Seizing the Sword):** Hero survives the ordeal and claims a reward (knowledge, object, resolution)
- **The Road Back:** Hero begins the return, often pursued by consequences of the ordeal
- **Resurrection:** Final climactic test where hero is transformed — applying lessons from the journey
- **Return with the Elixir:** Hero returns to the ordinary world changed, bringing something of value back

### When to use

- Structuring transformation stories — character arcs where the protagonist changes fundamentally
- Identifying whether a narrative has mythic resonance and universal appeal
- Guiding LLMs to write archetypal stories or analyse existing myths and films
- Deepening character development by mapping each stage to internal transformation
- Marketing narratives positioning the customer as the hero

### Criticism and later changes

- Folklorists broadly reject the monomyth's claim to universality: Alan Dundes ("Folkloristics in the Twenty-First Century", Journal of American Folklore 118/470, 2005) called Campbell a "non-expert" whose pattern survives only by source-selection bias, and Barre Toelken noted Campbell "could construct a monomyth of the hero only by citing those stories that fit his preconceived mold" (overview with citations: Jeana Jorgensen, "Why Folklorists Hate Joseph Campbell's Work")
- David Brin (Salon, 1999) attacks the template's value system: the Campbellian demigod formula carries elitist, anti-democratic ideals
- Since Christopher Vogler's Disney memo turned Campbell into a screenwriting guide, forcing stories into the template has been blamed for predictable, interchangeable plots — defenders reply that Campbell described recurring mythic patterns, not a recipe

### Key proponents

Joseph Campbell ("The Hero with a Thousand Faces", 1949), Christopher Vogler ("The Writer's Journey", 1992)

Keywords: storytelling, monomyth, mythology, campbell, vogler, transformation, archetype, narrative, hero, call-to-adventure
