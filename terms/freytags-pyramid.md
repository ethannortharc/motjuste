---
id: mj-029tsq4d
slug: freytags-pyramid
name:
  zh: 弗莱塔格金字塔
  en: Freytag's Pyramid
type: writing
domains:
  - writing/narrative
definition:
  zh: 把戏剧分成五个阶段的情节结构图
  en: A five-stage dramatic structure—exposition, rising action, climax, falling action, dénouement—plotted as a pyramid, derived from Gustav Freytag's analysis of classical drama.
checklist:
  - id: p1
    zh: 开端（引入）：交代背景、主角和现状，引出触发冲突
    en: 'Exposition (Introduction): Establishes the setting, protagonist, and status quo; introduces the inciting conflict'
  - id: p2
    zh: 上升动作：一连串波折与冲突积累张力；主角追求目标，对立力量阻挠；风险不断升级
    en: 'Rising Action: A series of complications and conflicts build tension; protagonist pursues goal while antagonist force resists; stakes escalate'
  - id: p3
    zh: 高潮：张力最大的转折点；决定结局的对决或揭示
    en: 'Climax: The turning point of maximum tension; the decisive confrontation or revelation that determines the outcome'
  - id: p4
    zh: 下降动作：高潮的后果展开；悬而未决的线索开始收束；张力释放
    en: 'Falling Action: Consequences of the climax unfold; loose ends begin to resolve; tension releases'
  - id: p5
    zh: 结局（解决/灾难）：最终平衡，喜剧是恢复，悲剧是崩塌；收束所有线索
    en: 'Dénouement (Resolution / Catastrophe): Final equilibrium — either a restoration (comedy) or a tragic collapse (tragedy); loose ends are tied'
  - id: p6
    zh: 戏剧反讽：观众可能比主角知道更多，从而加强张力，是经典五幕剧的标志
    en: 'Dramatic irony: The audience may know more than the protagonist, heightening tension — a hallmark of classical five-act drama'
  - id: p7
    zh: 致命缺陷（hamartia）：推动悲剧走向的主角缺陷，是弗莱塔格原始分析的核心
    en: 'Hamartia: The protagonist''s fatal flaw that drives the tragic trajectory — central to Freytag''s original analysis of Shakespeare''s tragedies'
confusables:
  - term: three-act-structure
    boundary:
      zh: 三幕式把故事分为开端、对抗、结局三大块，不是五个阶段
      en: Three-Act Structure divides a story into setup, confrontation, and resolution, not five stages
    src: ai-draft-claude-sonnet-5-5
  - term: fichtean-curve
    boundary:
      zh: 弗赖塔格曲线直接从危机开场，用连续上升的危机推进，没有铺垫式开端
      en: The Fichtean Curve opens mid-crisis and escalates through successive crises, without a long expository opening
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Five-Act Structure
    lang: en
    src: semantic-anchors
  - text: Dramatic Arc
    lang: en
    src: semantic-anchors
  - text: Dramatic Pyramid
    lang: en
    src: semantic-anchors
  - text: Yorke's Five-Act Structure
    lang: en
    src: semantic-anchors
  - text: 五幕剧结构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 戏剧五段式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 故事起承转合金字塔
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 情节山峰图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: story pyramid
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Structure the story using Freytag''s Pyramid: exposition, rising action, climax, falling action, and dénouement. Build tension steadily to a single decisive climax, then release it and tie up loose ends.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用弗莱塔格金字塔（Freytag's Pyramid）组织故事：开端、上升动作、高潮、下降动作、结局。让张力稳步升至唯一的决定性高潮，再释放并收束所有线索。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - three-act-structure
    - heros-journey
    - fichtean-curve
    - save-the-cat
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
upstream_key: semantic-anchors:freytags-pyramid
---

### Core concepts

- **Exposition (Introduction):** Establishes the setting, protagonist, and status quo; introduces the inciting conflict
- **Rising Action:** A series of complications and conflicts build tension; protagonist pursues goal while antagonist force resists; stakes escalate
- **Climax:** The turning point of maximum tension; the decisive confrontation or revelation that determines the outcome
- **Falling Action:** Consequences of the climax unfold; loose ends begin to resolve; tension releases
- **Dénouement (Resolution / Catastrophe):** Final equilibrium — either a restoration (comedy) or a tragic collapse (tragedy); loose ends are tied
- **Dramatic irony:** The audience may know more than the protagonist, heightening tension — a hallmark of classical five-act drama
- **Hamartia:** The protagonist's fatal flaw that drives the tragic trajectory — central to Freytag's original analysis of Shakespeare's tragedies

### When to use

- Analysing classical plays, tragedies, and literary fiction
- Teaching the universal arc of dramatic tension to students or LLMs
- Diagnosing whether a story's climax is properly positioned at the midpoint
- Writing tragedy or dramatic fiction where the protagonist's flaw drives the collapse
- Understanding why Act 2 / Rising Action sags — it must contain escalating complications, not filler

### Criticism and later changes

- Novelist and writing professor Jane Alison (_Meander, Spiral, Explode_, 2019; excerpt at CRAFT) objects that the pyramid was never a general theory of stories — "Novels didn't exist for Aristotle and weren't Freytag's subject" — calls the swell-climax-collapse arc "masculo-sexual", and proposes waves, meanders, and spirals as equally valid narrative designs
- Freytag derived the model from five-act stage tragedy, not narrative in general; Chris Winkle (Mythcreants, 2024) argues it "isn't really applicable to modern stories"
- Defenders such as TD Storm (Storm Writing School) counter that, read as Freytag intended — an analysis of classical drama — it is a descriptive lens; the criticism properly targets its later misuse as a universal template

### Key proponents

Gustav Freytag ("Die Technik des Dramas", 1863); John Yorke ("Into the Woods", 2013) — modern expansion linking Freytag to neuroscience of narrative

Keywords: storytelling, drama, five-act, pyramid, freytag, exposition, rising-action, climax, falling-action, denouement, tragedy, classical
