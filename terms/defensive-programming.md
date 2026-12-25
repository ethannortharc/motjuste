---
id: mj-stbvt1nm
slug: defensive-programming
name:
  zh: 防御式编程
  en: Defensive Programming according to McConnell
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 在边界校验外部输入，内部用断言查错的编码方式
  en: A coding approach that validates outside data at a boundary and uses assertions inside to catch bugs that should never happen.
checklist:
  - id: p1
    zh: 保护程序免受非法输入：来自程序外部（文件、用户、网络、其他系统）的数据在使用前先校验
    en: 'Protect the Program from Invalid Input: Data from outside the program -- files, users, the network, other systems -- is checked before it is used.'
  - id: p2
    zh: 路障（隔离墙）：麦克康奈尔在程序中划一条线，线外数据不可信，线内数据视为干净
    en: 'The Barricade: McConnell draws one line through the program.'
  - id: p3
    zh: 外部做错误处理，内部用断言：生产中可能出现的情况（如文件缺失、记录格式错误）在路障处做错误处理
    en: 'Error Handling Outside, Assertions Inside: Conditions that can occur in production -- a missing file, a malformed record -- get error handling at the barricade.'
  - id: p4
    zh: 健壮性与正确性：有的系统应带着降级结果继续运行，有的则宁可停止也不能给出错误结果
    en: 'Robustness Versus Correctness: Some systems should keep running with a degraded answer, others must stop rather than give a wrong one.'
  - id: p5
    zh: 对防御式编程本身也要有防备：该章结尾警告不要过度防御
    en: 'Being Defensive About Defensive Programming: McConnell''s chapter ends with a warning against overdoing it.'
  - id: p6
    zh: 不同于契约式设计，但可以协调：契约式设计把每项检查只交给一方，反对双方重复检查
    en: 'Not Design by Contract, but Reconcilable With It: Design by Contract assigns each check to exactly one party and rejects double-checking on both sides.'
confusables:
  - term: design-by-contract
    boundary:
      zh: 契约式设计把每项检查明确分给调用方或实现方，不在两边重复检查
      en: Design by Contract assigns each check to exactly one party, caller or supplier, and rejects double-checking on both sides.
    src: ai-draft-claude-sonnet-5-5
  - term: postels-law
    boundary:
      zh: Postel 定律主张接收时宽容、发送时严格，而防御式编程要求对外部输入明确校验
      en: Postel's Law says be liberal in what you accept, while defensive programming explicitly validates outside input.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: defensive programming
    lang: en
    src: semantic-anchors
  - text: defensive coding
    lang: en
    src: semantic-anchors
  - text: 防御性编程
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 先校验输入再处理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 边界校验加断言
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 别信外部数据的写法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: validate input at the boundary
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply defensive programming (McConnell): validate all external input at a barricade and handle errors there, then use assertions inside for conditions that must never occur. Don''t repeat checks in internal helpers.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用防御式编程（Defensive Programming，McConnell 式）：在路障处校验所有外部输入并处理错误，内部用断言检查绝不应出现的情况，不要在内部辅助函数里重复校验。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - design-by-contract
    - defense-in-depth
    - postels-law
    - poka-yoke
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:defensive-programming
---

### Core concepts

- **Protect the Program from Invalid Input:** Data from outside the program -- files, users, the network, other systems -- is checked before it is used. Bad input gets a defined answer: a rejection, an error code, a logged and handled fault. It never gets a quiet wrong result.
- **The Barricade:** McConnell draws one line through the program. Outside it, data is untrusted and every public interface validates. Inside it, data is assumed clean, so internal routines do not repeat the checks. The barricade is what keeps defensive programming from turning into null checks in every helper.
- **Error Handling Outside, Assertions Inside:** Conditions that can occur in production -- a missing file, a malformed record -- get error handling at the barricade. Conditions that must never occur if the code is correct -- a helper called with a null buffer -- get an assertion inside it. An assertion documents an assumption and fails loudly during development; it is not a substitute for validating input.
- **Robustness Versus Correctness:** Some systems should keep running with a degraded answer, others must stop rather than give a wrong one. A text editor may substitute a default; a radiation-therapy controller must not. Choosing which one the system needs is part of the practice, not an afterthought.
- **Being Defensive About Defensive Programming:** McConnell's chapter ends with a warning against overdoing it. Checks everywhere make the code slower, longer and harder to read, and error handling that hides faults makes them harder to find. Debug-only aids are removed or switched off for production; checks that guard real inputs stay.
- **Not Design by Contract, but Reconcilable With It:** Design by Contract assigns each check to exactly one party and rejects double-checking on both sides. Defensive programming starts from the opposite instinct: check wherever a bad value could arrive. The barricade reconciles the two -- validate once at the boundary, then reason by contract and assertion inside. Name which one you want: weak models blend them, and one tested model attributed defensive programming to Bertrand Meyer.

### Where it comes from

The meaning used here is that of chapter 8 of Steve McConnell's _Code Complete_ (second edition, Microsoft Press, 2004), which bears the same name.

### When to use

- Code that reads input it does not control: parsers, file importers, API handlers, device drivers
- Deciding where validation lives in a module, so it happens once at the public interface and not in every private helper
- Choosing between robustness and correctness for a system, and writing the choice down
- Reviewing error handling that swallows exceptions or returns plausible defaults for impossible states
- Driving a model: "apply defensive programming according to McConnell, with a barricade at the public API and assertions inside" asks for a placement, not just for more checks

### Common misreadings

- ✗ "Defensive means wrapping everything in try/catch" -- swallowing errors is the opposite of the practice; a hidden fault is harder to find than a crash
- ✗ "Check every argument in every function" -- the barricade exists so that internal code does not repeat boundary checks
- ✗ "Assertions are input validation" -- assertions catch programmer errors and may be compiled out; user input needs real error handling
- ✗ "Defensive programming and fail-fast are opposites" -- assertions that stop the program at the first broken assumption are part of the practice
- ✗ "Defensive programming is a security architecture" -- that is Defense in Depth; this is a coding practice inside one program
- ✓ "Validate at the boundary, assert inside, and decide whether this system prefers robustness or correctness"

### Criticism and later changes

- *Working around problems makes software fail slowly.* Jim Shore's IEEE Software column argues against the robustness half of the practice: "Some people recommend making your software robust by working around problems automatically. This results in the software 'failing slowly.'" His remedy is assertions that stop at the first broken assumption -- which McConnell's assertion and barricade advice already contains, so the critique lands on the everyday "catch it and carry on" reading of the term, not on the chapter. Shore, "Fail Fast", _IEEE Software_ 21(5), September/October 2004, Design column.

Keywords: defensive programming, barricade, assertions, input validation, error handling, fail fast, robustness, correctness, garbage in, trust boundary, guard clause
