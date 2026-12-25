---
id: mj-j7yjsdw2
slug: command-query-separation
name:
  zh: CQS（命令查询分离）
  en: CQS (Command-Query Separation)
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 方法要么改状态不返回值，要么返回值不改状态
  en: A design principle that every method is either a command that changes state without returning a value, or a query that returns a value without changing observable state.
checklist:
  - id: p1
    zh: 每个方法只能二选一：命令改变状态且不返回值，查询返回值且不改变可观察状态
    en: 'One Rule, Applied Per Method: Every method is either a command, which changes state and returns nothing, or a query, which returns a value and changes no observable state.'
  - id: p2
    zh: 提问不改变答案：查询可在日志、调试器或断言中以任意顺序重复调用，不影响系统
    en: 'Asking a Question Does Not Change the Answer: The payoff is that a query can be called twice, in any order, from a logger or a debugger or an assertion, without moving the system.'
  - id: p3
    zh: 结果由查询提供：调用方要知道命令的结果，就在之后调用单独的查询，而不是从命令的返回值里拿
    en: 'Results Come From Queries: A caller that needs the outcome of a command asks a separate query afterwards, instead of reading a return value from the command.'
    src: ai-draft-claude-opus-5-5
  - id: p4
    zh: 把查询里暗藏的写操作移出去：会创建默认条目、改动调用方可见的数据或触发动作的读取方法，拆成一个查询和一个明确的命令
    en: 'Hidden Writes Are Moved Out of Queries: A getter that creates a default entry, changes data callers can see or triggers an action is split into a query and an explicit command.'
    src: ai-draft-claude-opus-5-5
  - id: p5
    zh: 副作用与可观察的副作用有别：查询仍可填充缓存、累加命中计数或写日志，只要调用方观察不到这些变化
    en: 'Side Effects Versus Observable Side Effects: A query may still fill a cache, count hits or write a log, as long as no caller can observe the change.'
    src: ai-draft-claude-opus-5-5
  - id: p6
    zh: 诊断用途：逐个方法判断是命令还是查询，把两者兼有的方法标出来；CQS 既是写代码的规则，也是读代码的工具
    en: 'The Diagnostic Use: Each method is checked for whether it is a command or a query, and methods that are both are flagged; CQS is a reading tool as much as a writing rule.'
    src: ai-draft-claude-opus-5-5
confusables:
  - term: cqrs
    boundary:
      zh: CQRS 是架构模式，分离读写模型甚至存储，而非单个方法的规则
      en: CQRS is an architectural pattern separating read and write models and often stores, not a per-method rule
    src: ai-draft-claude-sonnet-5-5
  - term: design-by-contract
    boundary:
      zh: 契约式设计用前置、后置条件约束行为，CQS 是其配套的方法划分规则
      en: Design by Contract specifies behavior with preconditions and postconditions; CQS is a method-level rule that supports it
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: CQS
    lang: en
    src: semantic-anchors
  - text: command-query separation
    lang: en
    src: semantic-anchors
  - text: 命令查询分离原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 改状态的不返回值
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 读写方法分开
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 查询不能有副作用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: commands and queries separate methods
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: methods either change state or return value
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Command-Query Separation (CQS): every method is either a command that changes state and returns nothing, or a query that returns a value with no observable side effects. Never mix both.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请遵循命令查询分离（CQS）：每个方法要么是改变状态且不返回值的命令，要么是返回值且无可观察副作用的查询，不要两者混用。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - cqrs
    - design-by-contract
    - vertical-slice-architecture
    - code-smells
tasks:
  - id: code-pattern/inventory-class
    prompt: |-
      Review this TypeScript class and rewrite it, with short comments explaining your changes. Approach: {{term}}.

      ```ts
      class Inventory {
        private stock = new Map<string, number>();
        private log: string[] = [];

        // Returns the quantity left after removing.
        remove(sku: string, qty: number): number {
          const left = (this.stock.get(sku) ?? 0) - qty;
          this.stock.set(sku, left);
          return left;
        }

        getQuantity(sku: string): number {
          this.log.push(`checked ${sku}`);
          if (!this.stock.has(sku)) this.stock.set(sku, 0);
          return this.stock.get(sku)!;
        }

        isLow(sku: string): boolean {
          const low = (this.stock.get(sku) ?? 0) < 5;
          if (low) this.reorder(sku);
          return low;
        }

        private reorder(sku: string) { /* sends a purchase order to the supplier */ }
      }
      ```

      Reply with the code only.
    output: code
    zh: 审查并重写这个 TypeScript 类，用简短注释说明改动，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:command-query-separation
---

### Core concepts

- **One Rule, Applied Per Method:** Every method is either a command, which changes state and returns nothing, or a query, which returns a value and changes no observable state. Never both.
- **Asking a Question Does Not Change the Answer:** The payoff is that a query can be called twice, in any order, from a logger or a debugger or an assertion, without moving the system. Reading a signature tells you whether the call is safe to repeat — which is exactly the property a reader cannot otherwise recover without reading the body.
- **This Is Not CQRS:** CQRS is an architectural pattern: separate read and write models, often separate stores, usually eventual consistency between them. CQS is a rule about a single method signature, and it applies in a 300-line codebase that will never have two models. Greg Young and Udi Dahan lifted Meyer's method-level rule to architecture; the lift does not replace the original.
- **The Design-by-Contract Motivation:** Design by Contract is the same author's work and the reason CQS exists. Pre-conditions, post-conditions and invariants call queries. If a query mutated, writing a contract would change the thing the contract describes, and assertions could not be compiled out of a release build.
- **Side Effects Versus Observable Side Effects:** A query may fill a cache, increment a hit counter or open a connection. CQS asks about *observable* state — what a caller can detect through the object's own interface. Memoisation is therefore compatible with the rule, not an exception to it.
- **Where the Rule Bends:** pop(), next() on an iterator and atomic compare-and-set all mutate and return, deliberately. Fowler follows the principle when he can, and names popping a stack as the useful idiom he is prepared to break it for. Concurrency makes the case stronger: splitting compare-and-set into a query plus a command introduces the race the atomic operation exists to close.
- **The Diagnostic Use:** CQS is a reading tool as much as a writing rule. Go through an interface and sort the methods into commands and queries; the ones that resist sorting are where the design is unclear, which makes it a specific lens on code smells.

### When to use

- Designing or reviewing a class or module API, when a reader must see from the signature whether a call is safe to repeat
- Sorting an existing interface: any method that both mutates and returns is a question to answer, not automatically a defect
- Wherever assertions, contracts or invariants will call into the code (Design by Contract)
- Writing code a model will extend: a command/query split survives being read out of context better than a convention in the docstring
- Naming the deliberate exceptions, so pop() is a decision in the record and not an oversight
- Per slice in Vertical Slice Architecture, where the command/query split is the natural seam before any CQRS-scale separation

### Common misreadings

- ✗ "CQS and CQRS are the same thing, one is just the abbreviation" — CQS is Meyer's per-method rule from 1988; CQRS is the architectural pattern with two models
- ✗ "CQS means you need separate read and write databases" — that is CQRS; CQS costs nothing architecturally and needs no second store
- ✗ "A query must have no side effects at all" — it must have no *observable* ones; caching and counters are fine
- ✗ "The rule is absolute" — Fowler breaks it for pop() on purpose, and atomic compare-and-set cannot obey it without reintroducing a race
- ✗ "A command may return a status code" — returning an error or a status is the usual, defensible bend; returning the created entity's ID is the contested one
- ✓ "Every method is a command or a query, and the exceptions are named" — the rule plus its named exceptions is the whole practice

### Criticism and later changes

- *The author of the best-known modern write-up refuses to follow it absolutely.* Martin Fowler credits the term to Meyer and finds it very handy to keep methods that change state apart from those that do not. A stack's `pop` does both, and for that Fowler is ready to break the rule. Fowler, "CommandQuerySeparation" (5 December 2005).
- *The database-generated ID is the standing counterexample, and it has a cost either way.* A repository method that saves an entity and returns the ID the database gave it is a command that returns a value. Mark Seemann's way out is to pass the ID in, `void Create(Guid id, T item)`, at a price Seemann concedes: better encapsulation for possibly worse performance. Seemann, "CQS versus server generated IDs" (11 August 2014).
- *Vladimir Khorikov answered that the price is too high.* Replying to Seemann directly: "While this solution clearly solves the problem of violation CQS, it does it at a high cost." His concrete objection is not aesthetic: "Besides the fact that this design results in two calls instead of one, GUIDs hurt performance of inserts." Khorikov, "CQS with Database-Generated Ids" (15 November 2014). The exchange is the most useful criticism available, because both sides accept the rule and disagree only about what obeying it costs.
- *CQS stayed a method-level rule while CQRS took the attention.* The acronym most teams meet first is CQRS, and the method-level original is often assumed to be its abbreviation. Fowler's 2005 entry remains the common modern reference for the original rule, and the 2014 Seemann/Khorikov exchange is still where the hard case is argued.

Keywords: CQS, command-query separation, command, query, modifier, mutator, side-effect free, referential transparency, Eiffel, Meyer, asking a question should not change the answer
