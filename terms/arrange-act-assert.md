---
id: mj-7zd464gz
slug: arrange-act-assert
name:
  zh: Arrange-Act-Assert（AAA，准备/执行/断言）
  en: Arrange-Act-Assert (AAA)
type: methodology
domains:
  - engineering/testing
  - engineering/patterns/testing
definition:
  zh: 单元测试主体分为准备、执行、断言三个阶段的写法
  en: A convention for structuring a unit test body into separate setup, execution and verification sections.
checklist:
  - id: p1
    zh: 单个测试体按顺序分为三个阶段：准备、执行、断言
    en: 'One test body is split into three ordered phases: arrange, act, assert'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 执行阶段只对被测对象做一次操作
    en: Act contains a single action on the system under test
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 断言阶段只在操作之后检查结果，不再夹杂其他操作
    en: Assert checks the outcome only after the action, with no further actions mixed in
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 没有独立的清理阶段，这与四阶段测试不同
    en: Has no explicit teardown phase, unlike the Four-Phase Test
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 组织的是面向开发者的测试代码，而非 Given-When-Then 那样的领域语言场景
    en: Structures test code for developers, not domain-language scenarios like Given-When-Then
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: bdd-given-when-then
    boundary:
      zh: Given-When-Then 用领域语言描述验收场景，给不读代码的人看，而非单个测试的代码结构
      en: Given-When-Then shapes acceptance scenarios in domain language for non-coders, not the code layout of one test
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 3A
    lang: en
    src: semantic-anchors
  - text: the AAA pattern
    lang: en
    src: semantic-anchors
  - text: Setup-Exercise-Verify
    lang: en
    src: semantic-anchors
  - text: Build-Operate-Check
    lang: en
    src: semantic-anchors
  - text: 测试三段式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 3A测试
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 准备执行断言
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 单元测试三步写法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 3A unit test
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: setup act verify test structure
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Arrange/Act/Assert pattern
    lang: en
    src: java-design-patterns
  - text: Given/When/Then
    lang: en
    src: java-design-patterns
  - text: 测试分三段写
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 先准备再执行再检查
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: AAA测试写法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: three-part unit test structure
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: setup, execute, verify test layout
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Arrange/Act/Assert
    lang: en
    src: java-design-patterns
snippets:
  - text: 'Write each unit test in Arrange-Act-Assert form, spelling out the full name rather than "AAA": Arrange sets up the object and collaborators, Act performs exactly one action, Assert checks the outcome. A second Act means a second test.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 每个单元测试都按 Arrange-Act-Assert（准备-执行-断言）编写，写全名而不是缩写 AAA：准备段搭好对象和协作者，执行段只做一个动作，断言段检查结果。出现第二个动作就拆成第二个测试。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - bdd-given-when-then
    - gherkin
    - test-double-meszaros
    - red-green-tdd
    - test-data-builder
    - page-object-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:arrange-act-assert
merged_from:
  - mj-hb4myaga
---

### Core concepts

- **Write the Name Out — the Acronym Points Somewhere Else:** "AAA" is the standard abbreviation for Authentication, Authorization and Accounting in network access control, and that is what the three letters alone bring to mind. Spell out Arrange-Act-Assert in prompts, in test comments and in team vocabulary.
- **Three Phases, One Action:** Bill Wake's own definitions. *Arrange*: set up the object to be tested, with the collaborators it needs. *Act*: act on it through a method that changes it, with parameters where it takes any. *Assert*: make claims about the object, its collaborators, its parameters and, rarely, global state. The decisive word is *one* action: a second Act in the same test means a second test.
- **Origin, Dated by the Author Himself:** Wake's post "3A – Arrange, Act, Assert" is dated 26 April 2011 and says: "I (Bill Wake) observed and named the pattern in 2001." The 2001 date is therefore the author's own recollection, written down ten years later, not a contemporaneous record.
- **The Fourth Phase Is the One AAA Drops:** Meszaros' Four-Phase Test names "fixture setup, exercise SUT, result verification and fixture teardown". AAA renames the first three and leaves the fourth implicit — "In the fourth phase, we tear down the test fixture to put the world back into the state in which you found it." In a test that touches files, databases, clocks or global state, that omission is yours to fix; AAA will not remind you.
- **Not the Same Altitude as Given-When-Then:** Given-When-Then shapes an *acceptance scenario* in the language of the domain, written to be read by people who do not read code (Gherkin, BDD). Arrange-Act-Assert shapes the *body of one unit test* in code. The structures are parallel; the audience, the artifact and the level are not. Use Given-When-Then to agree on behaviour, Arrange-Act-Assert to lay out the test that checks it.
- **A Swollen Arrange Is a Diagnosis:** When the Arrange block dwarfs Act and Assert, the test is telling you something about the design: too many collaborators, a constructor that demands irrelevant data, hidden dependencies. The two standard remedies are test doubles and test data builders that hide safe defaults.
- **Marking the Phases Is a Discipline, Not Decoration:** Meszaros argues for writing the phases down as comments: it is good self-discipline, because it shows at once when a test checks more than one condition.

### The same split under other names

Setup, Exercise and Verify are the first three of Gerard Meszaros' four phases, and Robert C. Martin's _Clean Code_ says Build-Operate-Check.

### When to use

- Asking for unit tests and wanting one behaviour per test instead of a single method that calls six things and asserts on all of them
- Reviewing tests: the three phases make it visible where a failure comes from — bad setup, wrong call, or wrong expectation
- Teaching test structure, where the named phases give beginners a shape to fill
- Refactoring a test suite whose Arrange sections have grown out of control, as the entry point to builders and test doubles
- Next to BDD when the team needs both levels and keeps confusing them

### Common misreadings

- ✗ "Arrange-Act-Assert means exactly one assertion per test" — contested, and Wake himself writes of that guideline: "I don't follow that guideline too closely." See Criticism and later changes
- ✗ "It is just Given-When-Then for programmers" — same shape, different altitude and different audience
- ✗ "Three phases cover every test" — teardown is missing by construction, and shared setup and multi-step scenarios need adaptations
- ✗ "The comments are the pattern" — the single Act is the pattern; the comments only make a violation obvious
- ✓ "One action per test, with setup and expectation visibly separated from it" — accurate, and the part worth insisting on

### Criticism and later changes

- *The strict reading — one assertion per test — is contested, and the pattern's own author is on the permissive side.* Dave Astels made the case for the rule in "One Assertion Per Test" (Artima, 23 February 2004): tests specify behaviour, and one assertion each keeps the steps small. Wake answered in "Multiple Asserts Are OK" (Industrial Logic, 29 September 2015): several assertions can be a sign of trouble, but some situations make good use of a group of them.
- *The three phases do not fit every test shape, and the teaching literature says so.* The Freie Universität Berlin's AG Software Engineering, in the course material for its Programmierpraktikum (Sommersemester 2026), names two cases where the plain structure breaks down: "Viele Tests teilen dasselbe aufwändige Setup — Kopieren kostet Zeit und erzeugt Fehlerquellen", and "Ein Testszenario besteht aus mehreren aufeinander aufbauenden Schritten, deren Zwischenzustände jeweils überprüft werden sollen." Their remedies are helper functions for the shared Arrange and an A-AA-AA shape with several Act/Assert cycles. The page presents these as adaptations rather than as grounds to abandon the pattern. AG Software Engineering, FU Berlin, "Das AAA-Muster: Strukturierte Unit-Tests".
- *Teardown is a real gap, not a simplification.* Meszaros keeps the fourth phase for a reason — a test that does not put the world back breaks the next one — and AAA's three names give no place to put it. Meszaros, "Four-Phase Test", xunitpatterns.com (the site serves plain HTTP only).

Keywords: Arrange-Act-Assert, 3A, unit test structure, test readability, Four-Phase Test, fixture setup, exercise SUT, result verification, teardown, one assert per test, single condition test, Given-When-Then, Build-Operate-Check

---

*From [Java Design Patterns](https://github.com/iluwatar/java-design-patterns) (MIT)*

The Arrange/Act/Assert pattern is essential in unit testing. This testing method structures unit tests clearly by dividing them into three distinct sections: setup (Arrange), execution (Act), and verification (Assert).

### In plain words

Arrange/Act/Assert is a testing pattern that organizes tests into three clear steps for easy maintenance.

### When to use

- Unit testing, especially within the context of TDD and BDD
- Anywhere clarity and structure are needed in test cases

### Trade-offs

- Improved readability of tests by clearly separating the setup, action, and verification steps.
- Easier maintenance and understanding of tests, as each test is structured in a predictable way.
- Facilitates debugging by isolating test failures to specific phases within the test.
- May introduce redundancy in tests, as similar arrangements may be repeated across tests.
- Some complex tests might not fit neatly into this structure, requiring additional context or setup outside these three phases.

Keywords: Code simplification, Isolation, Testing
