---
id: mj-5gsw9785
slug: jidoka
name:
  zh: 自働化（Jidoka）
  en: Jidoka
type: code-pattern
domains:
  - engineering/design-principles
  - engineering/testing
definition:
  zh: 机器或工序一出异常就自动停下并报警的做法
  en: A manufacturing principle where a machine or process halts itself on detecting an abnormality, so defects are not passed downstream.
checklist:
  - id: p1
    zh: 检测到异常时机器或流程自动停止
    en: Machine or process stops itself automatically when it detects an abnormality
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 重点是自动停机，而非自动运行
    en: Emphasis is on automatic stopping, not automatic running
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 防止不良品流入下一工序
    en: Defects are prevented from passing to the next step
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 遵循发现、停止、纠正、查明根因的步骤
    en: Follows detect, stop, fix/correct, investigate root cause
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 写作带人字旁的“自働化”,即带人的判断的自动化；与准时化并为丰田生产方式两大支柱
    en: Written in Japanese with the character for "person" added, meaning automation with human judgment; one pillar of TPS alongside Just-in-Time
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: poka-yoke
    boundary:
      zh: 防错设计是从设计上防止出错发生，自働化是出错后检测并停下
      en: Poka-Yoke prevents mistakes from happening by design; jidoka detects an abnormality and stops once it occurs.
    src: ai-draft-claude-sonnet-5-5
  - term: andon
    boundary:
      zh: 安灯是呈现状态并呼叫支援的信号系统，自働化是停机的原则
      en: Andon is the signal system that displays status and calls for help; jidoka is the stop-on-abnormality principle.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Jidoka
    lang: en
    src: semantic-anchors
  - text: autonomation
    lang: en
    src: semantic-anchors
  - text: automation with a human touch
    lang: en
    src: semantic-anchors
  - text: automation with human wisdom
    lang: en
    src: semantic-anchors
  - text: built-in quality
    lang: en
    src: semantic-anchors
  - text: stop the line
    lang: en
    src: semantic-anchors
  - text: 出错自动停机
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 带人字旁的自动化
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 异常就停线
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 有人性的自动化
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: stop the line on defect
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply jidoka: when the process detects an abnormality, it must stop automatically rather than keep running. Then contain the immediate problem and investigate the root cause with a countermeasure.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用自働化（Jidoka）：流程一旦检测到异常就必须自动停止，而不是继续运行；随后控制当前问题，并调查根因、制定对策。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - poka-yoke
    - andon
    - circuit-breaker
    - site-reliability-engineering
    - five-whys
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:jidoka
---

### Core concepts

- **The Essence Is Automatic Stopping, Not Automatic Running:** Art Smalley puts it in one line: "The essence of jidoka is 'automatically stop,' not 'automatically run.'" A machine that keeps producing while something is wrong is worse than a machine that halts, because it converts one problem into a batch of defects.
- **The Extra Stroke Carries the Meaning:** The Japanese is written with the sign for "person" added to the character for "move", not with the plain one used for ordinary automation. The character difference is the whole claim: a machine with human judgement built into it, not a machine that merely moves.
- **Four Steps, Every Time:** Detect the abnormality. Stop. Fix or contain the immediate condition. Investigate the root cause and countermeasure it. Stopping without step four is a line that halts often and learns nothing — which is how jidoka acquires a reputation for costing output.
- **Andon Extends It to People:** The same authority is given to the operator. Pulling the cord or pressing the button raises a visible signal and brings a team leader; the person is treated as the detector the machine lacks.
- **One Pillar of Two:** Taiichi Ohno built the Toyota Production System on Just-in-Time and jidoka. They work against each other's weaknesses: JIT strips out the inventory that hides problems, jidoka makes sure the exposed problem stops the line rather than flowing downstream. Naming only JIT is naming half of TPS.
- **It Frees People from Watching Machines:** Because the loom stopped itself, one operator could tend many. Autonomation separates human work from machine work — the economic argument, distinct from the quality one.
- **Origin:** Sakichi Toyoda's looms. Toyota Industries records that his 1896 power loom, "Japan's first power loom built of steel and wood", was "also equipped with the weft auto stop mechanism", and that the 1924 Type G added "weft break auto-stop, warp break auto-stop and other devices". Ohno carried the principle from the loom to the assembly line.

### When to use

- Designing a pipeline or system that must halt on a bad signal rather than push a defect downstream — failing builds that block merge, a canary that aborts the rollout
- Arguing against "keep it green, we'll fix it later" — jidoka is the named counter-position
- Fail-fast design: assertions, preconditions, circuit-breaker tripping, refusing to serve on a failed health check
- Giving the person closest to the work the authority to stop it, and making that stop visible
- Whenever the discussion is about detection *and* the response to detection, since jidoka insists both belong together

### Common misreadings

- ✗ "Jidoka means automation" — the whole point is the extra character; plain automation is written without it
- ✗ "Jidoka is the andon cord" — the cord is one instance; the principle is detect-stop-fix-investigate
- ✗ "Stopping is the goal" — stopping is the trigger for the investigation that follows
- ✗ "Jidoka and Just-in-Time are alternatives" — they are the two pillars and depend on each other
- ✓ "Build quality in rather than inspect it in" — the standard English gloss, and accurate

### Criticism and later changes

- *The West took the glamorous pillar, Just-in-Time, and left this one.* That is the judgement of the consultancy Strategos: jidoka is mostly ignored in the West and, where it is discussed, often misunderstood, partly because its several meanings do not translate well. Stopping the line also asks for a strong stomach that few managers have, Japanese or American. Strategos, "Jidoka & Autonomation".
- *Most organisations lack the capacity jidoka assumes.* Christoph Roser's objection is not philosophical but arithmetic: stopping only pays if somebody is free to solve the problem, and in most plants "your highly qualified problem solver simply has no time to solve problems". The consequence is the compromise the method is supposed to prevent — "you may have to do with a quick fix" instead of root-cause elimination, because Toyota's staffing slack is not there. Roser, "The Philosophy and Practicality of Jidoka" (24 July 2018).
- *The economics of never stopping are also on record.* Roser contrasts Toyota with GM's old Fremont plant, where a "never stop" policy pushed defects downstream and produced "massive problems" and "enormous" repair costs — while the line stopped frequently anyway. The criticism cuts both ways: jidoka is expensive, and not doing it is expensive too.
- *Detection without response is the common failure.* Smalley warns against treating jidoka as merely "pulling a cord" while ignoring the engineering, against conflating it with any automation, and against "installing detection without response systems". Without a culture that lets output drop for a quality stop, the andon is decoration. Smalley, "Jidoka — Automation with a Human Touch".
- *The founding date is genuinely disputed, and sources disagree by decades.* Toyota Industries' own history gives 1896 for the power loom with a weft auto-stop mechanism and 1924 for the non-stop-shuttle-change Type G with both weft- and warp-break auto-stop. Toyota Industries, "The Story of Sakichi Toyoda". Art Smalley dates the automatic loom differently — conceived around 1901 and completed in 1926 after some 25 years of development. Art of Lean, Jidoka. Both are reputable; the honest form is "Sakichi Toyoda's looms, from the 1896 power loom to the 1924 Type G", not a single year.
- *The term is stable and still current at Toyota*, where jidoka and Just-in-Time remain the two named pillars of TPS. Unlike DMAIC or QFD it carries no ISO standard; it is transmitted through practice and literature.
- *In software the concept arrived without the word.* Andon cords, stop-the-line CI, blocking merge on red, automated rollback on a failing canary, and circuit-breaker tripping are all jidoka; teams rarely call them that. Naming it supplies what the English terms leave out: the obligation to investigate the cause, not just to stop.

Keywords: Jidoka, autonomation, automation with a human touch, Toyota Production System, andon, stop the line, Sakichi Toyoda, automatic loom, fail fast, built-in quality
