---
id: mj-mwwerzhd
slug: addie-model
name:
  zh: ADDIE 模型
  en: ADDIE Model
type: methodology
domains:
  - thinking/knowledge
definition:
  zh: 分析、设计、开发、实施、评估五阶段的教学设计流程
  en: A generic five-phase process for planning, building and judging training courses and other learning materials.
checklist:
  - id: p1
    zh: 分析：明确教学问题，识别需求、受众特征、学习目标、限制条件和现有知识差距
    en: 'Analysis: Clarify the instructional problem; identify needs, audience characteristics, learning goals, constraints, and the existing knowledge gap'
  - id: p2
    zh: 设计：定义可衡量的学习目标、评估工具、内容结构和媒体选择，即制作材料前的蓝图
    en: 'Design: Define measurable learning objectives, assessment instruments, content structure, and media selection — the blueprint produced before any materials are built'
  - id: p3
    zh: 开发：按设计蓝图制作学习材料（内容、脚本、媒体、技术），包括试点测试
    en: 'Development: Build and assemble the actual learning materials (content, storyboards, media, technology) against the design blueprint; includes pilot testing'
  - id: p4
    zh: 实施：交付教学，培训讲师、准备学员，并在目标环境中运行
    en: 'Implementation: Deliver the instruction — train facilitators, prepare learners, and run the program in its intended environment'
  - id: p5
    zh: 评估：通过形成性（各阶段持续）和总结性（最终结果）评估衡量效果，常与柯氏四级搭配
    en: 'Evaluation: Assess effectiveness through both formative (ongoing, each phase) and summative (final outcome) evaluation; frequently paired with Kirkpatrick''s four levels'
  - id: p6
    zh: 迭代而非严格瀑布：最初是顺序的，现代 ADDIE 是循环动态的，评估会反馈到每个阶段
    en: 'Iterative, not strictly waterfall: Though originally sequential, modern ADDIE is drawn as a cyclical, dynamic process where Evaluation feeds back into every phase'
confusables:
  - term: blooms-taxonomy
    boundary:
      zh: 布鲁姆分类法是学习目标的认知层级分类，不是课程开发流程
      en: Bloom's Taxonomy classifies cognitive levels of learning objectives; it is not a development process.
    src: ai-draft-claude-sonnet-5-5
  - term: double-diamond
    boundary:
      zh: 双钻模型是设计问题发现与解决的流程，不专用于教学开发
      en: Double Diamond is a design process for discovering and solving problems, not specific to instruction.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: ADDIE
    lang: en
    src: semantic-anchors
  - text: Instructional Systems Design (ISD)
    lang: en
    src: semantic-anchors
  - text: Analysis, Design, Development, Implementation, Evaluation
    lang: en
    src: semantic-anchors
  - text: 教学设计五步法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 分析设计开发实施评估
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 课程开发流程
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 培训课程设计流程
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: instructional design process
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: five-phase course design
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the ADDIE model: move through Analysis, Design, Development, Implementation and Evaluation, with measurable objectives in Design and evaluation feeding back into every phase.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用 ADDIE 模型（ADDIE Model）：依次经过分析、设计、开发、实施、评估五阶段，在设计阶段定义可衡量目标，并让评估反馈到每个阶段。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - blooms-taxonomy
    - 4mat
    - feynman-technique
    - double-diamond
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:addie-model
---

### Core concepts

- **Analysis:** Clarify the instructional problem; identify needs, audience characteristics, learning goals, constraints, and the existing knowledge gap
- **Design:** Define measurable learning objectives, assessment instruments, content structure, and media selection — the blueprint produced before any materials are built
- **Development:** Build and assemble the actual learning materials (content, storyboards, media, technology) against the design blueprint; includes pilot testing
- **Implementation:** Deliver the instruction — train facilitators, prepare learners, and run the program in its intended environment
- **Evaluation:** Assess effectiveness through both formative (ongoing, each phase) and summative (final outcome) evaluation; frequently paired with Kirkpatrick's four levels
- **Iterative, not strictly waterfall:** Though originally sequential, modern ADDIE is drawn as a cyclical, dynamic process where Evaluation feeds back into every phase

### When to use

- Designing structured training, courses, or learning materials from scratch
- Producing documentation or onboarding programs that require measurable learning outcomes
- Coaching or consulting engagements that build organizational capability
- Establishing a shared vocabulary for an instructional-design or e-learning team
- Prompting an LLM to scaffold a curriculum or training plan along defined phases

### Criticism and later changes

- Roundtable Learning, "What is the ADDIE Model? Strengths & Weaknesses" — criticizes ADDIE for its linear nature, overly-detailed approach, and the time required to create and implement it; defects surface only in late phases
- Michael Allen / Allen Interactions, "SAM: A Rapid Design And Development Model" (eLearning Industry) — calls ADDIE "rigid and too linear," "slow to evaluate," and burdened by the "waterfall nature of execution"; proposes SAM (Successive Approximation Model), a rapid, iterative, agile alternative that always keeps something usable in front of learners
- Broader discourse pairs this with Agile / rapid-prototyping instructional design as the modern answer to ADDIE's front-loaded sequencing
- Still the most widely taught ISD framework, but increasingly presented as iterative rather than strict waterfall; Branch's 2009 codification (Springer) is the common modern reference
- SAM and Agile ID are the main contemporary alternatives for fast-moving, multimedia, and online-learning projects (ADDIE model, Wikipedia)

### Key proponents

Florida State University's Center for Educational Technology (~1975, for the US Army, later all US armed forces via the IPISD framework); Robert Maribe Branch ("Instructional Design: The ADDIE Approach", Springer, 2009) — a key modern codification. ADDIE is a generic label for the ISD process rather than a single-author model.

Keywords: instructional-design, training, learning-design, evaluation, education
