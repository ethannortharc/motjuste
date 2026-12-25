---
id: mj-yxxvbcm0
slug: premortem
name:
  zh: 事前验尸
  en: Premortem
type: methodology
domains:
  - thinking/problem-solving
  - business/strategy
definition:
  zh: 假设计划已失败，倒推失败原因的团队演练
  en: A team exercise that assumes a plan has already failed and asks everyone to explain why, surfacing risks before committing.
checklist:
  - id: p1
    zh: 设定为计划已经失败
    en: Failure assumed as already happened
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 提问是“失败了，为什么”，而非“可能出什么错”
    en: Asked as 'it failed, why?'
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 成员各自独立写出原因
    en: Members write reasons independently
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 在公开承诺决策之前进行
    en: Run before the decision is committed
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 产出用于修改计划
    en: Outputs modify the plan
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: fmea
    boundary:
      zh: FMEA 自下而上逐项列出部件失效并打分，而事前验尸是假设整体失败后的团队想象
      en: FMEA systematically lists component failures and rates them; premortem imagines overall failure in a team session.
    src: ai-draft-claude-sonnet-5-5
  - term: devils-advocate
    boundary:
      zh: 魔鬼代言人由个人刻意唱反调，事前验尸让所有人假设已失败并找原因
      en: Devil's Advocate has one person argue against the plan; premortem has everyone explain an assumed failure.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Project Premortem
    lang: en
    src: semantic-anchors
  - text: Pre-mortem
    lang: en
    src: semantic-anchors
  - text: prospective hindsight exercise
    lang: en
    src: semantic-anchors
  - text: 事前复盘
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 假设失败倒推
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 提前想象项目失败
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 事前诸葛亮会
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: imagine the project failed exercise
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: pre-mortem meeting
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Run a premortem: assume the plan has already failed and ask each person to independently write why it failed. Do it before commitment, then revise the plan from the findings.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 进行事前验尸（Premortem）：假设计划已经失败，让每个人独立写下失败原因。在正式承诺前进行，并据此修改计划。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - five-whys
    - second-order-thinking
    - devils-advocate
    - cynefin-framework
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:premortem
---

### When to use

- Before committing to a plan that is hard to reverse -- a migration, a re-platforming, a fixed-date release
- When a team has converged suspiciously fast and nobody is arguing
- When the people who see the risks report to the people who made the plan
- As a complement to a risk register: the register lists known risks, the premortem generates the ones nobody wrote down

### Common misreadings

- *Softening the question.* Asking "what could go wrong?" instead of "it failed -- why?" reverts the exercise to ordinary risk brainstorming and loses the effect the technique is named for.
- *Treating it as pessimism.* The purpose is to license dissent, not to kill the plan. It usually ends with a modified plan, not a cancelled one.
- *Running it after the decision.* Once commitment is public, the findings have nowhere to go.

### Criticism and later changes

- *The evidence chain is weaker than the citation suggests.* Behavioural economist Jason Collins documents that the widely repeated "30 percent" figure does not say what it is used to say. Collins traces it to Mitchell, Russo and Pennington (1989), whose result is that prospective hindsight increases the *number* of reasons generated -- and notes explicitly: "Mitchell, Russo, and Pennington (1989) did not assess the quality of the reasons." The common paraphrase, that the technique improves the ability to *correctly identify* reasons by 30 percent, originates in Klein's 2007 restatement rather than in the study.
- *The academic literature is thin.* Collins states it plainly: "The academic literature on the premortem is thin." The technique's standing rests largely on practitioner reports and on Klein's own 2010 study with Veinott and Wiggins, not on independent replication.
- *Established and unchanged.* Klein's own description in Psychology Today (January 2021) matches the 2007 original; there is no revised edition or successor method to drift toward. He dates the technique's origin to roughly three decades before that writing, with the first formal description in "Performing a Project Premortem", _Harvard Business Review_ 85(9), 18–19, September 2007.
- *The failure modes Klein names are execution errors, not limits.* He lists three: softening the question, running it too slowly, and letting a senior participant dominate instead of going round-robin. These are the author's caveats about his own method, which is a different thing from independent criticism.

Keywords: premortem, pre-mortem, prospective hindsight, project risk, planning, failure analysis, decision making, Klein
