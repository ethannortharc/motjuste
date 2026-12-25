---
id: mj-vr01b2wk
slug: decisional-balance-sheet
name:
  zh: 决策平衡单
  en: Decisional Balance Sheet
type: methodology
domains:
  - thinking/problem-solving
  - business/strategy
definition:
  zh: 把选项的得失按几类后果列出并加权，帮人理清决定
  en: A decision tool that lists each option's gains and losses across categories, weighted by importance, to surface concerns and ease ambivalence.
checklist:
  - id: p1
    zh: 四格矩阵：Janis 与 Mann 的完整形式对每个选项列出四类后果：自己的实际得失、他人的实际得失、自我认可与否、他人认可与否
    en: 'Four-Cell Matrix: For each option, the Janis & Mann form lists practical gains and losses for oneself, practical gains and losses for others, self-approval or disapproval, and approval or disapproval from others.'
    src: ai-draft-claude-opus-5-5
  - id: p2
    zh: 每个选项都单独列：每个备选项（包括维持现状）都列出得失，而不只列改变的利弊
    en: 'Every Option Gets Its Own Column: Gains and losses are listed for each alternative, including staying with the current situation, not only the pros and cons of the change.'
    src: ai-draft-claude-opus-5-5
  - id: p3
    zh: 加权：每一条目按重要性给出数值权重
    en: 'Weighting: Each entry gets a numeric weight reflecting its importance.'
  - id: p4
    zh: 化解矛盾心理：主要目的不是算分，而是挖出决策者尚未说清的顾虑
    en: 'Resolving Ambivalence: The artifact''s primary purpose is *not* arithmetic but surfacing concerns the decider has not yet articulated.'
  - id: p5
    zh: 标出拿不准的条目：决策者标记自己不确定或不舒服的条目，决定前先核实，因为没说出口的疑虑最会扭曲判断
    en: 'Uncertain Entries Are Marked: The decider flags entries they are unsure or uneasy about and checks them before deciding, since unspoken doubts are what distort the choice.'
    src: ai-draft-claude-opus-5-5
confusables:
  - term: pugh-matrix
    boundary:
      zh: Pugh 矩阵按统一标准把多个方案与基准逐项比较，而非列出个人得失与认可
      en: Pugh matrix scores several options against a baseline on common criteria, rather than listing personal and social gains and losses.
    src: ai-draft-claude-sonnet-5-5
  - term: moscow
    boundary:
      zh: MoSCoW 把需求分为必须、应该、可以、不要，是优先级分类而非利弊权衡
      en: MoSCoW sorts requirements into must/should/could/won't priorities, not weighing pros and cons of options.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Benjamin Franklin Analysis
    lang: en
    src: semantic-anchors
  - text: Moral Algebra
    lang: en
    src: semantic-anchors
  - text: Pros-and-Cons Sheet
    lang: en
    src: semantic-anchors
  - text: 利弊清单
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 优缺点对比表
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 富兰克林决策法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 权衡得失表
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: pros and cons 表
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: pros and cons list
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Franklin's moral algebra
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Build a Decisional Balance Sheet: for each option list gains and losses for self, for significant others, self-approval and others'' approval, weight each entry, and use it to surface unspoken concerns rather than just tally votes.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 制作决策平衡单（Decisional Balance Sheet）：对每个选项列出对自己、对重要他人的得失以及自我认可与他人认可，给每条加权，用来挖出未说出口的顾虑，而不是简单数票。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - pugh-matrix
    - adr-according-to-nygard
    - moscow
tasks:
  - id: methodology/job-offer
    prompt: 'A software engineer is deciding whether to accept a job offer from a startup or stay in a stable job at a bank. Write the worksheet you would give them, with brief instructions. Method: {{term}}.'
    output: outline
    zh: 一位工程师在考虑去创业公司还是留在银行的稳定岗位，写一份给这位工程师用的决策表和简短使用说明，方法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:decisional-balance-sheet
---

### Core concepts

- **Four-Cell Matrix:** The full Janis & Mann form has four categories of consequence for each alternative — *utilitarian gains/losses for self*, *utilitarian gains/losses for significant others*, *self-approval/disapproval*, and *approval/disapproval from others*. Stretches "pros and cons" beyond instrumental outcomes into identity and social cost.
- **Simplified Two-Column Form:** The everyday "pros vs cons" list popularised by Benjamin Franklin (1772 letter to Joseph Priestley). Strictly a degenerate case of the four-cell matrix — useful for quick decisions, lossy for complex ones.
- **Weighting:** Each entry gets a numeric weight reflecting its importance. The decision is *not* a vote count — the discipline is to make trade-offs explicit, not to mechanise the choice.
- **Resolving Ambivalence:** The artifact's primary purpose is *not* arithmetic but surfacing concerns the decider has not yet articulated. Listing the cons of a tempting option, or the pros of the rejected one, breaks the "all pros, no cons" framing that drives impulsive decisions.
- **Decisional Conflict:** Janis & Mann's parent theory; high-stakes decisions produce stress that distorts judgment. The balance sheet is one of several debiasing techniques alongside vigilant information search and contingency planning.
- **Motivational Interviewing Variant:** In the Prochaska–DiClemente *Stages of Change* model and Miller & Rollnick's *Motivational Interviewing*, the balance sheet is used to elicit change-talk: the client *says* the cons of staying the same and the pros of changing — moving them through ambivalence rather than persuading them.
- **Limits:** The model is *deliberative*, not intuitive. It works poorly under time pressure and for decisions dominated by uncertainty (where Pugh Matrix or scenario-based methods fit better). It also doesn't surface options that aren't on the list — separate from the option-generation step.

### When to use

- Personal or career decisions where the alternatives are roughly comparable and the deciding factor is the decider's own clarity
- Coaching conversations where the client is *stuck in ambivalence* — the four-cell version surfaces concerns the simple pros/cons list misses
- Pre-mortem variant: pre-listing the "approval/disapproval from others" cell often predicts political resistance the team forgot to address
- Motivational Interviewing settings — health behaviour, addiction recovery, career changes
- Decision documentation in low-formality contexts where a full ADR is overkill but "we considered the alternatives" must be visible

### Key proponents

Irving Janis & Leon Mann ("Decision Making: A Psychological Analysis of Conflict, Choice, and Commitment", 1977 — the formal four-cell model). Benjamin Franklin (1772 letter, "moral algebra" — the informal pros/cons ancestor). William R. Miller & Stephen Rollnick ("Motivational Interviewing", 1991) for the clinical adaptation.

Keywords: decision-making, pros-cons, ambivalence, motivational-interviewing
