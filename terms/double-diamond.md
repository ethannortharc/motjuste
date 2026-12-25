---
id: mj-p6kng6g9
slug: double-diamond
name:
  zh: 双钻模型
  en: Double Diamond
type: methodology
domains:
  - thinking/problem-solving
  - product/requirements
definition:
  zh: 先发散再收敛两轮，先找准问题再找出方案的设计流程
  en: 'A design process of two divergent-convergent cycles, Discover, Define, Develop, Deliver: first framing the right problem, then building the right solution.'
checklist:
  - id: p1
    zh: 两个钻石、四个阶段：发现 → 定义 → 开发 → 交付
    en: 'Two Diamonds, Four Phases: *Discover → Define → Develop → Deliver*.'
  - id: p2
    zh: 发现（发散，问题空间）：广泛调研，如访谈、观察、沉浸体验、数据分析
    en: 'Discover (Divergent, Problem Space): Broad research — interviews, observation, immersion, data analysis.'
  - id: p3
    zh: 定义（收敛，问题空间）：把调研结果提炼成清晰的问题陈述
    en: 'Define (Convergent, Problem Space): Synthesize findings into a sharp problem statement.'
  - id: p4
    zh: 开发（发散，方案空间）：产出大量候选方案，如草图、原型、共创工作坊
    en: 'Develop (Divergent, Solution Space): Generate many candidate solutions — sketches, prototypes, co-design workshops.'
  - id: p5
    zh: 交付（收敛，方案空间）：测试、打磨、发布
    en: 'Deliver (Convergent, Solution Space): Test, refine, ship.'
  - id: p6
    zh: 先做对的事，再把事做对：这是经典概括
    en: 'Design the Right Thing, Then Design the Thing Right: The canonical summary.'
  - id: p7
    zh: 先发散后收敛：每个阶段都要严格遵守
    en: 'Divergent Before Convergent: A hard discipline at every phase.'
  - id: p8
    zh: 迭代而非瀑布：两个钻石并非严格线性
    en: 'Iteration, Not Waterfall: The diamonds are not strictly linear.'
confusables:
  - term: mvp
    boundary:
      zh: MVP 是用最小可用产品验证假设的做法，不是先发散后收敛的完整设计流程
      en: MVP is shipping a minimal product to test assumptions, not a full diverge-converge design process
    src: ai-draft-claude-sonnet-5-5
  - term: xy-problem
    boundary:
      zh: XY 问题指只问自己想出的方案而没说真正问题，是一种误区，不是流程
      en: XY Problem is a pitfall of asking about a chosen solution instead of the real problem, not a process
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Double Diamond Design Process Model
    lang: en
    src: semantic-anchors
  - text: 4Ds Model
    lang: en
    src: semantic-anchors
  - text: Design Council Double Diamond
    lang: en
    src: semantic-anchors
  - text: 双钻设计流程
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 两个菱形的设计流程
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 发现定义开发交付
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 英国设计委员会双钻
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: two diamonds design process
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: discover define develop deliver
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Double Diamond: run Discover and Define to diverge then converge on the right problem, then Develop and Deliver to diverge then converge on the right solution. Iterate rather than proceeding strictly linearly.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用双钻模型（Double Diamond）：先用发现和定义阶段发散再收敛，找准问题；再用开发和交付阶段发散再收敛，得出方案。允许迭代，不必严格线性推进。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - jobs-to-be-done
    - problem-space-nvc
    - xy-problem
    - mvp
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:double-diamond
---

### Core concepts

- **Two Diamonds, Four Phases:** *Discover → Define → Develop → Deliver*. Each diamond is one divergent-convergent cycle. The first diamond explores and frames the *problem*; the second diamond explores and ships the *solution*.
- **Discover (Divergent, Problem Space):** Broad research — interviews, observation, immersion, data analysis. Goal: widen the understanding of what's actually going on, not jump to causes.
- **Define (Convergent, Problem Space):** Synthesize findings into a sharp problem statement. The famous slogan: *"Are we solving the right problem?"* — the diamond ends with a problem worth solving, not a list of features.
- **Develop (Divergent, Solution Space):** Generate many candidate solutions — sketches, prototypes, co-design workshops. Diverge widely before narrowing; resist solution fixation.
- **Deliver (Convergent, Solution Space):** Test, refine, ship. The chosen concept is iterated until it's production-ready; failed candidates are explicitly killed rather than left lingering.
- **Design the Right Thing, Then Design the Thing Right:** The canonical summary. The first diamond addresses "right thing" (problem worth solving); the second addresses "thing right" (solution that works).
- **Divergent Before Convergent:** A hard discipline at every phase. Premature convergence — picking the obvious problem or obvious solution — is the failure mode the model is designed to prevent.
- **Iteration, Not Waterfall:** The diamonds are not strictly linear. Learnings in Develop frequently send the team back to Discover or Define. The 2019 *Framework for Innovation* update made this explicit.
- **Mindsets and Principles:** The Design Council pairs the four phases with four principles (Put people first, Communicate visually and inclusively, Collaborate and co-create, Iterate, iterate, iterate) — the diamonds without the mindset is just process theater.

### When to use

- Framing UX or service design projects when the team is at risk of jumping to solutions
- Innovation workshops and design sprints — the diamonds give a shared visual model for sequencing divergent and convergent work
- Discovery phases of product development when the problem itself is not yet well understood
- Teaching design thinking — the model is more concrete than abstract "design thinking" because it names the four moves
- Communicating *why* a discovery phase is necessary to stakeholders who want to skip straight to delivery

### Key proponents

UK Design Council (originally published 2005; expanded as *Framework for Innovation* in 2019). Built on the divergent-convergent tradition of J.P. Guilford (1956) and Béla H. Bánáthy.

Keywords: design-thinking, problem-framing, divergent-convergent, ux, innovation
