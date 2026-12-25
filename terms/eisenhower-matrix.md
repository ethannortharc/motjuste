---
id: mj-cfy2ngrs
slug: eisenhower-matrix
name:
  zh: 艾森豪威尔矩阵（四象限法则）
  en: Eisenhower Matrix
type: methodology
domains:
  - business/strategy
definition:
  zh: 按紧急和重要程度把任务分成四格的优先级工具
  en: A 2x2 prioritization grid that sorts tasks by urgency and importance into do, schedule, delegate and delete.
checklist:
  - id: p1
    zh: 以紧急和重要为两条轴的2x2网格
    en: A 2x2 grid with urgency and importance as the two axes
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 紧急且重要的任务归入“做”:立即亲自处理
    en: 'Urgent and important tasks go in Do: handle now yourself'
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 重要但不紧急的任务归入“计划”:安排专门时间
    en: 'Important but not urgent tasks go in Schedule: planned time slots'
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 紧急但不重要的任务归入“委派”:交给他人
    en: 'Urgent but not important tasks go in Delegate: handed to someone else'
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 既不紧急也不重要的任务归入“删除”:彻底放弃
    en: 'Neither urgent nor important tasks go in Delete: dropped entirely'
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: decisional-balance-sheet
    boundary:
      zh: 决策平衡单列出各选项的得失并按重要性加权，用于比较选项，而不是给任务按紧急和重要分类
      en: A decisional balance sheet weighs the gains and losses of options to compare them, rather than sorting tasks by urgency and importance.
    src: ai-draft-claude-sonnet-5-5
  - term: swot
    boundary:
      zh: SWOT 按内部/外部、利/弊四格分析战略处境，而不是给任务排优先级
      en: SWOT sorts a strategic situation into internal/external strengths and weaknesses, not tasks by priority.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Urgent-Important Matrix
    lang: en
    src: semantic-anchors
  - text: Eisenhower Box
    lang: en
    src: semantic-anchors
  - text: Time Management Matrix
    lang: en
    src: semantic-anchors
  - text: 四象限时间管理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 紧急重要四象限
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 任务优先级四格图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 轻重缓急矩阵
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: urgent vs important grid
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: task prioritization quadrant
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Eisenhower Matrix: plot each task on urgency and importance, then place it in one of four quadrants — Do (urgent + important), Schedule (important, not urgent), Delegate (urgent, not important), Delete (neither).'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用艾森豪威尔矩阵（Eisenhower Matrix）：按紧急和重要两个维度给每项任务定位，归入四个象限——立即做（紧急且重要）、计划做（重要不紧急）、委派（紧急不重要）、删除（两者都不是）。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - mece
    - cynefin-framework
    - decisional-balance-sheet
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:eisenhower-matrix
---

### Core concepts

- **Two axes:** Every task is plotted on two independent dimensions — *urgency* (does it demand attention now?) and *importance* (does it contribute to your goals and values?). The central insight is that the two are not the same.
- **Four quadrants:** The 2x2 grid yields four prioritization actions:
  - **Do (urgent + important):** Crises, deadlines, pressing problems — handle immediately yourself
  - **Schedule (important, not urgent):** Planning, prevention, relationship-building, learning — block time deliberately; Covey calls this Quadrant II "the heart of effective personal management"
  - **Delegate (urgent, not important):** Interruptions, some meetings and calls — hand to someone else
  - **Delete (neither urgent nor important):** Busywork, trivia, time-wasters — drop entirely

### When to use

- Triaging a backlog or to-do list when everything feels equally pressing
- Coaching teams to separate genuine importance from manufactured urgency
- Personal time management and weekly planning
- Deciding what to do, delegate, defer, or drop

### Criticism and later changes

- Meng Zhu, Yang Yang & Christopher K. Hsee, "The Mere Urgency Effect", Journal of Consumer Research 45(3): 673–690 (2018; open copy: PMC10159458) — across five experiments people systematically chose tasks merely because they were urgent, even when those tasks were objectively worse than important alternatives. This "mere urgency effect" suggests the matrix's clean two-axis logic fights a deep cognitive bias: simply *seeing* the axes does not stop people from over-weighting urgency.
- Stephen Covey himself, in The 7 Habits, cautions that an urgency-driven life crowds out Quadrant II ("important, not urgent") — the very quadrant he calls the heart of effectiveness. The critique is internal to the framework: its proponent warns the matrix is easy to misuse by living reactively in Quadrants I and III.
- General critique that a 2x2 grid oversimplifies prioritization — it treats "importance" and "urgency" as binary and independent, ignoring dependencies, effort/cost, value magnitude, and time-decay, dimensions that richer methods (e.g. weighted scoring, cost-of-delay) make explicit.

### Key proponents

Dwight D. Eisenhower (attrib.) — popularized the urgent/important distinction in an August 19, 1954 speech to the World Council of Churches, where he quoted an unnamed "former college president" (popularly traced to Dr J. Roscoe Miller, president of Northwestern University): "I have two kinds of problems, the urgent and the important. The urgent are not important, and the important are never urgent." Stephen R. Covey turned the distinction into the four-quadrant "Time Management Matrix" in *The 7 Habits of Highly Effective People* (1989), Habit 3 ("Put First Things First")

Keywords: prioritization, time-management, urgency, importance, productivity
