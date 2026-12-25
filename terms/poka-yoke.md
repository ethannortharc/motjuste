---
id: mj-7k2dqzqq
slug: poka-yoke
name:
  zh: 防错设计（Poka-Yoke）
  en: Poka-Yoke
type: code-pattern
domains:
  - engineering/design-principles
  - engineering/testing
definition:
  zh: 让人为失误无法变成缺陷的防呆设计
  en: Designing a process or product so that human mistakes are impossible or are caught before they become defects.
checklist:
  - id: p1
    zh: 区分差错(失误本身)与缺陷(失误流入下一步);目标是阻止差错变成缺陷
    en: Distinguishes an error (the slip) from a defect (the slip reaching the next step); the aim is to stop errors becoming defects.
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 对策是改变流程或实物设计，而非提醒、培训或警告
    en: The fix is a change to the process or artefact, not a reminder, training or warning.
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 通过预防(使差错不可能发生)或检测并在缺陷流出前停止流程来起作用
    en: Works by prevention (making the error impossible) or by detection that stops the process before a defect passes on.
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 装置设在差错发生处，而非下游检验站
    en: The device sits at the point where the error occurs, not at a later inspection station.
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 机制简单廉价，如夹具、定位销、防呆形状或限位开关
    en: The mechanism is simple and cheap, such as a jig, pin, keyed shape or limit switch.
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: jidoka
    boundary:
      zh: 自働化是检测到异常时机器自动停机，而防错设计首选让错误根本无法发生
      en: Jidoka stops the machine when an abnormality is detected, whereas poka-yoke prefers making the error impossible.
    src: ai-draft-claude-sonnet-5-5
  - term: design-by-contract
    boundary:
      zh: 契约式设计用前置、后置条件和不变式声明并检查代码行为，不是物理上阻止错误
      en: Design by Contract specifies and checks code behaviour with pre/postconditions and invariants, rather than making errors impossible.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: mistake-proofing
    lang: en
    src: semantic-anchors
  - text: error-proofing
    lang: en
    src: semantic-anchors
  - text: baka-yoke
    lang: en
    src: semantic-anchors
  - text: forcing function
    lang: en
    src: semantic-anchors
  - text: 防呆
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 防呆设计
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 防误操作设计
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 傻瓜式防错
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: fool-proofing
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Poka-Yoke: design the process or artefact so a human error cannot become a defect, preferring prevention over detection and installing cheap, simple devices at the source instead of relying on training or reminders.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用防错设计（Poka-Yoke）：设计流程或产物，使人为失误无法变成缺陷，优先预防而非检测，在源头装简单廉价的装置，而不是依赖培训或提醒。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - jidoka
    - design-by-contract
    - red-green-tdd
    - five-whys
    - dmaic
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:poka-yoke
---

### Core concepts

- **An Error Is Not a Defect:** This distinction is the whole method. A human error is a slip anyone can make; a defect is what reaches the next step because nothing caught the slip. Errors are inevitable and are not the target. Art Smalley states the design rule plainly: "you cannot eliminate human errors, but you can make it impossible for errors to become defects."
- **Prevention Beats Detection:** Devices split into two classes, and the order is not a preference. A *prevention* (control) device makes the mistake physically impossible — an asymmetric connector that only mates one way. A *warning* (detection) device lets the mistake happen and signals it. Prevention is strictly preferred, because a warning still relies on a human noticing.
- **Three Levels of Catch:** Prevent the mistake; or detect the mistake before it becomes a defect; or detect the defect. Each step down the list is worse, and a device that only reaches level three is weak error-proofing, not strong.
- **Design Out the Error, Do Not Train Around It:** The response to a recurring mistake is a changed process or artefact, never a reminder, a checklist entry, or a sterner briefing. If the fix is "be more careful," it is not a poka-yoke.
- **Cheap, Simple, at the Source:** Shingo's devices are pins, jigs, counters, limit switches — installed where the error happens, not at a downstream inspection station. His term for this is *source inspection*: inspect the condition that causes the defect, not the defect.
- **The Naming History Is Part of the Concept:** Shingo first called these devices _baka-yoke_, fool-proofing. Around 1963, at Arakawa Auto Body, a part-time worker burst into tears at the term; "it was clear to me that 'foolproofing' was a poorly chosen term," he wrote. The rename shifts the blame from the person to the process, which is the method's actual claim.
- **Key Proponent:** Shigeo Shingo, who systematised and named the practice and set it out in _Zero Quality Control: Source Inspection and the Poka-Yoke System_ (Productivity Press, English edition 1986).

### Where it comes from

The name joins two Japanese words: _poka_, an inadvertent mistake, and _yokeru_, to avoid.

### When to use

- When a recurring defect traces back to a slip anyone could make, not to missing knowledge
- Designing APIs, CLIs, and configuration formats so a wrong call cannot be expressed — types over validation, enums over strings, required arguments over defaults
- Build and deployment guardrails: a pre-commit hook that refuses a secret, a pipeline that cannot deploy an untagged image
- User interfaces where a destructive action needs a forcing function rather than a warning dialogue
- As the counterweight to the Five Whys: once the cause is known, poka-yoke makes the slip impossible or catches it before it becomes a defect

### Common misreadings

- ✗ "Poka-yoke means idiot-proofing" — Shingo renamed it precisely to drop that reading
- ✗ "A warning light is a poka-yoke" — it is the weaker class; a real poka-yoke removes the option
- ✗ "It eliminates human error" — it eliminates the *consequence*; the error still occurs
- ✗ "It is a manufacturing technique" — the mechanism is a constraint in a design, and applies wherever a design can carry one
- ✓ "Make the wrong thing impossible, not merely discouraged" — the working test for whether you have built one

### Criticism and later changes

- *What is contested is Shingo's part in the Toyota Production System and in SMED, not the name poka-yoke.* Christoph Roser holds that Shingo invented neither the Toyota Production System nor SMED and came in late, around 1970, to teach a class on quick changeovers. What Roser grants is the naming, poka-yoke included, and that Shingo made the knowledge popular in the United States. Roser, "On the Lean Guru Shigeo Shingo" (2 February 2014, updated 13 December 2025).
- *The reception in Japan was lukewarm.* Roser, same source: "Japanese lean experts who read his books considered them mediocre when compared to the literature available in Japanese and overall very poorly written." The reputation is largely a Western one.
- *The reach is narrower than the enthusiasm.* The technique addresses repeatable slips with an observable wrong condition. Where the correct answer is not known in advance — a diagnosis, a novel design decision, a judgement call — there is nothing to design against. No single citable critic was found stating this limit; it follows from the method's own definition of source inspection, and is recorded here as a boundary rather than as sourced criticism.
- *It is a standing requirement in automotive quality management.* IATF 16949 devotes clause 10.2.4 to error-proofing: organisations must "establish a documented process to determine the use of appropriate error-proofing methodology", record it in the process risk analysis such as a PFMEA, set a test frequency in the control plan, test the devices to failure or simulated failure, and hold a reaction plan for device failure. The standard states the requirement without using the word poka-yoke. Stojanovic, "How to establish an error-proofing process according to IATF 16949" (11 October 2017).
- *In English the neutral term has largely won.* Quality literature and standards say "mistake-proofing" or "error-proofing"; "poka-yoke" stays the name people recognise.
- *In software the idea travels under other names* — forcing functions, making illegal states unrepresentable, guardrails, fail-safe defaults. Naming poka-yoke explicitly buys the error-versus-defect distinction and the prevention-over-warning ranking, which those terms carry only loosely.

Keywords: Poka-Yoke, mistake-proofing, error-proofing, baka-yoke, Shingo, zero quality control, source inspection, defect prevention, forcing function, fail-safe
