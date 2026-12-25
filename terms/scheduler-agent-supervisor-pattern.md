---
id: mj-qxat7je3
slug: scheduler-agent-supervisor-pattern
name:
  zh: 调度器-代理-监督器模式
  en: Scheduler Agent Supervisor
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 用三个角色协调多步分布式任务，确保整体成败
  en: Coordinate a set of distributed actions as a single logical operation so the operation as a whole either succeeds or fails.
checklist:
  - id: p1
    zh: 通过三个逻辑角色协调多步分布式任务
    en: Coordinates a multistep distributed task through three logical actors
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 编排整体任务的各个步骤
    en: Orchestrates the steps of the overall task
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 同时处理成功和失败的执行
    en: Handles both successful and failed runs
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 把任务视为一个整体操作，要么成功要么失败
    en: Treats the task as one logical operation that succeeds or fails as a whole
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Scheduler Agent Supervisor pattern
    lang: en
    src: azure-architecture-center
  - text: 分布式任务协调模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 调度代理监督模式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 多步任务容错编排
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 三角色任务编排
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: distributed workflow coordinator
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Scheduler Agent Supervisor pattern: use three logical actors to orchestrate a multistep distributed task, handle success and failure, and ensure the whole operation succeeds or fails as one.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请应用调度器-代理-监督器模式（Scheduler Agent Supervisor）：用三个逻辑角色编排多步分布式任务，处理成功与失败，使整体操作要么全成功要么全失败。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': azure-architecture-center
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: azure-architecture-center:scheduler-agent-supervisor
---

### Context and problem

Applications often perform tasks that span multiple steps, and some steps might invoke remote services or access remote resources under the orchestration of application logic. Interaction with anything outside the local process exposes the task to a range of failure modes. The orchestrating logic must handle these failure modes without losing the integrity of the operation as a whole.

### Solution

The Scheduler Agent Supervisor pattern coordinates a multistep distributed task through three logical actors. These actors orchestrate the steps to be performed as part of the overall task, and handle both successful and failed runs.

### When to use

- A process runs in a distributed workload and must remain resilient to both communication failures and operational failures across the services and resources it coordinates.
- Background jobs orchestrate multistep workflows whose steps involve remote services or resources, and the workflows as a whole must either complete or be undone cleanly. Common examples include order processing and resource provisioning. For more information, see Best practices for background jobs.

### When not to use

- The task doesn't invoke remote services or access remote resources. There's no distributed failure surface for the Scheduler, Agent, and Supervisor roles to mitigate. The pattern's coordination overhead adds cost with no resiliency benefit.

### Issues and considerations

- Implementation complexity. This pattern is difficult to implement and requires thorough testing of every failure mode the system can experience. Plan for fault-injection testing along with functional testing.
- Retry amplification. Independent retry limits at the Agent, orchestration runtime, client library, messaging, and Supervisor layers multiply the number of calls to a failing dependency. Designate the Scheduler as the owner of a durable end-to-end retry budget, and configure or disable retries at the other layers so their combined maximum can't exceed the budget.
- Admission control. The pattern doesn't limit how much work can be in flight at once. Because the Scheduler is built to never lose work it accepts, a slow or failing downstream service produces a growing population of processing records rather than visible backpressure to the submitter. The submission path needs its own admission control, such as a bounded queue, a cap on concurrent in-flight tasks, or rejection of new submissions when the pending backlog crosses a threshold. This backpressure helps ensure that a downstream incident doesn't silently cause an unbounded state-store backlog.
- Recovery state durability. The Scheduler recovery and retry logic is complex and depends on the state held in the state store. You might also need to record the information required to drive a compensating transaction in a durable store, and the compensating transaction itself can fail. Treat the state store and any compensating-transaction log as first-class durable assets. These assets must outlive the Scheduler, the Agents, and the Supervisor, and they must be recoverable independently of the workers that write to them.
- Dual-write issue. Submitting a task typically involves more than one durable write. For example, a task might need to write both an application record in a business database and an initial record in the state store. These writes don't share a transaction, so if only one write completes, an application record might have no state-store record or a state-store record might have no application record. The current pattern itself doesn't resolve this dual-write problem. Common solutions include writing inside a durable orchestration with a compensating delete on failure, applying the Transactional Outbox pattern, or using a stable identifier such as the application's own task ID to make each write safely repeatable.
- Workflow and state versioning. Long-running tasks can span deployments, so changes to workflow logic or persisted state can prevent replay, recovery, or compensation for in-flight work. Version both contracts, and retain compatible code and state handling until no active task depends on them.
