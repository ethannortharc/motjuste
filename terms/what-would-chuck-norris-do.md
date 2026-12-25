---
id: mj-7skh6jj2
slug: what-would-chuck-norris-do
name:
  zh: WWCND（切克·诺里斯会怎么做）
  en: What Would Chuck Norris Do? (WWCND)
type: methodology
domains:
  - thinking/problem-solving
definition:
  zh: 借硬汉形象逼自己快速拍板的决策提示法
  en: A prompting technique that has the model adopt a decisive tough-guy persona so it stops hedging and commits to one answer.
checklist:
  - id: p1
    zh: 在提示中以果断的查克·诺里斯形象作为锚点
    en: Invokes a decisive Chuck Norris persona in the prompt
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 输出给出单一明确的建议，而非多个选项
    en: Output commits to one clear recommendation instead of a list of options
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 去除含糊其辞、免责声明与两面平衡
    en: Hedging, caveats and both-sides balancing are cut away
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 用于打破决策瘫痪或过度对冲的回答，而非增加分析
    en: Used to break decision paralysis or over-hedged answers, not to add analysis
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 人设是为了果断而不是专业：提示词不把模型设定为领域专家，也不要求列利弊
    en: 'The persona is there for decisiveness, not expertise: the prompt does not cast the model as a domain expert or ask for pros and cons'
    src: ai-draft-claude-opus-5-5
confusables:
  - term: devils-advocate
    boundary:
      zh: 魔鬼代言人是故意唱反调、检验已有决定；WWCND 是先拍板
      en: Devil's Advocate argues against a decision to stress-test it; WWCND is what makes the commitment first.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: What Would Chuck Norris Do?
    lang: en
    src: semantic-anchors
  - text: WWCND
    lang: en
    src: semantic-anchors
  - text: Chuck Norris framing
    lang: en
    src: semantic-anchors
  - text: What would Chuck do?
    lang: en
    src: semantic-anchors
  - text: 硬汉式拍板法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 别纠结直接决定
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 查克·诺里斯提问法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 果断决策提示
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: decisive persona prompt
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: stop hedging and decide
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply What Would Chuck Norris Do (WWCND): drop the hedging, pick one option, and give a single decisive recommendation with a brief reason. Use it only when the options are close and delay costs more than a suboptimal pick.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请使用 What Would Chuck Norris Do（WWCND）：不要再含糊其辞，只选一个方案，给出明确推荐和简短理由。仅在方案差异很小、拖延代价更大时使用。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - devils-advocate
    - kiss-principle
    - yagni
    - occams-razor
tasks:
  - id: methodology/settle-database-choice
    prompt: 'A developer keeps going back and forth between PostgreSQL and MongoDB for a recipe-sharing side project. Write the prompt you would give an LLM to settle the question, followed by the kind of answer it should produce. Approach: {{term}}. Reply with the prompt and the answer only.'
    output: text
    zh: 一位开发者给菜谱分享的业余项目选 PostgreSQL 还是 MongoDB，一直拿不定主意。写出你会给大模型的提示词，以及它应给出的那种回答，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-opus-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:what-would-chuck-norris-do
---

### When to use

- Breaking decision paralysis — teams stuck in a prolonged trade-off debate where any reasonable commitment is better than continued deliberation
- Counter-balancing excessive hedging — when a previous answer is multi-optioned to the point of uselessness, apply WWCND to collapse to a recommendation
- Architecture or technology picks where the differences are marginal and the cost of not deciding exceeds the cost of a suboptimal pick
- Pairing with Devil's Advocate — WWCND commits, Devil's Advocate then stress-tests the commitment. Together they avoid both paralysis and overcommitment.

### When not to use

- Situations that call for calibrated judgment between genuinely different outcomes — the persona's bias towards commitment can underweight nuance

### Key proponents

Ian Spector, _The Truth About Chuck Norris_ (Gotham Books, 2007); Ian Spector and Chuck Norris, _The Official Chuck Norris Fact Book_ (Thomas Nelson, 2009) — co-authored with Norris.

Keywords: decisiveness, commitment, action-bias, disposition, meme-anchor
