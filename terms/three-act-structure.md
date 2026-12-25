---
id: mj-4j6dmw0t
slug: three-act-structure
name:
  zh: 三幕式结构
  en: Three-Act Structure
type: writing
domains:
  - writing/narrative
definition:
  zh: 把故事分成铺垫、对抗、结局三大段
  en: A narrative structure dividing a story into setup, confrontation, and resolution, roughly in a 25/50/25 proportion.
checklist:
  - id: p1
    zh: 第一幕“铺垫”：介绍主角、世界和现状，以引发事件将主角推入主要冲突结束（约占25%）
    en: 'Act 1 – Setup: Introduce protagonist, world, and status quo; ends with an Inciting Incident that propels the protagonist into the main conflict (~25% of story)'
  - id: p2
    zh: 第二幕“对抗”：主角追求目标，障碍不断升级；包含中点反转和一无所有时刻；最长（约占50%）
    en: 'Act 2 – Confrontation: Protagonist pursues goal while obstacles escalate; contains Midpoint Reversal and All-Is-Lost moment; longest act (~50% of story)'
  - id: p3
    zh: 第三幕“结局”：主角在最高风险下面对核心冲突的高潮，随后以尾声恢复新的平衡（约占25%）
    en: 'Act 3 – Resolution: Climax where protagonist faces the central conflict at maximum stakes, followed by denouement restoring a new equilibrium (~25% of story)'
  - id: p4
    zh: 引发事件：打破主角日常世界、推动故事展开的触发事件
    en: 'Inciting Incident: The triggering event that disrupts the protagonist''s ordinary world and sets the story in motion'
  - id: p5
    zh: 中点反转：第二幕的结构中心，主角从被动转为主动
    en: 'Midpoint Reversal: The structural centre of Act 2 where the protagonist shifts from reactive to proactive stance'
  - id: p6
    zh: 一无所有/至暗时刻：最后冲刺前的低谷，一切似乎无望
    en: 'All Is Lost / Dark Night: The low point immediately before the final push, where all seems hopeless'
  - id: p7
    zh: 高潮：主角与对立力量的决定性对决，解决核心冲突
    en: 'Climax: The decisive confrontation between protagonist and antagonist force resolving the central conflict'
confusables:
  - term: freytags-pyramid
    boundary:
      zh: 弗赖塔格金字塔分五个阶段，强调起承高潮和落幕的戏剧弧线
      en: Freytag's Pyramid has five stages, tracing a dramatic arc through rising action, climax and falling action.
    src: ai-draft-claude-sonnet-5-5
  - term: save-the-cat
    boundary:
      zh: Save the Cat 把故事细分为15个节拍并指定各自位置，比三幕更细
      en: Save the Cat splits the story into 15 positioned beats, far more granular than three acts.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Setup-Confrontation-Resolution
    lang: en
    src: semantic-anchors
  - text: Beginning-Middle-End
    lang: en
    src: semantic-anchors
  - text: Aristotelian Three-Act Structure
    lang: en
    src: semantic-anchors
  - text: 三幕剧
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 开头中间结尾结构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 铺垫对抗结局
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 好莱坞三幕
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: beginning middle end structure
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Structure the story in a Three-Act Structure: Act 1 setup ending with an inciting incident (~25%), Act 2 confrontation with a midpoint reversal and all-is-lost moment (~50%), Act 3 climax and resolution (~25%).'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用三幕式结构（Three-Act Structure）组织故事：第一幕铺垫并以引发事件收尾（约25%），第二幕对抗，含中点反转和一无所有时刻（约50%），第三幕高潮与结局（约25%）。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - heros-journey
    - freytags-pyramid
    - save-the-cat
    - fichtean-curve
    - story-circle-dan-harmon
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
upstream_key: semantic-anchors:three-act-structure
---

### Core concepts

- **Act 1 – Setup:** Introduce protagonist, world, and status quo; ends with an Inciting Incident that propels the protagonist into the main conflict (~25% of story)
- **Act 2 – Confrontation:** Protagonist pursues goal while obstacles escalate; contains Midpoint Reversal and All-Is-Lost moment; longest act (~50% of story)
- **Act 3 – Resolution:** Climax where protagonist faces the central conflict at maximum stakes, followed by denouement restoring a new equilibrium (~25% of story)
- **Inciting Incident:** The triggering event that disrupts the protagonist's ordinary world and sets the story in motion
- **Midpoint Reversal:** The structural centre of Act 2 where the protagonist shifts from reactive to proactive stance
- **All Is Lost / Dark Night:** The low point immediately before the final push, where all seems hopeless
- **Climax:** The decisive confrontation between protagonist and antagonist force resolving the central conflict

### When to use

- Structuring any narrative-driven content (fiction, screenplays, marketing copy, presentations)
- Checking whether a story has a balanced beginning, middle, and end
- Diagnosing pacing problems — too much setup, sagging middle, rushed ending
- Guiding LLMs to write or critique stories with classical dramatic structure

### Key proponents

Aristotle ("Poetics"), Syd Field ("Screenplay"), Robert McKee ("Story"), Blake Snyder ("Save the Cat!")

Keywords: storytelling, narrative, screenplay, plot, structure, fiction, three-acts, setup, confrontation, resolution
