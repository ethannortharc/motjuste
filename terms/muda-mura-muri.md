---
id: mj-25gdk9qf
slug: muda-mura-muri
name:
  zh: 浪费、不均、过载（Muda、Mura、Muri）
  en: Muda, Mura, Muri
type: methodology
domains:
  - thinking/problem-solving
  - business/strategy
definition:
  zh: 丰田生产方式中的三类问题：浪费、不均衡、过度负荷
  en: 'Three linked Toyota Production System problems: waste (muda), unevenness (mura) and overburden (muri), where the latter two generate the first.'
checklist:
  - id: p1
    zh: 同时点明三个不同问题：muda(浪费)、mura(不均衡)、muri(过载)
    en: 'Names three distinct problems together: muda (waste), mura (unevenness), muri (overburden).'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: Muda 指不增值的活动，如大野耐一的七种浪费(等待、缺陷、过度加工等)
    en: Muda is non-value-adding activity, e.g., Ohno's seven wastes such as waiting, defects and over-processing.
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: Mura 指工作量或流程的波动(忙闲不均);muri 指对人或设备的要求超出可承受范围
    en: Mura is variation in workload or flow, such as bursts then idle periods; muri is demanding more than people or equipment can sustain.
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 把 mura 和 muri 视为不断再生 muda 的根源，仅消除浪费并不够
    en: Treats mura and muri as root causes that regenerate muda, so removing waste alone is not enough.
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 源自丰田生产方式
    en: Originates in the Toyota Production System.
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: kaizen
    boundary:
      zh: 改善是持续小改进的做法，用来消除这三类问题，而非问题本身
      en: Kaizen is the practice of continuous small improvement used to remove these problems, not the problems themselves.
    src: ai-draft-claude-sonnet-5-5
  - term: value-stream-mapping
    boundary:
      zh: 价值流图是绘制流程以发现浪费的工具，而非这三类问题的分类
      en: Value Stream Mapping is a tool for mapping a process to find waste, not a classification of the three problems.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 無駄
    lang: ja
    src: semantic-anchors
  - text: 斑
    lang: ja
    src: semantic-anchors
  - text: 無理
    lang: ja
    src: semantic-anchors
  - text: waste, unevenness, overburden
    lang: en
    src: semantic-anchors
  - text: the 3Ms
    lang: en
    src: semantic-anchors
  - text: the three evils
    lang: en
    src: semantic-anchors
  - text: the seven wastes (muda only)
    lang: en
    src: semantic-anchors
  - text: TIMWOOD / TIMWOODS (muda only)
    lang: en
    src: semantic-anchors
  - text: 丰田三种浪费
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 三M
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 浪费不均过载
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 精益三大问题
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: the three Ms of Toyota
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: 3Ms lean
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Analyze the process through Muda, Mura and Muri together, not waste alone: look for unevenness (mura) that causes overburden (muri), which in turn produces waste (muda) such as rework and waiting.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 同时用 Muda、Mura、Muri（浪费、不均、过载）分析流程，而不只看浪费：找出导致过载的不均衡，以及由过载产生的返工、等待等浪费。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - kaizen
    - andon
    - genchi-genbutsu
    - dmaic
    - spc
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:muda-mura-muri
---

### Core concepts

- **Name the Triple, Not Muda Alone:** Naming only waste hides what produces the waste. Muda is the symptom that is easy to see and easy to count; mura and muri are the conditions that regenerate it after every clean-up.
- **The Three, Defined:** After the Lean Enterprise Institute's lexicon, shortened:
  - **Muda:** any activity that uses resources without creating value for the customer
  - **Mura:** unevenness, a pace of work that swings because of the production system and not because of demand, so that people hurry and then wait
  - **Muri:** overburden, people or equipment made to work harder, faster or longer than they are meant to
- **The Causal Chain Runs Mura → Muri → Muda:** Jim Womack argues for reversing the conventional recital order: "I would tell them to have it read 'Mura, muri, muda.'" His reason is the mechanism itself — "The inevitable result is that mura creates muri that undercuts previous efforts to eliminate muda." Unevenness forces people and machines past their design point; overburden then manufactures the very waste that was eliminated last quarter.
- **The Seven Wastes:** Ohno's categories are transporting, inventory, motion, waiting, over-production, over-processing and defects. Over-production is traditionally treated as the worst, because it generates most of the others.
- **The Eighth Waste Is a Later Addition:** "Unused skills" was appended to the original seven, "as resolving this waste is a key enabler to resolving the others". The mnemonic "TIM WOOD" covers the seven; "TIM WOODS", with the S for skills, covers eight. The eighth is not Ohno's.
- **Type One and Type Two Muda:** The lexicon distinguishes waste that cannot be removed quickly (rework a current process cannot avoid) from waste that kaizen can remove at once. The distinction stops "eliminate all waste" from being an instruction nobody can follow.
- **In Software:** Mura is the release train that ships nothing for three weeks and everything on Thursday; muri is the sprint committed at 110% capacity; muda is the rework, the queue, the half-finished branch. Attacking the rework without touching the batching is the mistake the triple names.

### When to use

- Whenever a "waste elimination" or efficiency effort is being planned, to force the question of what regenerates the waste
- Capacity and scheduling discussions — mura and muri are the vocabulary that batching and overcommitment otherwise lack
- Retrospectives where the same waste keeps returning after being removed
- As the diagnostic layer under kaizen: kaizen is the habit, the three Ms are what it looks for

### Common misreadings

- ✗ "Lean is about eliminating waste" — that is muda only, and Womack's argument is that muda-first is the wrong order
- ✗ "There are eight wastes" — there are Ohno's seven plus a later, widely adopted eighth; the distinction matters when citing him
- ✗ "Muri means working hard" — it means being required to run past the design point of the person or machine, which is a property of the system, not of effort
- ✗ "Mura is just variation" — it is unevenness *manufactured by the system itself*, not demand variation from the customer
- ✓ "Fix mura first and much of the muda stops coming back" — this is Womack's point exactly

### Criticism and later changes

- *The conventional ordering teaches the wrong reflex.* Womack's essay is itself a criticism of how the three Ms are usually taught and used — muda first, as a hunt for visible waste, with mura and muri as footnotes. He locates the failure in the sequence: "mura creates muri that undercuts previous efforts to eliminate muda", so a muda-first programme is structurally condemned to repeat itself. Womack, "Mura, Muri, Muda?", Lean Enterprise Institute (6 July 2006).
- *Muri, read from the shop floor, is the point of the system rather than a defect in it.* Jane Slaughter's account of "management by stress" describes a system tuned so that "The ideal state is achieved when the plant is running with all stations just on the line between green and yellow" — that is, deliberately at the edge of overburden, using the operator's inability to keep up as the signal for where to improve next. On this reading, muri is not an accident the method removes but a lever the method applies. Slaughter, "Management by Stress", _Multinational Monitor_, January/February 1990.
- *Waste-hunting without the people half is the common failure mode.* Bob Emiliani calls the tools of continuous improvement, applied so that somebody loses, Fake Lean; Real Lean joins them with respect for people. Lean set out to correct bad processes and bad management, Emiliani sums up, and usually corrected only the processes. Emiliani, "The Backstory: Real vs. Fake Lean" (13 September 2013).
- *Womack's reordering has not displaced the conventional recital.* "Muda, mura, muri" remains the common sequence in training material, twenty years after the essay.
- *"The seven wastes" now usually means eight.* TIMWOODS, with unused skills or unused human potential added, is the version most current material teaches. Attributing all eight to Ohno is a common and avoidable error.
- *Type One / Type Two muda is fading from popular usage* even though it remains in the Lean Enterprise Institute lexicon. It is the distinction that makes waste lists actionable, and it is the first thing dropped in short-form summaries.

Keywords: Muda, Mura, Muri, the seven wastes, TIMWOOD, TIMWOODS, waste, unevenness, overburden, eighth waste, the three Ms, type one muda
