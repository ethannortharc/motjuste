---
id: mj-nt73f4sx
slug: ishikawa-diagram
name:
  zh: 鱼骨图
  en: Ishikawa Diagram
type: methodology
domains:
  - thinking/problem-solving
definition:
  zh: 把一个问题的多类成因画成鱼骨状分支的图
  en: A chart that puts a problem at one end and groups its possible causes into branching categories to find the root cause.
checklist:
  - id: p1
    zh: 鱼形：问题在鱼头，有主脊和分支的类别骨
    en: 'Fish-shaped: problem at the head, a spine, and category bones branching off'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 只有一个结果，多个并列的候选原因按类别分组
    en: Exactly one effect, with many parallel candidate causes grouped by category
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 子原因从类别骨上继续分支
    en: Sub-causes branch off the category bones
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 产出是待验证的嫌疑清单，而非已证实的原因
    en: Output is a list of suspects to verify, not proven causes
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 不同于五个为什么，它铺开多条因果链而非追一条
    en: Unlike five whys, it spreads across several causal chains rather than following one
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: five-whys
    boundary:
      zh: 五问法沿单一因果链连续追问，鱼骨图并行展开多条成因
      en: Five Whys follows one causal chain downward; the fishbone spreads across several parallel causes
    src: ai-draft-claude-sonnet-5-5
  - term: mece
    boundary:
      zh: MECE 是分类要不重不漏的原则，鱼骨图的分支标签只是提示
      en: MECE is a grouping rule of no overlap and no gaps; fishbone branch labels are only prompts
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Ishikawa Cause-and-Effect Diagram
    lang: en
    src: semantic-anchors
  - text: fishbone diagram
    lang: en
    src: semantic-anchors
  - text: cause-and-effect diagram
    lang: en
    src: semantic-anchors
  - text: Fishikawa
    lang: en
    src: semantic-anchors
  - text: 鱼刺图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 因果图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 石川图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 鱼形分析图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 找原因的鱼骨头图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: cause and effect chart
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Draw an Ishikawa (fishbone) diagram: put the problem at the fish head, add labelled category bones for parallel causes, and break each into specific sub-causes. Treat the result as a list of suspects to verify.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请画一张鱼骨图（Ishikawa Diagram）：问题放在鱼头，用带标签的分支列出并行的成因类别，并细化为具体子原因，结果视为待验证的嫌疑清单。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - five-whys
    - dmaic
    - fmea
    - sipoc
    - mece
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:ishikawa-diagram
---

### Core concepts

- **One Effect, Many Branches:** The problem statement sits at the head of the fish. A spine runs to it, and labelled bones branch off, each carrying causes of one kind, with sub-causes branching off those. The shape exists to hold *parallel* causes side by side.
- **The Division of Labour With Five Whys:** The Five Whys follow one causal chain downward and are at their best when the chain is real and single. The fishbone spreads across several chains at once and is the tool for problems with contributing factors rather than a cause. Running 5 Whys on a multi-factor problem produces a confident answer about one branch; running a fishbone on a simple chain produces five near-empty branches. Choose by the shape of the causality, not by habit.
- **Categories as Memory Aids:** The branch labels are prompts, not a taxonomy. The manufacturing set is the 5 Ms — Manpower, Machine, Material, Method, Measurement — extended to 8 with Mission, Management and Maintenance. Services use 4–5 Ss (Surroundings, Suppliers, Systems, Skill, Safety); product marketing uses 8 Ps. Software teams routinely invent their own set, and that is within the method rather than a deviation from it.
- **Structured Brainstorming, Not Evidence:** What the diagram produces is a *list of suspects*. It does not rank them, does not test them and does not tell you which one acted. The step that follows — going to the data — is not part of the diagram, which is why so many fishbones end where the real work should have started.
- **Sub-Causes are Where the Value Is:** A branch with one word on it has recorded a category, not a cause. The technique earns its keep two and three levels down, where "Method" becomes a specific step performed in a specific wrong way.
- **One of the Seven Basic Tools:** The fishbone diagram sits alongside the check sheet, histogram, Pareto chart, graphs, scatter diagram and stratification. Together with PDCA and the QC-story format, this set became the foundation of _kaizen_ in Japan.
- **Key Proponent:** Kaoru Ishikawa, who popularised the technique in the 1960s while pioneering quality management at Kawasaki Heavy Industries' shipyards; the basic concept goes back to the 1920s.

### When to use

- Incident and defect analysis where several factors plausibly contributed and no single chain explains the outcome
- Early in an investigation, to widen the candidate set before narrowing it — the opposite move from the Five Whys
- Group settings, where the branches give quieter participants a structured place to contribute
- In the Analyze phase of DMAIC, as the standard generator of cause hypotheses that the data then confirms or kills
- Whenever a team has already converged on one explanation and needs to see what else is on the board

### Common misreadings

- ✗ "The fishbone finds the root cause" — it generates candidates. Evidence decides, and the diagram contains none.
- ✗ "You must use the 6 Ms" — the categories are prompts. A set that fits the domain beats a memorised one.
- ✗ "It replaces 5 Whys" — they answer different shapes of question. Parallel causes: fishbone. One chain: Five Whys. Often both, in that order.
- ✗ "A filled diagram is a finished analysis" — a filled diagram is a hypothesis list that has not been tested yet.
- ✓ "It is MECE thinking applied to causes" — fair as an aspiration; the categories overlap in practice, which is one of the criticisms below.

### Criticism and later changes

- *It does not say what a root cause is.* Mark Paradies of TapRooT lists the gaps: no guidance for building the bones, which depend on what the investigator already knows; none on what counts as a root cause; none on corrective actions. A vote on the causes shows no more than the team's opinion. Paradies, "Fishbone Diagram Root Cause Analysis — Pros & Cons", 7 October 2020.
- *Forcing an incident into a fixed shape is not analysis.* Mark Galley of ThinkReliability objects to the premise itself: "The premise of the fishbone is there is one single effect for a given problem", which "does not reflect the nature of real problems". On the categories: "Making the incident fit into a predefined shape is contrived, not scientific" — the incident already happened and therefore has a structure of its own, which the template overwrites. Galley, "Updating the Fishbone Diagram", 1 February 2021.
- *Brainstorming displaces evidence-gathering.* Galley's practical objection is about where the hour goes: rather than speculating, investigators should "spend that time gathering specific evidence to support or disprove the possible causes". A diagram full of unverified branches can feel like progress while producing none.
- *It cannot surface what the room does not know.* Because the branches come from the participants, the diagram inherits their blind spots and has no mechanism to reveal the omission. Paradies makes the same point about investigators without human-factors training guessing at causes. This limitation is structural, not a matter of facilitation skill.
- *Canonical and unchanged.* The diagram is documented as "one of the seven basic tools of quality control", with Ishikawa popularising it in the 1960s at the Kawasaki shipyards. Ishikawa diagram overview. There is no edition drift here: the 1960s tool and the tool taught today are the same tool.
- *The category sets multiplied, the method did not.* 5 Ms, 8 Ms, 8 Ps and 4–5 Ss all circulate (same source), and teams invent domain-specific sets freely. When precision matters, name the category set in the prompt — otherwise expect the manufacturing 6 Ms by default.
- *Its place in the quality canon is documented and stable.* Ronald D. Moen and Clifford L. Norman list the seven basic tools — "check sheet, histograms, Pareto chart, fishbone diagram, graphs, scatter diagrams and stratification" — and trace them, together with the PDCA cycle and the QC-story format, to the foundation of _kaizen_ in Japan. Moen & Norman, "Circling Back", _Quality Progress_, November 2010, ASQ.
- *The criticism comes from the RCA profession, not from quality management.* The sharpest objections are raised by practitioners who sell structured root-cause methods and who position the fishbone as the thing their approach replaces. That does not make the objections wrong — the missing definition of "root cause" and the absent evidence step are real — but it explains where the discourse lives and why quality-management sources report none of it.

Keywords: Ishikawa diagram, fishbone diagram, cause and effect diagram, 6M, seven basic tools of quality, root cause analysis, kaizen, Kawasaki, quality
