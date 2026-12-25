---
id: mj-32wwqz4j
slug: kaizen
name:
  zh: 改善（Kaizen）
  en: Kaizen
type: methodology
domains:
  - thinking/problem-solving
  - engineering/workflow
definition:
  zh: 由一线人员持续不断做小改进的日常习惯
  en: An ongoing habit of making many small improvements to how work is done, driven by the people doing it.
checklist:
  - id: p1
    zh: 小步、持续、人人参与：由做事的人做小改动并不断重复
    en: 'Small, Continuous, By Everyone: The unit is the small change made by the person doing the work, repeated without end.'
  - id: p2
    zh: 改革（Kaikaku）是刻意的对照：它是激进、非连续的变革，而改善是渐进的
    en: 'Kaikaku is the deliberate contrast: radical change all at once, where kaizen is gradual'
  - id: p3
    zh: 把成果标准化，再以新标准为起点继续改进
    en: 'Standardise the Gain, Then Improve From the New Standard: The second thing that keeps the term precise.'
  - id: p4
    zh: 是习惯而不是项目
    en: 'A habit, not a project: small improvements in the daily work, without an end date'
  - id: p5
    zh: 需要有观察对象：没有三无（浪费、不均、过载）就缺乏诊断，没有现地现物就缺乏证据
    en: 'It Needs Something to Look At: Kaizen without Muda, Mura, Muri has no diagnosis and without Genchi Genbutsu no evidence.'
  - id: p6
    zh: 在软件中：童子军规则就是以单个文件为范围的改善
    en: 'In Software: The Boy Scout Rule is kaizen scoped to a file.'
confusables:
  - term: pdca
    boundary:
      zh: PDCA 是计划、执行、检查、行动的循环方法，改善是持续改进的理念与习惯
      en: PDCA is a plan-do-check-act cycle method; kaizen is the broader improvement mindset and habit.
    src: ai-draft-claude-sonnet-5-5
  - term: boy-scout-rule
    boundary:
      zh: 童子军规则只是把代码改得比原来干净，是改善在代码上的小范围应用
      en: The Boy Scout Rule is the narrow code-level case of leaving things cleaner, whereas kaizen is general.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: continual improvement
    lang: en
    src: semantic-anchors
  - text: gemba kaizen
    lang: en
    src: semantic-anchors
  - text: daily kaizen
    lang: en
    src: semantic-anchors
  - text: 持续改进
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 每天进步一点点
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 精益改进
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 小步持续优化
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: continuous improvement
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: small daily improvements
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: incremental improvement habit
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply kaizen: make small, continuous improvements by the people doing the work, standardise each gain, then improve again from the new standard. Treat it as a daily habit, not a one-off project.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用改善（Kaizen）：由一线人员持续做小改进，每次成果都先标准化，再以新标准为起点继续改进；把它当作日常习惯，而不是一次性项目。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - muda-mura-muri
    - toyota-kata
    - andon
    - dmaic
    - boy-scout-rule
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:kaizen
---

### Core concepts

- **Small, Continuous, By Everyone:** The unit is the small change made by the person doing the work, repeated without end. Imai's most-quoted formulation, as reported by Mark Graban: "Kaizen is everyone, everywhere, every day." The improvement is not delegated to a specialist function.
- **Kaikaku Is the Deliberate Contrast:** *Kaikaku* is radical, discontinuous change — Jim Womack glosses it as "the Japanese word for revolution, in contrast with kaizen, which is incremental improvement". The pair is what keeps kaizen precise: without kaikaku as its opposite, "continuous improvement" drifts into meaning any change at all. Womack's own position is sequential: a lean transformation begins with evolution, that is kaizen and model lines, which create the basic stability; going fast comes after that.
- **Standardise the Gain, Then Improve From the New Standard:** The second thing that keeps the term precise. An improvement that is not written into the standard is not kaizen; it is a good day. Art Smalley: "Permanent conditions change when the gains get built into standards and held by an operating system that runs daily". Standardised work is what connects managing and improving from day to day, not a document in a binder. Standard and improvement alternate: the standard is the floor the next improvement starts from, never a freeze.
- **A Habit, Not a Project:** Graban summarises Imai's position: neither a project nor an event, but a daily practice expected of everyone in the organization, not handed to a kaizen office or a team of specialists.
- **It Needs Something to Look At:** Kaizen without Muda, Mura, Muri has no diagnosis and without Genchi Genbutsu no evidence. It is the habit; those supply what the habit examines.
- **In Software:** The Boy Scout Rule is kaizen scoped to a file. Retrospective actions that actually change the working agreement are kaizen; retrospective actions that produce a list are not, because nothing was standardised.

### Where it comes from

The word joins _kai_, change, and _zen_, for the better, and is usually translated as continuous improvement. Masaaki Imai made it known in the West.

### When to use

- Framing improvement as an everyday obligation of the whole team rather than a quarterly initiative
- Distinguishing a small, reversible, local change from a redesign — say kaizen or say kaikaku, and the conversation separates
- Any improvement effort where the gain will evaporate unless the new way becomes the documented default
- As the daily counterpart to a project-shaped method such as DMAIC, and as the cultural ground under Toyota Kata

### Common misreadings

- ✗ "Kaizen means a week-long improvement workshop" — that is a kaizen event, a Western packaging, and the thing the criticism below targets
- ✗ "Kaizen is any improvement" — kaikaku exists precisely so that the word keeps meaning *incremental*
- ✗ "Kaizen is the opposite of standardisation" — it depends on it; without a standard there is nothing to improve from and no way to hold a gain
- ✗ "Kaizen is a Toyota tool" — it is a management philosophy that Imai generalised well beyond manufacturing
- ✓ "It is a habit that produces small, standardised changes made by the people doing the work" — accurate

### Criticism and later changes

- *The event replaced the habit.* Art Smalley aims at the packaged form: kaizen events mostly fail because the organisation never moves on from running events to a management system that holds the results from day to day. A week can bring local change and learning, not permanent conditions. Smalley, "Why Does Kaizen Fail?", Art of Lean.
- *Imai himself was frustrated by how slowly business took it up.* So says Imai's foreword to _Healthcare Kaizen_, which calls kaizen a long journey and no fashion: it asks for a change of culture, commitment and self-discipline over decades. Quoted in Mark Graban, "In Memoriam: Masaaki Imai" (16 June 2023).
- *Continuous improvement without respect for people is the standard failure.* Bob Emiliani: Fake Lean is "the technical application of 'Continuous Improvement' tools and methods, invariably in a zero-sum fashion"; Real Lean requires both continuous improvement *and* respect for people. Emiliani, "The Backstory: Real vs. Fake Lean" (13 September 2013).
- *The founding text is _Kaizen (Ky'zen), the Key to Japan's Competitive Success_* — Masaaki Imai, Random House Business Division, New York, 1986, 259 pages. The widely cited later edition is published by McGraw-Hill; the title is often given without the "(Ky'zen)" of the original.
- *The more influential book is the second one.* _Gemba Kaizen: A Commonsense, Low-Cost Approach to Management_ (McGraw-Hill, 1997) moved the emphasis to the actual place of work and won the Shingo Research Prize in 1999. Imai's last book was _Strategic KAIZEN_ (McGraw-Hill, 2021). He died on 12 June 2023, aged 92.
- *The trademarked form is a live complication.* The Kaizen Institute, which Imai founded in 1985, writes the term as KAIZEN™ in its own material. The word is simultaneously generic Japanese vocabulary, a management philosophy and a consultancy's brand — worth knowing when a source's capitalisation looks odd.
- *"Kaizen event" remains the dominant Western usage* despite the criticism above. Say "daily kaizen" when the habit is meant, or name kaikaku as the contrast.

Keywords: Kaizen, kaikaku, continuous improvement, standardised work, standardise the gain, kaizen event, kaizen blitz, gemba kaizen, PDCA, everyone everywhere every day
