---
id: mj-0569w33z
slug: genchi-genbutsu
name:
  zh: 现地现物
  en: Genchi Genbutsu
type: methodology
domains:
  - thinking/problem-solving
  - thinking/knowledge
definition:
  zh: 亲自到现场看实物，而不是听汇报
  en: A Toyota principle of going to the actual place and examining the actual thing yourself, rather than relying on reports.
checklist:
  - id: p1
    zh: 两个词两个要求：現地指工作发生的实际地点，現物指实物本身而非报告或描述，二者都要满足
    en: 'Two words, two demands: genchi is the actual place where the work happens, genbutsu the actual thing itself, not a report about it; both must be met'
  - id: p2
    zh: 亲自去：做决定的人必须亲自观察
    en: 'Go Yourself: The person who will decide is the person who must observe.'
  - id: p3
    zh: 现场是姊妹词：現場指实际发生的地方，即“现场”
    en: 'Gemba Is the Sibling Term: *Gemba* is the actual place — "the scene", in the sense a Japanese journalist or detective would use.'
  - id: p4
    zh: 大野圈：最经典的例证
    en: 'The Ohno Circle: The canonical illustration.'
  - id: p5
    zh: 先观察后假设：现地现物位于所有找原因方法的上游
    en: 'Observation Before Hypothesis: Genchi genbutsu sits upstream of every cause-hunting method.'
  - id: p6
    zh: 对LLM的意义：点明后会促使它先读真实的代码、日志、调用轨迹和失败测试，再做推论
    en: 'Why This Matters for an LLM: Named, it pushes toward reading the actual code, the actual log line, the actual trace, the actual failing test — before theorising.'
confusables:
  - term: five-whys
    boundary:
      zh: 五问法是连续追问“为什么”找根因，现地现物是追问之前先亲自观察实际情况
      en: Five Whys asks repeated "why" questions to find a root cause; Genchi Genbutsu is the direct observation that comes before it.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 現地現物
    lang: ja
    src: semantic-anchors
  - text: the actual place, the actual thing
    lang: en
    src: semantic-anchors
  - text: go and see
    lang: en
    src: semantic-anchors
  - text: go to gemba
    lang: en
    src: semantic-anchors
  - text: go see for yourself
    lang: en
    src: semantic-anchors
  - text: 亲自去现场看
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 三现主义
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 眼见为实
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 去现场看实物
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: go and see for yourself
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: go to the gemba
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Genchi Genbutsu: go to the actual place and examine the actual thing yourself, not summaries or reports. Read the real code, log lines, traces and failing tests before theorising about causes.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 运用现地现物（Genchi Genbutsu）：亲自到实际现场查看实物，而不是看摘要或报告。在推断原因之前，先读真实的代码、日志、调用轨迹和失败的测试。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - five-whys
    - kaizen
    - andon
    - xy-problem
    - socratic-method
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:genchi-genbutsu
---

### Core concepts

- **Two Words, Two Demands:** Art Smalley reads the characters apart: genchi is "the actual place" where work happens; genbutsu is "the actual thing itself — not reports or descriptions of it". Both halves must be satisfied. Going to the place and then reading a dashboard there satisfies neither.
- **Go Yourself:** The person who will decide is the person who must observe. Delegating the looking and receiving a summary reintroduces exactly the layer of abstraction the principle exists to remove.
- **Gemba Is the Sibling Term:** *Gemba* is the actual place — "the scene", in the sense a Japanese journalist or detective would use. Smalley notes both terms share the character "gen", "present" or "actual", and calls this "Toyota's linguistic emphasis on reality versus assumption". Genchi genbutsu is the practice; gemba is where it happens.
- **The Ohno Circle:** The canonical illustration. Taiichi Ohno would chalk a circle on the factory floor and have an engineer stand in it and watch the process. Christoph Roser: "Often, a disciple stood in the circle for hours before Ohno was satisfied." The point was not endurance but perception — the premise is that most people do not see what is in front of them, and that hours of watching reveal what a walk-past cannot.
- **Observation Before Hypothesis:** Genchi genbutsu sits upstream of every cause-hunting method. It is what makes a Five Whys chain worth anything: without direct observation the first "why" is answered from memory, and every later one inherits the guess.
- **Why This Matters for an LLM:** Named, it pushes toward reading the actual code, the actual log line, the actual trace, the actual failing test — before theorising. A model's default is to answer from the pattern it already carries, which is precisely the report-not-the-thing failure the principle targets. "Genchi genbutsu" is a short instruction to go and look first.

### When to use

- Before proposing a cause for any bug: read the failing output, not the description of it
- When a summary, ticket or handover is the only evidence available — the term names what is missing
- Requirements work, where what users say they do and what they do diverge
- Incident review, where the trace and the log are the genbutsu and the reconstruction is not
- Any time an explanation feels plausible and no one has yet looked

### Common misreadings

- ✗ "It means walking the factory floor" — the place is whatever place the work actually happens, including a terminal and a log
- ✗ "A gemba walk is genchi genbutsu" — a scheduled tour can be either the practice or a substitute for it
- ✗ "Go and see means go and check" — Smalley lists "confirming preexisting conclusions rather than observing openly" first among the common mistakes
- ✗ "One visit is enough" — "single visits instead of repeated observation" is another of Smalley's named failures
- ✓ "It is the observation step that the Five Whys depend on" — correct, and the reason the two belong together

### Criticism and later changes

- *Treated as an inspection, it becomes theatre.* Annette Franz aims at leaders, not at the method. When a walk feels like an inspection, employees perform and hide their problems; when leaders keep asking what is in the way and nothing changes, they lose credibility. Franz, "Gemba Walks Don't Fail. Leaders Do." (18 March 2026).
- *The observed change under observation.* The staged-event problem is not only a leadership failing; it is a measurement problem the principle does not solve. What genchi genbutsu delivers is the actual place under the condition of being watched, and nothing in the method separates the two.
- *The Ohno circle cannot simply be copied.* Christoph Roser points out that not everybody is willing to watch a process for hours, that it works only where workers have time to answer, and that the observer must not interrupt their work. The advice is to adapt the exercise. Roser, "Taiichi Ohno's Chalk Circle" (5 January 2016, updated 21 August 2025).
- *The story's provenance is thinly sourced.* Roser's account, like most, presents the chalk circle as established fact without documentary evidence. Treat it as a teaching legend that carries the idea, not as a verified episode.
- *Formally codified at Toyota.* Smalley records that when Toyota wrote down its management philosophy for a global workforce, genchi genbutsu became one of the five key principles of the Toyota Way 2001, alongside Challenge, Kaizen, Respect and Teamwork. Smalley, "Genchi Genbutsu", TPS Encyclopedia.
- *The failure modes are catalogued, which is itself a sign of drift.* Smalley lists five recurring mistakes: confirming preexisting conclusions instead of observing openly; single visits instead of repeated observation; delegating the observation to subordinates; physical presence without active attention; and limiting the practice to factory floors. A principle needs such a list only once the ritual has outgrown the substance.

Keywords: Genchi Genbutsu, gemba, go and see, Ohno Circle, chalk circle, direct observation, gemba walk, Toyota Way, actual place actual thing, go to the source
