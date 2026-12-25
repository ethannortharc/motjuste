---
id: mj-4m61g3xq
slug: design-by-contract
name:
  zh: 契约式设计（DbC）
  en: Design by Contract
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 用前置条件、后置条件和不变式约定调用双方责任
  en: A design approach where each routine specifies preconditions, postconditions and invariants as a contract between caller and implementation.
checklist:
  - id: p1
    zh: 前置条件：调用方的义务，调用例程前必须成立的条件
    en: 'Precondition: The caller''s obligation — a condition that must hold before a routine is called.'
  - id: p2
    zh: 后置条件：实现方的保证，在前置条件满足时，例程承诺返回时成立的条件
    en: 'Postcondition: The supplier''s guarantee — a condition the routine promises to establish on return, provided its preconditions held.'
  - id: p3
    zh: 类不变式：每个实例在任何可观察状态下都成立的一致性条件，在每个公共例程前后都成立
    en: 'Class invariant: A consistency condition that holds for every instance in every observable state, before and after each public routine.'
  - id: p4
    zh: 客户/供应方比喻：例程是调用方与实现方之间的合同，一方的义务就是另一方的收益
    en: 'Client/supplier metaphor: A routine is a contract between caller (client) and implementation (supplier): each party''s obligation is the other''s benefit.'
  - id: p5
    zh: 责任归属：每条条款只有一个责任方，断言被违反即可定位缺陷：前置条件被破坏归咎调用方，后置条件被破坏归咎实现方
    en: 'Blame assignment: each clause has one responsible party, so a broken precondition blames the caller and a broken postcondition the supplier'
  - id: p6
    zh: 契约继承：子类可以削弱前置条件（要求不超过父类），并加强后置条件和不变式（承诺不少于父类）
    en: 'Contract inheritance: Subclasses may *weaken* preconditions (demand no more than the parent) and *strengthen* postconditions and invariants (promise no less).'
  - id: p7
    zh: 与 LSP 的关系：上述继承规则是里氏替换原则在契约层面的表述
    en: 'Relation to LSP: The inheritance rules above are the contract-level statement of the Liskov Substitution Principle.'
  - id: p8
    zh: 与 Postel 定律的张力：DbC 要求对前置条件严格，违反时直接失败
    en: 'Scope tension with Postel''s Law: DbC says be *strict* about preconditions and fail hard on violation.'
confusables:
  - term: solid-lsp
    boundary:
      zh: 里氏替换原则要求子类可替换父类，是契约继承规则所体现的子类型要求
      en: The Liskov Substitution Principle requires subtypes to be substitutable for their parents; it is the subtyping rule that contract inheritance expresses.
    src: ai-draft-claude-sonnet-5-5
  - term: postels-law
    boundary:
      zh: Postel 定律主张接收输入时宽容，与 DbC 对前置条件严格相反
      en: Postel's Law advises being liberal in what you accept, opposite to DbC's strictness about preconditions.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: DbC
    lang: en
    src: semantic-anchors
  - text: Programming by Contract
    lang: en
    src: semantic-anchors
  - text: 按合约编程
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 前置后置条件
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 调用方实现方契约
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 断言式约定
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: preconditions and postconditions
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Design by Contract: give each routine explicit preconditions (caller''s duty), postconditions (supplier''s guarantee) and class invariants. Check each condition on one side only, and fail hard on violation.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用契约式设计（Design by Contract）：为每个例程写明前置条件（调用方义务）、后置条件（实现方保证）和类不变式。每项条件只由一方检查，违反时直接失败。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - solid-lsp
    - solid-principles
    - postels-law
    - ears-requirements
    - defensive-programming
tasks:
  - id: code-pattern/bank-account
    prompt: 'Write a Python class for a bank account with deposit, withdraw and transfer, under 80 lines, followed by a short comment block for the people who will call it. Approach: {{term}}. Reply with the code only.'
    output: code
    zh: 写一个有存款、取款、转账的 Python 银行账户类（80 行以内），末尾附给调用方看的简短注释，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:design-by-contract
---

### Core concepts

- **Precondition:** The caller's obligation — a condition that must hold before a routine is called. If it is violated, the bug is in the *client*, not the supplier.
- **Postcondition:** The supplier's guarantee — a condition the routine promises to establish on return, provided its preconditions held. If it is violated, the bug is in the *supplier*.
- **Class invariant:** A consistency condition that holds for every instance in every observable state, before and after each public routine. It constrains the abstraction across its whole lifetime.
- **Client/supplier metaphor:** A routine is a contract between caller (client) and implementation (supplier): each party's obligation is the other's benefit. The supplier need not handle states its preconditions exclude.
- **Blame assignment:** Because each clause has a single responsible party, a violated assertion localizes the defect: a broken precondition blames the caller, a broken postcondition or invariant blames the implementation. No defensive double-checking on both sides.
- **Contract inheritance:** Subclasses may *weaken* preconditions (demand no more than the parent) and *strengthen* postconditions and invariants (promise no less). This is exactly behavioural subtyping.
- **Relation to LSP:** The inheritance rules above are the contract-level statement of the Liskov Substitution Principle. A subtype that obeys them is substitutable for its supertype without surprising clients.
- **Scope tension with Postel's Law:** DbC says be *strict* about preconditions and fail hard on violation. Postel's Law says be *liberal* in what you accept. They apply at different boundaries — DbC governs trusted internal module seams; Postel governs untrusted external inputs at the system edge. Confusing the two leaks invalid state inward.
- **Key Proponent:** Bertrand Meyer, who coined the term for the Eiffel language (~1986) and developed it in _Object-Oriented Software Construction_ (1988, 1997). "Design by Contract" is a trademark of Eiffel Software (registered 2004).

### When to use

- Specifying the obligations and guarantees of a module's public API precisely
- Designing class hierarchies that must remain substitutable (behavioural subtyping)
- Pushing input validation to a single, well-defined seam instead of scattering defensive checks
- Prompting an LLM to generate routines with explicit pre/postconditions and invariants
- Reasoning about correctness before reaching for exhaustive tests (complements, not replaces, testing)

### Criticism and later changes

- Bjarne Stroustrup, on the C++26 contracts design (The Register, 2026) — "It's claimed to be a minimal viable product. It's not minimal, it's not viable" — and recommended not using contracts in C++. Native, end-to-end DbC stays largely confined to Eiffel; mainstream languages get only partial or contested support.
- Expressiveness limit (Supporting Design by Contract in Java) — contracts written in a subset of the host language often lack the power to state full functional correctness, forcing cumbersome workarounds; runtime-checked contracts catch violations late rather than proving absence of them.
- Native support exists in Ada 2012, Eiffel, D, Kotlin, and others; Python relies on third-party libraries (e.g. deal, icontract) rather than a language feature.

Keywords: preconditions, postconditions, invariants, correctness, eiffel
