---
id: mj-jjzrthmm
slug: dreyfus-skill-acquisition
name:
  zh: 德雷福斯技能习得模型
  en: Dreyfus Model of Skill Acquisition
type: methodology
domains:
  - thinking/knowledge
definition:
  zh: 把技能从新手到专家分成五个阶段的模型
  en: A model describing skill growth in five stages, from novice to expert, moving from rigid rule-following to intuitive mastery.
checklist:
  - id: p1
    zh: 按顺序列出五个阶段：新手、进阶初学者、胜任者、精通者、专家
    en: 'Names five stages in order: novice, advanced beginner, competent, proficient, expert'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 进步体现为从死板、脱离情境的规则转向直觉化、依情境的判断
    en: Progress is from rigid, context-free rules to intuitive, context-sensitive judgment
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 胜任阶段的标志是有意识的规划及对结果的个人责任感
    en: Competent stage is marked by conscious planning and personal responsibility for outcomes
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 精通者整体感知情境但仍分析决策；专家则凭直觉行动
    en: Proficient perceives situations holistically but still decides analytically; expert acts intuitively
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 各阶段所需指导不同：新手需要步骤配方，专家需要整体情境
    en: 'Guidance differs per stage: recipes for novices, holistic context for experts'
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: blooms-taxonomy
    boundary:
      zh: 布鲁姆分类法按认知层次划分学习目标，不描述技能随经验变得直觉化的阶段
      en: Bloom's Taxonomy ranks cognitive levels of learning goals, not stages of skill becoming intuitive with experience
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Dreyfus model
    lang: en
    src: semantic-anchors
  - text: Five-Stage Model of Adult Skill Acquisition
    lang: en
    src: semantic-anchors
  - text: Novice-to-Expert model
    lang: en
    src: semantic-anchors
  - text: 新手到专家五阶段
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 技能五级模型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 从菜鸟到专家的阶段
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 德雷福斯模型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: novice to expert stages
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: five stages of skill levels
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Dreyfus Model of Skill Acquisition: identify whether the learner is Novice, Advanced Beginner, Competent, Proficient or Expert, and match the guidance to that stage, with explicit rules for novices and holistic context for experts.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用德雷福斯技能习得模型（Dreyfus Model of Skill Acquisition）：先判断学习者处于新手、进阶初学者、胜任者、熟练者还是专家阶段，再匹配指导方式：新手给明确规则，专家给整体情境。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - blooms-taxonomy
    - feynman-technique
    - 4mat
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:dreyfus-skill-acquisition
---

### Core concepts

- **Five stages:**
  - **Novice:** Follows context-free rules rigidly; recognizes no situational nuance; needs explicit instructions
  - **Advanced Beginner:** Applies situational maxims drawn from experience; still rule-oriented but starts reading context
  - **Competent:** Plans consciously and sets goals; copes with complexity by deliberately choosing what matters; feels responsibility for outcomes
  - **Proficient:** Perceives situations holistically; intuition emerges, though responses are still decided analytically
  - **Expert:** Acts with fluid, intuitive mastery; perception and action merge; deliberates only when something unfamiliar appears
- **Analytical-to-intuitive progression:** Skill develops from detached rule-following toward involved, intuitive pattern recognition — not by accumulating more rules
- **Stage-matched instruction:** Each stage needs a different kind of guidance; novices want rules and recipes, experts want holistic context and are hindered by step-by-step rules

### When to use

- Calibrating teaching or explanation depth to a learner's stage
- Designing mentoring and onboarding paths that move people from rules to intuition
- Diagnosing why rule-heavy documentation helps novices but frustrates experts
- Structuring competency frameworks and skill matrices for a team
- Framing how an LLM should adjust the granularity of its guidance to the user's expertise

### Criticism and later changes

- Fernand Gobet and Philippe Chassy, "The Dreyfus model of clinical problem-solving skills acquisition: a critical perspective" and their 2008 paper in the _International Journal of Nursing Studies_ (45: 129-139) — argue there is no empirical evidence for discrete stages in the development of expertise, and that experts in fact use slow analytical problem-solving (e.g. look-ahead search in chess), contrary to the model's "experts act only intuitively" claim; they propose an alternative theory of intuition based on chunking

### Key proponents

Stuart E. and Hubert L. Dreyfus, "A Five-Stage Model of the Mental Activities Involved in Directed Skill Acquisition" (1980, UC Berkeley Operations Research Center for the U.S. Air Force Office of Scientific Research); applied to nursing by Patricia Benner ("From Novice to Expert", 1984) and to software by Andy Hunt ("Pragmatic Thinking and Learning: Refactor Your Wetware", 2008)

Keywords: skill-acquisition, learning, expertise, mentoring, competence
