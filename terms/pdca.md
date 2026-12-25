---
id: mj-nq1mfpm9
slug: pdca
name:
  zh: PDCA（计划-执行-检查-行动循环）
  en: PDCA
type: methodology
domains:
  - thinking/problem-solving
  - engineering/workflow
definition:
  zh: 计划、执行、检查、行动四步不断循环的改进方法
  en: A repeating improvement cycle that tests changes as small experiments and keeps those that prove effective.
checklist:
  - id: p1
    zh: 有四个依序步骤：Plan、Do、Check、Act
    en: 'Has four ordered steps: Plan, Do, Check, Act.'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 是循环往复的环，Act 衔接下一轮 Plan,没有最终终点
    en: Is a cycle that repeats; Act feeds into the next Plan, so there is no final end state.
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 每一轮都是小型实验：提出假设、小范围试行、与预期结果对比测量
    en: 'Each pass is a small experiment: a hypothesis, a small-scale trial and a measured comparison with the expected result.'
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: Act 指变更有效则标准化，无效则调整或放弃
    en: Act means standardising the change if it worked, or adjusting or abandoning it if not.
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 不像 DMAIC 那样内置阶段关卡与统计工具集；其渊源是 Shewhart 与 Deming
    en: Has no phase gates or statistical toolset built in, unlike DMAIC. Its lineage runs from Shewhart and Deming.
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: dmaic
    boundary:
      zh: DMAIC 是六西格玛的五阶段路线，带关卡和统计测量，比 PDCA 更重
      en: DMAIC is a five-phase Six Sigma roadmap with gates and statistical measurement, heavier than PDCA
    src: ai-draft-claude-sonnet-5-5
  - term: a3-problem-solving
    boundary:
      zh: A3 把问题解决过程写在一张纸上，是汇报格式，不是循环本身
      en: A3 tells the problem-solving story on one sheet; it is a reporting format, not the loop itself
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Plan-Do-Check-Act
    lang: en
    src: semantic-anchors
  - text: the Deming cycle
    lang: en
    src: semantic-anchors
  - text: the Deming wheel
    lang: en
    src: semantic-anchors
  - text: the Shewhart cycle
    lang: en
    src: semantic-anchors
  - text: PDSA (Plan-Do-Study-Act)
    lang: en
    src: semantic-anchors
  - text: 戴明环
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 计划执行检查处理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: PDCA循环
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 持续改进四步法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 休哈特循环
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: plan do check act loop
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: continuous improvement loop
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply PDCA (Plan-Do-Check-Act): state a hypothesis, test the change at small scale, check the results against the plan, then standardise it or feed it back into Plan. Repeat the loop continuously.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用 PDCA（计划-执行-检查-行动）：先提出假设，小规模试行变更，对照计划检查结果，再将其标准化或反馈到计划中，并持续循环。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - dmaic
    - dmadv
    - spc
    - five-whys
    - ishikawa-diagram
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:pdca
---

### Core concepts

- **Four Steps, Repeated Forever:** The loop is deliberately small and deliberately endless:
  - **Plan:** state the problem, form a hypothesis about cause and remedy, and decide how the result will be judged
  - **Do:** carry out the change, best on a small scale
  - **Check:** compare the result with what was expected
  - **Act:** make the change the standard if it worked, or go back to Plan if it did not
- **The Scientific Method, Shrunk to Fit a Shop Floor:** PDCA is an experiment loop: hypothesis, trial, evaluation, decision. Its ancestor is Shewhart's 1939 sequence of specification, production and inspection, which he bent from a straight line into a circle precisely because "these three steps must go in a circle instead of in a straight line".
- **Small Scale First:** The Do step is meant to be a *test*, not a rollout. Running the change on a small scale is what keeps a failed hypothesis cheap — and what makes the Check step interpretable at all.
- **Act Means Standardise or Loop:** The step most often skipped. A successful change that is not written into the standard decays; a failed change that is not fed back into Plan teaches nothing. Act is where the loop either compounds knowledge or leaks it.
- **The Engine Under Kaizen:** PDCA, the seven basic quality tools and the QC-story format became the foundation of _kaizen_ in Japan. When a text says "continuous improvement" without naming a method, PDCA is usually what it means.
- **Ancestor of the Phase-Gated Cycles:** DMAIC is PDCA with gates, measurement discipline and statistics bolted on; DMADV is the same lineage applied to design. Both descend from this four-step loop.
- **Deming Preferred "Study":** Deming warned that "check" is misleading, because the English word means "to hold back". His own late formulation is PDSA — Plan-Do-Study-Act — where Study asks what was *learned*, not merely whether the target was hit. See Criticism and later changes: the naming split is not cosmetic.

### When to use

- Any improvement where the remedy is a hypothesis rather than a known fix
- Small, reversible changes that can be tested before they are committed — the loop's economics depend on the test being cheap
- As the frame for retrospectives, incident follow-ups and process experiments that would otherwise end at "we should do better"
- Where an organisation needs a shared vocabulary for "we tried it, here is what we learned" — PDCA gives the four slots
- As the structural skeleton of a management system: ISO 9001:2015 and its siblings are organised around exactly these four steps

### Common misreadings

- ✗ "Deming invented PDCA" — he did not. Japanese executives recast his 1950 Deming wheel into PDCA in 1951; Deming later wrote, "How the PDCA ever came into existence I know not."
- ✗ "PDCA and PDSA are two names for one thing" — Deming himself denied it: asked how the QC circle and the Deming circle relate, he answered, "They bear no relation to each other."
- ✗ "Check means verify the deliverable" — Check compares result with *prediction*. Without a prediction recorded in Plan, there is nothing to check against.
- ✗ "One pass through the cycle is a PDCA" — the method is the repetition. A single loop is an experiment, not an improvement system.
- ✓ "PDCA is the scientific method wearing work clothes" — fair, and the reason its critics measure it against scientific standards.

### Criticism and later changes

- *Few published healthcare studies that claim the method run it as described.* Michael J. Taylor and colleagues reviewed 73 healthcare articles that claimed to use PDSA: two met all five core principles of the method, and 14 documented a sequence of repeated cycles in full. What was measured was rarely the method, so its effect is hard to judge as well. "Systematic review of the application of the plan–do–study–act method to improve quality in healthcare", _BMJ Quality & Safety_ 23(4), 2014, pp. 290–298.
- *Deming rejected the version everyone uses.* Ronald D. Moen and Clifford L. Norman document the objection from the source. In a letter of 17 November 1990, Deming wrote: "Be sure to call it PDSA, not the corruption PDCA." He "warned his audiences that the PDCA version is frequently inaccurate because the English word 'check' means 'to hold back'". Moen & Norman, "Circling Back", _Quality Progress_, November 2010, ASQ. Calling PDCA "the Deming cycle" attributes to Deming a cycle he publicly disowned.
- *Check without prediction degrades into review.* The gap Moen, Nolan and Provost closed in 1991 by requiring prediction and theory in the Plan step is exactly the gap the Taylor review measured twenty years later: cycles run without recorded predictions and without data over time cannot produce the deductive-inductive interplay that makes the loop scientific.
- *The naming split is documented, and the popular name is the "corrupted" one.* Moen and Norman lay out the lineage: Shewhart's cycle (1939) → Deming wheel (1950, JUSE seminar: design, production, sales, research) → Japanese QC's PDCA (1951, per Masaaki Imai, with no individual ever claiming authorship) → Ishikawa's expanded PDCA for TQC (1985) → Deming's Shewhart cycle (1986) → Deming's PDSA, "the Shewhart Cycle for Learning and Improvement" (1993). PDCA won the popularity contest; PDSA carries Deming's intent.
- *PDCA is embedded in the ISO management-system standards.* ISO 9001:2015 names the Plan-Do-Check-Act cycle explicitly in its introduction and organises its requirement clauses along it — planning (6) as Plan, support and operation (7, 8) as Do, performance evaluation (9) as Check, improvement (10) as Act. That embedding is why the four-letter form will not go away, whatever Deming wrote.

Keywords: PDCA, PDSA, Deming cycle, Shewhart cycle, plan do check act, plan do study act, kaizen, continuous improvement, quality
