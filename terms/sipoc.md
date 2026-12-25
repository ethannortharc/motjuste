---
id: mj-2gv6cw1t
slug: sipoc
name:
  zh: SIPOC（供应商-输入-流程-输出-客户图）
  en: SIPOC
type: methodology
domains:
  - thinking/problem-solving
  - product/requirements
definition:
  zh: 用一页五列表格划定流程边界的工具
  en: A one-page table that sets the boundaries of a process by listing what feeds into it and what it delivers to whom.
checklist:
  - id: p1
    zh: 五列一页：每个 SIPOC 都是同一种表格
    en: 'Five Columns, One Page: Every SIPOC is the same table.'
  - id: p2
    zh: 作用是划定边界：在争论流程内部问题之前，先回答流程从哪开始、到哪结束，两侧各是谁
    en: 'Its Job is Drawing the Boundary: SIPOC answers "where does this process start and stop, and who is on each side?" before anyone argues about what is wrong inside it.'
  - id: p3
    zh: 先写流程，只写高层步骤：流程列只有四到七个高层步骤，从明确的起点到明确的终点，其余各列由此向外填写
    en: 'Process First, at a High Level: The Process column has only four to seven high-level steps from a stated start to a stated end, and the other columns are filled outward from it.'
    src: ai-draft-claude-opus-5-5
  - id: p4
    zh: 客户要具体且可有多个：客户列要求说清每个输出究竟由谁接收，包括内部交接方
    en: 'Customers are Plural and Named: The Customers column forces the question of *who exactly* receives each output — internal handover partners included.'
  - id: p5
    zh: 只写跨越边界的对象而非细节：输入和输出是穿过边界的文件、数据、决策、物料
    en: 'Boundary Objects, Not Detail: Inputs and Outputs are the things that cross the boundary: documents, data, decisions, material.'
  - id: p6
    zh: 先定范围再找原因：这张表只划定范围，原因分析、解决方案和详细流程图放到后面的步骤
    en: 'Scope Before Causes: The table only sets the scope; causes, solutions and detailed process maps come in later steps.'
    src: ai-draft-claude-opus-5-5
confusables:
  - term: ishikawa-diagram
    boundary:
      zh: 石川图（鱼骨图）在已定范围内按类别推测问题成因，而不是划定流程边界
      en: An Ishikawa diagram groups candidate causes of a problem inside a scope; it does not draw the process boundary
    src: ai-draft-claude-sonnet-5-5
  - term: dmaic
    boundary:
      zh: DMAIC 是完整的五阶段改进路线，SIPOC 只是其定义阶段常用的一个工具
      en: DMAIC is the full five-phase improvement roadmap; SIPOC is just one tool used in its Define phase
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Suppliers, Inputs, Process, Outputs, Customers
    lang: en
    src: semantic-anchors
  - text: high-level process map
    lang: en
    src: semantic-anchors
  - text: process scoping diagram
    lang: en
    src: semantic-anchors
  - text: 供应商输入输出客户表
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 流程边界一页纸
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 高层级流程图
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 五列流程范围表
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: suppliers inputs process outputs customers table
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: one-page process scope diagram
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: COPIS
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Produce a SIPOC on one page with five columns: Suppliers, Inputs, Process (five to seven steps), Outputs, Customers. Fill Process first, then Outputs, Customers, Inputs, Suppliers, and list only items crossing the boundary.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请在一页内做出 SIPOC（供应商-输入-流程-输出-客户图），含五列：供应商、输入、流程（5–7步）、输出、客户。先填流程，再填输出、客户、输入、供应商，只列跨越边界的内容。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - dmaic
    - dmadv
    - ishikawa-diagram
    - event-storming
    - mece
tasks:
  - id: methodology/returns-scope
    prompt: 'An online shop''s returns process takes three weeks and customers complain. Before an improvement project starts, prepare the overview that sets the project''s scope. Method: {{term}}.'
    output: outline
    zh: 网店的退货流程要三周，顾客抱怨。改进项目开始前，准备一份划定项目范围的概览，方法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:sipoc
---

### Core concepts

- **Five Columns, One Page:** Every SIPOC is the same table. *Suppliers* provide the *Inputs*; the *Process* — five to seven steps, no more — turns them into *Outputs*; the *Customers* receive them. The one-page limit is not a convention, it is the tool. A SIPOC that needs a second page has become a process map and lost its job.
- **Its Job is Drawing the Boundary:** SIPOC answers "where does this process start and stop, and who is on each side?" before anyone argues about what is wrong inside it. In DMAIC it belongs to the Define phase, and it is also a standard opener for kaizen events.
- **Process First, Then Outward:** The usual fill order is P → O → C → I → S: name the process steps, then what comes out, then who receives it, then what goes in, then who supplies it. Starting with Suppliers invites a shopping list; starting with the Process keeps the scope honest.
- **Customers are Plural and Named:** The Customers column forces the question of *who exactly* receives each output — internal handover partners included. Most scoping arguments turn out to be disagreements hiding in this column.
- **Boundary Objects, Not Detail:** Inputs and Outputs are the things that cross the boundary: documents, data, decisions, material. Anything that never crosses the line belongs inside the Process column or nowhere.
- **COPIS Reverses the Reading:** The tool is sometimes called COPIS and filled out from the customer back to the supplier, to put the customer's needs first. Same five columns, opposite direction, different conversation: COPIS starts from what the customer needs and asks what must be true upstream.
- **Where it Sits Among the Tools:** SIPOC scopes, an Ishikawa diagram hypothesises causes inside that scope, and detailed process mapping comes later. Using SIPOC for any of the other two jobs is the most common way to waste it.

### When to use

- At the start of a process improvement effort, before the problem statement is fixed — the scope argument is cheaper on one page
- Whenever "the process" means different things to different people in the room
- For system boundaries in software work: SIPOC maps cleanly onto "who calls us, what do they send, what do we return, who consumes it"
- As a Define-phase artefact in DMAIC, and to frame the customer side of DMADV before CTQs are written
- As a warm-up before Event Storming or detailed modelling, to agree what is in and out of scope

### Common misreadings

- ✗ "A SIPOC is a process map" — it is deliberately the opposite: five to seven steps, no branching, no swim lanes. Detail is someone else's tool.
- ✗ "Customers means paying customers" — it means whoever receives an output, mostly colleagues.
- ✗ "COPIS is a different tool" — same table, reversed reading order, customer-first.
- ✗ "Once drawn, it is done" — the SIPOC is a scoping agreement, and scoping agreements go stale.
- ✓ "SIPOC is a boundary contract in table form" — fair, and it explains why the arguments it triggers are the point rather than a delay.

### Criticism and later changes

- *Most of them are decoration.* Christian Loyer, then plant manager at Ecolab, writes that the large majority of SIPOCs have no real meaning and make no difference in continuous improvement projects, because they are "not detailed enough" and "not integrated at all" — the columns are filled in but never linked, so nobody can say which supplier feeds which input, or which step produces which output. Loyer, "Using an Integrated SIPOC for Better Results", Process Excellence Network, 3 June 2011.
- *Clarity is mistaken for understanding.* The tool's tidiness is itself a hazard: a finished SIPOC can give the impression that the process is understood when only its most general elements have been captured. "Using SIPOC alone won't stop problems occurring within processes", and "it's very simplistic, so it only serves as a starting point for process mapping". Think Insights, "SIPOC Process Analysis".
- *It inherits the blind spots of whoever is in the room.* A SIPOC is only as good as the people who made it. When key people are missing, important items will be missing too, and nothing in the tool shows the gap. An Ishikawa diagram has the same weakness.
- *Old, stable, and unowned.* SIPOC "was in use at least as early as the total quality management programs of the late 1980s" and continues in use today; it is described as a simplification of Philip Crosby's process model. SIPOC overview. No single author claims it, which is one reason the five column names are stable while everything around them varies.
- *COPIS is a live variant, not a historical footnote.* Customer-first ordering is the standard answer where the improvement is driven by customer need rather than by internal defects. Naming COPIS instead of SIPOC changes which column the conversation starts in — a small prompt lever with a real effect.
- *Practitioner extensions circulate.* Integrated and augmented forms — linking the columns to each other, or adding requirements and measures — exist precisely because the plain five-column table stops short. None has displaced the original five letters.

Keywords: SIPOC, COPIS, suppliers inputs process outputs customers, process scoping, high-level process map, define phase, Six Sigma, kaizen, process boundaries
