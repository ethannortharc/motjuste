---
id: mj-dxzvpf2q
slug: toyota-kata
name:
  zh: 丰田套路（Toyota Kata）
  en: Toyota Kata
type: methodology
domains:
  - thinking/problem-solving
  - business/strategy
definition:
  zh: 用固定练习套路培养科学思维、持续改进的方法
  en: A pair of practice routines that train people in scientific thinking so they keep working toward a chosen target condition.
checklist:
  - id: p1
    zh: 由一对例行程序构成：改善卡塔与辅导卡塔
    en: 'Consists of a pair of routines: the Improvement Kata and the Coaching Kata'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 改善卡塔循环：理解方向、掌握现状、设定目标状态、逐步实验
    en: The Improvement Kata cycles through understanding direction, grasping the current condition, setting a target condition, and experimenting step by step
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 工作由对流程的目标状态描述引导，而非固定的方案或工具
    en: Work is steered by a described target condition for the process, not a fixed solution or tool
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 教练向学习者提出一组固定问题，重点在学习者的练习
    en: A coach asks a fixed set of questions to the learner, with a focus on the learner's practice
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 旨在通过在知识边界的反复练习养成科学思维习惯
    en: Aims to build scientific-thinking habits through repeated practice at the edge of knowledge
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: pdca
    boundary:
      zh: PDCA 是通用的四步改进循环，不含教练套路和对目标状态的描述
      en: PDCA is a generic four-step improvement loop, without the paired coaching routine or described target conditions.
    src: ai-draft-claude-sonnet-5-5
  - term: okr
    boundary:
      zh: OKR 用可衡量的数字设定目标，不描述流程应如何运作
      en: OKR sets goals through measurable results and does not describe how the process should work.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Improvement Kata and Coaching Kata
    lang: en
    src: semantic-anchors
  - text: IK/CK
    lang: en
    src: semantic-anchors
  - text: Starter Kata
    lang: en
    src: semantic-anchors
  - text: scientific thinking routine
    lang: en
    src: semantic-anchors
  - text: 丰田改进套路
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 丰田式教练提问
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 改进套路加教练套路
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 科学思维练习法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Toyota scientific thinking routine
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Toyota Kata: pair an Improvement Kata with a Coaching Kata. Define a target condition describing how the process should work by a date, then run small experiments at the threshold of knowledge.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用丰田套路（Toyota Kata）：把改进套路与教练套路配对使用。先描述带日期的目标状态，说明流程应如何运作，再在知识边界上做小实验。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - kaizen
    - genchi-genbutsu
    - pdca
    - dmaic
    - okr
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:toyota-kata
---

### Core concepts

- **Two Routines, Not One Method:** Toyota Kata names a *pair*. The Improvement Kata is what the learner practises; the Coaching Kata is what the coach practises while the learner works. Naming only one of them loses the point, because the routine survives in an organisation through the coaching, not through the worksheet.
- **The Improvement Kata, in Four Steps:** The learner cycles through:
  - **Direction or challenge:** where the organisation wants to go, set for the long run
  - **Current condition:** measured and observed at the process itself
  - **Next target condition:** how the process should run by a set date
  - **Experiments:** one obstacle and one experiment at a time, each with a prediction
- **A Target Condition Is a Described Process Condition:** This is the load-bearing idea and the one most often dropped. A target condition says how the process *works* — the pattern, the sequence, the characteristics, plus the date — not merely which number should be higher by when. That is exactly what separates it from an OKR Key Result or a KPI target. A number tells you whether you arrived; a target condition tells you what arriving looks like, so an experiment can be designed against it.
- **The Coaching Kata Is Five Questions:** On the card, as Christoph Roser renders it, the coach asks for the target condition, the actual condition now, the obstacles in between and the one being worked on, the next step (the next PDCA cycle), and where the two can go and see what that step has taught. The coach asks; the coach does not answer.
- **The Threshold of Knowledge:** Work happens at the edge of what is known. Where the path is clear, no kata is needed. The routine exists for the grey zone between current and target condition, where the honest answer is "we do not know yet" and the only way forward is a cheap, fast, predicted experiment.
- **Starter Kata, Not Finishing Kata:** Rother calls the prescribed forms *starter* kata — scaffolding for practising scientific thinking, meant to be outgrown. Treating the worksheet as the deliverable inverts the intent.

### When to use

- Chronic problems that resisted a one-shot fix, where the cause is genuinely unknown
- Turning a vague "we should get faster" into something testable: a described condition plus a date
- Coaching — the Five Questions give a manager a way to develop a person without taking the problem away from them
- Any place where goals are set but no route is described; the kata forces the gap between target and current condition into the open
- As the daily-practice counterpart to a project-shaped method such as DMAIC

### Common misreadings

- ✗ "A target condition is a target number" — it describes how the process should operate, with the number as one attribute among several
- ✗ "The Five Questions are the method" — they are the coach's half, worthless without a learner who has practised the Improvement Kata
- ✗ "Kata means rigid ritual" — Rother's *starter* kata are practice forms to be outgrown, like scales for a musician
- ✗ "Toyota teaches this under this name" — Rother derived and named the routines from observing Toyota; the framing is his
- ✓ "It is PDCA with a coach and a described destination" — a fair short summary

### Criticism and later changes

- *The training industry has overtaken the practice.* Christoph Roser holds the concept to be sound, but finds that promoting and teaching kata has overtaken the improving itself, and doubts that an online course of some three hours makes anybody a coach: the skill comes from practice. Roser, "Toyota Kata" (11 September 2018).
- *Managers grab the coaching card first.* Mark Rosenthal sees managers jump straight into coaching because some take the five questions for the whole method, and asks them to leave the card alone until they have struggled as learners with the improvement kata. Rosenthal, "Mike Rother: The Toyota Kata Practice Guide" (21 December 2017).
- *The 2009 book told you what, not how.* The same review describes the original as "a fairly high-level summary of research findings" that largely omitted "step-by-step guide of _how to practice and what to practice_" — which is why a separate practice guide had to follow eight years later.
- *Scientific thinking arrived without scientific scepticism.* Bob Emiliani credits Rother's 2009 book with putting "scientific thinking" into the Lean vocabulary, then argues the community never took the rest of the package: "The Lean community is anything but scientifically skeptical", with practitioners behaving as "true believers". Emiliani, "Scientific Thinking Without Skepticism" (30 June 2026).
- *The how-to gap was closed by a second book.* Rother published _The Toyota Kata Practice Guide_ (McGraw-Hill, 2017) as the practice manual the 2009 book lacked.
- *Absorbed into the Toyota Way rather than replacing it.* Jeffrey Liker restructured his Toyota Way model to put scientific thinking at its centre and positions the kata as the mechanism for developing it, a catalyst for the thinking that drives the Toyota Way. Whether Toyota Kata now replaces the Toyota Way, he answers himself: "Certainly not." Liker, Lean Enterprise Institute (18 March 2022).
- *The name is Rother's, not Toyota's.* Liker describes Rother as taking the word "kata" from the martial arts to label routines observed at Toyota. We found no source that shows Toyota teaching them under that name.

Keywords: Toyota Kata, Improvement Kata, Coaching Kata, target condition, current condition, scientific thinking, PDCA, five questions, starter kata, obstacle parking lot
