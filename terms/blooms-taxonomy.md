---
id: mj-bbxhg8k5
slug: blooms-taxonomy
name:
  zh: 布鲁姆分类法
  en: Bloom's Taxonomy
type: writing
domains:
  - communication/presentation
definition:
  zh: 把学习目标按认知难度分成六级的体系
  en: A hierarchy of six cognitive levels describing what a learner can do with knowledge, from remembering up to creating.
checklist:
  - id: p1
    zh: 六个认知层级：按学习者能用知识做什么，由低阶到高阶排列：记忆、理解、应用、分析、评价、创造
    en: 'Six cognitive levels: A hierarchy of *what a learner can do* with knowledge, from lower-order to higher-order — Remember, Understand, Apply, Analyze, Evaluate, Create.'
  - id: p2
    zh: 记忆：从记忆中提取事实，如回忆、识别、列举、命名
    en: 'Remember: Retrieve facts from memory — recall, recognise, list, name.'
  - id: p3
    zh: 理解：建构意义，如用自己的话解释、总结、改写、举例
    en: 'Understand: Construct meaning — explain in one''s own words, summarise, paraphrase, give an example.'
  - id: p4
    zh: 应用：在新情境中使用知识，如执行、实现、解决新问题
    en: 'Apply: Use knowledge in a new situation — execute, implement, solve a fresh case.'
  - id: p5
    zh: 分析：把整体拆成部分并看清关系，如区分、归因、找边界情况、追溯因果
    en: 'Analyze: Break a whole into parts and see how they relate — differentiate, attribute, find the edge cases, trace cause to effect.'
  - id: p6
    zh: 评价：依据标准做判断，如批评、权衡取舍、为决定辩护
    en: 'Evaluate: Judge against criteria — critique, weigh trade-offs, defend a decision.'
  - id: p7
    zh: 创造：把部分组合成新事物，如设计、构建、产出可用方案
    en: 'Create: Assemble parts into something new — design, build, generate a working solution.'
  - id: p8
    zh: 每级对应动词：每个层级有各自可衡量的动词，把含糊目标（“理解递归”）变成可检验的目标（“实现一个递归……”）
    en: 'Action verbs per level: each level has its own measurable verbs, which turn a vague aim ("understand recursion") into one that can be tested ("implement a recursive function")'
confusables:
  - term: feynman-technique
    boundary:
      zh: 费曼技巧是用简单语言讲解来学习的方法，不是分层的目标体系
      en: The Feynman Technique is a learn-by-explaining method, not a tiered framework of objectives.
    src: ai-draft-claude-sonnet-5-5
  - term: socratic-method
    boundary:
      zh: 苏格拉底式提问是通过连续提问引导思考的对话方式，不是认知层级分类
      en: The Socratic Method guides thinking through questioning dialogue, not a classification of cognitive levels.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Taxonomy of Educational Objectives, Cognitive Domain (Revised 2001)
    lang: en
    src: semantic-anchors
  - text: Bloom's Revised Taxonomy
    lang: en
    src: semantic-anchors
  - text: Anderson & Krathwohl Taxonomy
    lang: en
    src: semantic-anchors
  - text: 认知六层次
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 记忆到创造的金字塔
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 教育目标分类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 学习目标分级
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: six levels of learning
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: remember understand apply analyze evaluate create
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Structure the learning objectives using Bloom''s Taxonomy: progress through Remember, Understand, Apply, Analyze, Evaluate and Create. Give each objective a measurable action verb matching its level.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用布鲁姆分类法（Bloom's Taxonomy）组织学习目标：依次覆盖记忆、理解、应用、分析、评价、创造六级，并为每个目标配上对应层级的可衡量动词。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - 4mat
    - feynman-technique
    - socratic-method
    - diataxis-framework
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:blooms-taxonomy
---

### Core concepts

- **Six cognitive levels:** A hierarchy of *what a learner can do* with knowledge, from lower-order to higher-order — Remember, Understand, Apply, Analyze, Evaluate, Create. Higher levels presuppose the lower ones.
- **Remember:** Retrieve facts from memory — recall, recognise, list, name. The floor, not the goal.
- **Understand:** Construct meaning — explain in one's own words, summarise, paraphrase, give an example. *Understanding is not yet mastery.*
- **Apply:** Use knowledge in a new situation — execute, implement, solve a fresh case. The first level that proves transfer beyond the example taught.
- **Analyze:** Break a whole into parts and see how they relate — differentiate, attribute, find the edge cases, trace cause to effect.
- **Evaluate:** Judge against criteria — critique, weigh trade-offs, defend a decision.
- **Create:** Assemble parts into something new — design, build, generate a working solution.
- **Action verbs per level:** Each level has its own measurable verbs, which is what turns a vague aim ("understand recursion") into a testable objective ("*implement* a recursive traversal", "*analyse* why this base case prevents infinite recursion").
- **The 2001 revision:** Anderson & Krathwohl turned Bloom's 1956 nouns into verbs and reordered the top two (the original ended Synthesis → Evaluation; the revision ends Evaluate → *Create*). They also added a second axis — the *knowledge dimension* (factual, conceptual, procedural, metacognitive) — yielding a two-dimensional taxonomy table.
- **A heuristic, not a law:** The hierarchy is a design aid, not a strict ladder — real tasks mix levels, and Evaluate-vs-Create ordering is debated. Its value is forcing assessment *above* mere recall, not literal sequencing.

### When to use

- Writing learning objectives so they name a verifiable cognitive level, not a vague "know about"
- Designing assessments and quizzes that target higher-order thinking (Apply, Analyze) instead of recall
- Defining what "demonstrated understanding" means — set the gate at Apply/Analyze, not Remember
- Reviewing training material or documentation for whether it only informs or also builds skill
- LLM prompting: "Write quiz questions at the Apply and Analyze levels of Bloom's Taxonomy"

### When not to use

- As a rigid linear sequence every lesson must climb in order — it is a design lens, not a script
- For affective or motor learning — the cognitive taxonomy does not cover attitudes (affective domain) or physical skills (psychomotor domain)

### Criticism and later changes

- Two versions circulate: the original 1956 framework (Bloom et al.) uses *nouns* — Knowledge, Comprehension, Application, Analysis, Synthesis, Evaluation — while the 2001 revision described above uses *verbs* and puts Create at the top. The standard citable summary of the differences is Krathwohl, "A Revision of Bloom's Taxonomy: An Overview" (Theory Into Practice 41(4), 2002)
- Name the version explicitly: "revised Bloom's taxonomy (Anderson/Krathwohl 2001)" or "original Bloom's taxonomy (1956)"

### Key proponents

Benjamin Bloom et al. ("Taxonomy of Educational Objectives", 1956); Lorin Anderson & David Krathwohl ("A Taxonomy for Learning, Teaching, and Assessing", 2001 revision)

Keywords: blooms-taxonomy, learning-objectives, cognitive-levels, higher-order-thinking, assessment, didactics, education
