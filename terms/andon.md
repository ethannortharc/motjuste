---
id: mj-da5qchsv
slug: andon
name:
  zh: 安灯（Andon）
  en: Andon
type: methodology
domains:
  - engineering/workflow
  - engineering/testing
definition:
  zh: 让任何工人能亮灯叫停并求助的问题信号系统
  en: A signalling system in factories that lets any worker stop production and call for help when they spot a problem.
checklist:
  - id: p1
    zh: 有可见的状态显示(看板或灯),展示各工位状态
    en: Has a visible status display (board or lamp) showing the state of each station
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 有任何一线操作员都可使用的触发装置(拉绳或按钮)
    en: Has a trigger (cord or button) that any frontline operator may use
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 信号具有约束力：无需批准，主管必须响应操作员的呼叫
    en: 'Signalling is binding: the operator''s call obliges supervisors to respond, without needing approval'
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 拉动首先是求助，只有问题未能及时解决时才会停线
    en: A pull first calls for help; the line stops only if the problem isn't fixed in time
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 信号次数增多被视为问题被暴露，而非失败或追责
    en: Rising signal counts are read as problems surfacing, not as failure or blame
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: jidoka
    boundary:
      zh: 自働化是流程在出现缺陷时自行停止的原则，安灯是其可见的信号部分
      en: Jidoka is the principle that a process stops itself on defects; andon is its visible signalling half.
    src: ai-draft-claude-sonnet-5-5
  - term: kaizen
    boundary:
      zh: 改善是持续改进的做法，而安灯是发现问题时的呼叫机制
      en: Kaizen is continuous improvement practice; andon is the mechanism for flagging a problem as it occurs.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 行灯
    lang: ja
    src: semantic-anchors
  - text: andon cord
    lang: en
    src: semantic-anchors
  - text: andon board
    lang: en
    src: semantic-anchors
  - text: andon light
    lang: en
    src: semantic-anchors
  - text: stop-the-line authority
    lang: en
    src: semantic-anchors
  - text: 安东系统
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 拉绳停线
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 工位问题信号灯
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 停线求助灯
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: stop the line signal
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: factory problem alert light
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply an andon: show each stage''s status on a visible board, and let any engineer trigger a stop-and-help signal that everyone must respect when something is wrong.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用安灯(Andon):用可见的看板显示各环节状态，并允许任何工程师在出问题时发出求助停线信号，所有人都必须响应。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - kaizen
    - genchi-genbutsu
    - muda-mura-muri
    - red-green-tdd
    - site-reliability-engineering
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:andon
---

### Core concepts

- **Two Halves, One Word:** Andon names both the *display* — a board or lamp above the line showing the status of every station — and the *trigger*, the cord or button an operator pulls when something is wrong. Wikipedia's definition covers the display side: "a system which notifies managerial, maintenance, and other workers of a quality or process problem."
- **The Radical Part Is the Authority, Not the Hardware:** Any operator may signal, and the signal is binding on everyone above them. That is an inversion of ordinary factory hierarchy, and it is the part that does not ship in the box. Mark Graban puts it flatly: "It's not the cord or a button that matters… It's the process and the management system that matters."
- **Three Colours, One Sentence Each:** Jane Slaughter's description of the board: green means no problems; yellow means the operator is falling behind and needs help; red means a problem that requires stopping the line.
- **It Is a Call for Help Before It Is a Stop:** Graban corrects the popular version: a pull "sounds an alarm and turns on a yellow light", the line keeps moving to the next *fixed position*, and a team leader gets a window of "maybe 5 to 30 seconds" to respond. If they succeed, "the line never stops at all." Stopping at a fixed position — between work cycles, not mid-task — is deliberate, so an interrupted job does not compound the defect.
- **A Rising Pull Count Is a Good Sign:** Early in an andon rollout, more pulls mean more problems *surfacing*, not more problems existing. Graban's comparison is the standard evidence: Toyota's Georgetown plant recorded roughly 2,000 pulls a week, a new Ford plant in Dearborn two — not because Ford had fewer problems, but because its workers did not trust the response. A count near zero is the alarming reading.
- **The Visible Half of Jidoka:** Jidoka — automation with a human touch — means a process stops itself when it produces a defect. Andon is how a *human* exercises the same authority, and how the stop becomes visible to everyone at once.
- **Software Analogues:** A red build that nobody may build on top of; blocking a deploy; halting a canary rollout on a failing metric; a pager that any engineer may fire without asking permission. In each case the mechanism is trivial and the authority is the whole design.

### Where it comes from

The word is Japanese for a paper lantern. In the Toyota Production System it names the signal with which a workstation calls for help, the part of jidoka that everybody can see.

### When to use

- Establishing who may halt work — the naming makes the authority explicit rather than implicit
- Red-build discipline and stop-the-line rules around CI, the direct descendant of the idea (see Red/Green TDD)
- Canary and progressive rollouts, where an automatic or manual abort is the andon
- Diagnosing a quiet team: if nobody ever stops anything, ask whether the authority exists or only the button does
- Designing escalation paths where the responder, not the reporter, owns the problem once the signal is raised

### Common misreadings

- ✗ "One worker pulling the cord stops the whole factory" — Graban calls this the myth; buffers between sections absorb a local stop, and the line halts only at the next fixed position
- ✗ "Andon is a line-stop device" — it is first a call for help; most pulls are resolved before any stop
- ✗ "Install the cord and you have andon" — without a responder within seconds and a no-blame reaction, the cord is decoration
- ✗ "Many pulls means the process is bad" — early on it means the process is finally visible
- ✓ "Andon is jidoka performed by a person" — accurate, and the reason it belongs next to kaizen rather than to tooling

### Criticism and later changes

- *Read from the other side of the line, the board is a pacing device.* Jane Slaughter, in an account of what _Labor Notes_ called management by stress, takes andon as the emblem of the whole system. The ideal is a plant in which every station runs just between green and yellow, so the call for help becomes the signal by which the line is tuned. Slaughter, "Management by Stress", _Multinational Monitor_, January/February 1990.
- *The transplanted version failed on arrival.* The Toyota/Ford pull-count gap is usually told as a culture story, but it is also a criticism of the mechanism: copied without the management system, the cord produced silence. Graban: Ford's rare pulls reflected worker distrust of how management would respond, not a better process. Graban, "No, One Toyota Worker Can't Stop the Whole Factory" (29 June 2026).
- *The popular story is wrong in its details, and the details carry the design.* Graban's whole piece is a correction of the andon legend circulating in management writing and software conference talks — the instant total stop, the lone heroic worker. The fixed-position stop, the 5-to-30-second response window and the required proximity of capable help are what make the practice work, and they are exactly what the legend omits.
- *Toyota replaced the cords with buttons.* Starting at the Toyota City plant in 2013, overhead cords gave way to wireless, waist-high yellow buttons, rolled out gradually worldwide while some plants kept cords. The stated reasons are mundane: "reduce overhead clutter, improve safety by removing tools…that could snag on the cord" and "simplify line reconfiguration". Graban, "Why Toyota is Eliminating the Andon Cord from its Factories" (2 August 2014, updated 17 May 2026). The word "cord" in "andon cord" is therefore already historical at the source.
- *The term survives in software mostly as metaphor.* In DevOps and SRE writing, pulling the andon cord is shorthand for stopping a release. The stop at a fixed position and the helper who arrives within seconds are usually left out.

Keywords: Andon, andon cord, andon board, jidoka, stop the line, fixed-position stop, line stop, visual management, call for help, escalation
