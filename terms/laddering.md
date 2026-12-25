---
id: mj-sjcvhr8q
slug: laddering
name:
  zh: 阶梯式访谈（Laddering）
  en: Laddering (Interview Technique)
type: methodology
domains:
  - product/requirements
definition:
  zh: 用连续追问，从产品特征问到用户深层价值的访谈法
  en: An interview technique that probes up and down from product attributes to consequences and personal values to map why they matter.
checklist:
  - id: p1
    zh: 手段-目的链：还原“属性→结果→价值”的链条，即产品具体特征、给用户带来的结果及其服务的个人价值
    en: 'Means-end chain: the interview rebuilds the chain from attribute to consequence to value: a feature, what it does for the person, and the personal value behind it'
  - id: p2
    zh: 向上追问：反复问“这对你为什么重要”，从属性经结果走向受访者深层目标和价值
    en: 'Laddering up: ask "Why is that important to you?" again and again, from attributes through consequences to the values underneath'
  - id: p3
    zh: 向下追问：用“怎么做”或“能举个例子吗”，从价值或抽象需求回到具体属性和可观察行为
    en: 'Laddering down: ask "How?" or "Can you give an example?" to come back from a value or an abstract need to concrete attributes and behaviour'
  - id: p4
    zh: 双向移动：熟练的访谈者在一次访谈中上下移动，描绘完整价值层级并验证各环节联系
    en: 'Both directions: a skilled interviewer moves up and down within one session, to map the whole hierarchy and check its links'
  - id: p5
    zh: 区别于五问法：五问法是单向找根因，沿一条因果链深挖到单一缺陷或系统原因
    en: 'Contrast with Five Whys: Five Whys is a unidirectional root-cause technique that drills down one causal chain to a single defect or systemic cause.'
  - id: p6
    zh: 层级价值图：汇总多位受访者的分析成果，连接共有的属性、结果和价值，用来找出主要的手段-目的路径
    en: 'Hierarchical value map: a graph over all respondents that links shared attributes, consequences and values, and shows the dominant paths'
  - id: p7
    zh: 软式与硬式：软式用自由的追问式个人访谈；硬式用结构化表格或问卷引导受访者逐级上行
    en: 'Soft vs. hard laddering: Soft laddering uses free, probe-driven personal interviews; hard laddering uses structured forms or surveys that force the respondent up the ladder.'
confusables:
  - term: five-whys
    boundary:
      zh: 五问法单向沿一条因果链深挖根因，而阶梯式访谈上下双向挖掘用户价值
      en: Five Whys drills one causal chain in a single direction to a root cause, whereas laddering moves both ways to map user values.
    src: ai-draft-claude-sonnet-5-5
  - term: jobs-to-be-done
    boundary:
      zh: JTBD 关注用户想完成的任务，不是追问属性到价值的访谈技巧
      en: JTBD focuses on the job a user wants done, not an interviewing technique linking attributes to values.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Means-End Laddering
    lang: en
    src: semantic-anchors
  - text: Laddering Interview
    lang: en
    src: semantic-anchors
  - text: 层层追问访谈
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 手段目的链访谈
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 一直问为什么重要
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 阶梯追问法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 价值阶梯访谈
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: means-end interviewing
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: keep asking why it matters
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: attribute to value interview
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Run a laddering interview: start from a product attribute, repeatedly ask "Why is that important to you?" to reach consequences and values, and ask "How?" to move back down. Record the attribute-consequence-value chains.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 进行阶梯式访谈（Laddering）：从产品属性出发，反复问“这对你为什么重要”以到达结果与价值，再用“怎么做”回到具体层面，并记录属性→结果→价值链。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - five-whys
    - jobs-to-be-done
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:laddering
---

### Core concepts

- **Means-end chain:** A laddering interview reconstructs the chain attribute -> consequence -> value: a concrete feature of a product or solution, the consequence it produces for the user, and the personal value that consequence serves. The chain is the unit of insight, not any single answer.
- **Laddering up:** Probe toward abstraction with "Why is that important to you?" repeatedly, climbing from attributes through consequences toward the respondent's underlying goals and values.
- **Laddering down:** Probe toward specifics with "How?" or "Can you give an example?" to move from a stated value or abstract need back down to concrete attributes and observable behaviour.
- **Bidirectional movement:** Unlike single-direction questioning, a skilled interviewer moves both up and down the ladder within one session to map the whole value hierarchy and to verify links.
- **Contrast with Five Whys:** Five Whys is a unidirectional root-cause technique that drills down one causal chain to a single defect or systemic cause. Laddering is bidirectional and surfaces a hierarchy of personal values and motivations, not a single root cause — it asks "why does this matter to *you*" (motivational), not "why did this fail" (causal).
- **Hierarchical value map:** The aggregate analytical output across respondents — a graph linking common attributes, consequences, and values, used to find the dominant means-end paths a design or message should target.
- **Soft vs. hard laddering:** Soft laddering uses free, probe-driven personal interviews; hard laddering uses structured forms or surveys that force the respondent up the ladder. Soft yields richer data, hard scales better and reduces interviewer bias.

### When to use

- Eliciting the *why* behind a stated requirement or feature request, when the surface ask hides a deeper goal
- User and customer research where motivations and personal values drive adoption
- Designing product messaging, positioning, or value propositions grounded in user values
- Prioritising features by tracing each back to the value it ultimately serves
- Moving an interview past superficial preferences toward actionable, goal-level insight

### Criticism and later changes

- Klaus G. Grunert and Suzanne C. Grunert, "Measuring subjective meaning structures by the laddering method: Theoretical considerations and methodological problems" (International Journal of Research in Marketing, 1995) — identify validity threats across data collection, coding, and analysis: respondents may produce post-hoc rationalisations rather than report real cognitive structures, and forced upward probing ("hard" laddering) cannot represent level-skipping chains that genuinely exist in memory.
- Practitioner accounts warn of interviewer-induced error: leading the respondent with suggestive probes ("Does that make you feel more successful?") and stopping too early by mistaking a consequence for a terminal value (User Intuition, "The Laddering Technique in Qualitative Research").
- Originating in 1950s-60s clinical Personal Construct Psychology, laddering crossed into marketing and consumer research via Reynolds and Gutman (1988) and is now standard in UX research, requirements elicitation, and brand strategy. The hard/soft distinction (Grunert and Grunert, 1995) remains the live methodological axis, with recent work extending laddering to online and remote interview settings.

### Key proponents

George Kelly (Personal Construct Psychology, 1955) and Dennis Hinkle (Ohio State PhD dissertation, 1965, "The change of personal constructs from the viewpoint of a theory of construct implications") originated laddering of constructs; Thomas J. Reynolds and Jonathan Gutman adapted it for means-end marketing research ("Laddering Theory, Method, Analysis, and Interpretation", Journal of Advertising Research, 1988)

Keywords: interview, elicitation, means-end, user-research, requirements
