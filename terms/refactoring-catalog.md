---
id: mj-rq0gcnnq
slug: refactoring-catalog
name:
  zh: Fowler 重构手法目录
  en: Refactoring Catalog according to Fowler
type: code-pattern
domains:
  - engineering/design-principles
  - engineering/workflow
definition:
  zh: Fowler 整理的、有名字有步骤的重构手法集合
  en: Martin Fowler's catalog of named refactorings, each a behavior-preserving restructuring with a motivation and step-by-step mechanics.
checklist:
  - id: p1
    zh: 使用限定名称而非裸动词：“重构”被泛用于任何代码修改，包括改变行为的修改，单说动词几乎不传达信息
    en: 'Use the Qualified Name, Never the Bare Verb: "Refactor" is an everyday word for any code change, including changes that alter behaviour, so the bare verb carries almost nothing.'
  - id: p2
    zh: 保持行为不变是定义本身而非附加条件：重构只改内部结构，可观察行为不变
    en: 'Behaviour Preservation Is the Definition, Not a Side Condition: A refactoring changes internal structure and leaves observable behaviour unchanged.'
  - id: p3
    zh: 小步、有名字：每一步是一个小改动，并写明对应的目录重构名，如提炼函数、以多态取代条件表达式
    en: 'Small Named Steps: Each step is one small change, named after its catalog refactoring, such as Extract Function or Replace Conditional with Polymorphism.'
    src: ai-draft-claude-opus-5-5
  - id: p4
    zh: 坏味道说明为什么，目录说明怎么做：每一步写明它消除的坏味道，如过长函数、过长参数列表、重复的 switch
    en: 'The Smell Says Why, the Catalog Says How: Each step names the code smell it removes, such as Long Function, Long Parameter List or Repeated Switches.'
    src: ai-draft-claude-opus-5-5
  - id: p5
    zh: 两顶帽子：重构时不加功能也不修缺陷；途中发现的缺陷或缺失的功能记下来以后再做，不顺手改
    en: 'Two Hats: No behaviour is added or fixed while restructuring; a bug or missing feature that turns up is noted for later, not changed in passing.'
    src: ai-draft-claude-opus-5-5
  - id: p6
    zh: 每步之后跑测试：代码在步骤之间始终能运行，出错时能马上定位到那一步
    en: 'Tests After Each Step: The tests are run after every step, so the code works between steps and a mistake shows up where it was made.'
    src: ai-draft-claude-opus-5-5
confusables:
  - term: code-smells
    boundary:
      zh: 代码坏味道指出代码哪里有问题，而重构目录给出具体的修改手法
      en: Code Smells name the symptoms that signal a problem; the refactoring catalog gives the named fixes.
    src: ai-draft-claude-sonnet-5-5
  - term: fowler-patterns
    boundary:
      zh: PEAA 是企业应用架构模式目录，不是重构手法目录
      en: PEAA is a catalog of enterprise architecture patterns, not of refactoring moves.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Fowler's refactorings
    lang: en
    src: semantic-anchors
  - text: the refactoring catalog
    lang: en
    src: semantic-anchors
  - text: named refactorings
    lang: en
    src: semantic-anchors
  - text: Fowler 重构清单
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 重构手法大全
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 《重构》书里的手法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 提取函数那类重构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: named refactoring techniques
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Apply refactorings from Fowler's catalog by name (e.g. Extract Function, Move Field). Each must preserve observable behavior, follow its stepwise mechanics, and never be mixed with feature changes.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 按名称应用 Fowler 重构手法目录（Refactoring Catalog）中的手法，如提取函数、搬移字段。每次重构必须保持可观察行为不变，按步骤操作，且不与功能修改混在一起。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - code-smells
    - mikado-method
    - boy-scout-rule
    - red-green-tdd
    - test-seam
tasks:
  - id: code-pattern/order-report-with-tests
    prompt: |-
      Restructure the following Python code without changing its behaviour. It is covered by the tests in test_order_report.py, which all pass and run with `pytest`. Show the final code, then list the steps you took, in order. Approach: {{term}}.

      ```python
      class OrderReport:
          def build(self, orders, customer_name, customer_street, customer_city, customer_zip, fmt):
              total = 0
              lines = []
              for o in orders:
                  if o["status"] == "cancelled":
                      continue
                  price = o["qty"] * o["unit_price"]
                  if o["country"] == "DE":
                      price = price * 1.19
                  elif o["country"] == "FR":
                      price = price * 1.20
                  elif o["country"] == "NL":
                      price = price * 1.21
                  total += price
                  lines.append(o["sku"] + " " + str(o["qty"]) + " " + str(round(price, 2)))
              header = customer_name + "\n" + customer_street + "\n" + customer_zip + " " + customer_city
              if fmt == "text":
                  return header + "\n" + "\n".join(lines) + "\nTotal: " + str(round(total, 2))
              elif fmt == "html":
                  return ("<p>" + header.replace("\n", "<br>") + "</p><ul>"
                          + "".join("<li>" + l + "</li>" for l in lines)
                          + "</ul><p>Total: " + str(round(total, 2)) + "</p>")
      ```
    output: text
    zh: 在不改变行为的前提下重构下面这段 Python 代码。test_order_report.py 里有覆盖它的测试，目前全部通过，用 pytest 运行。给出最终代码和按顺序做的步骤，方法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:refactoring-catalog
---

### Core concepts

- **Use the Qualified Name, Never the Bare Verb:** "Refactor" is an everyday word for any code change, including changes that alter behaviour, so the bare verb carries almost nothing. The form that works is the qualified one — "Fowler's refactoring catalog" — or a named entry, *Extract Function*. Fowler himself polices the distinction: a system that is broken for a couple of days in the meantime is not being refactored.
- **Behaviour Preservation Is the Definition, Not a Side Condition:** A refactoring changes internal structure and leaves observable behaviour unchanged. A change that also fixes a bug or adds a feature is not a refactoring; it is two changes wearing one name. The restriction is what makes the steps safe to apply without re-reading the whole system.
- **An Entry Is a Name Plus Mechanics:** Each catalog entry has a name, a sketch of the before and after, a motivation, and numbered mechanics — the step order that keeps the code working between steps. The mechanics are the part that distinguishes the catalog from a list of good intentions: they tell you where to run the tests.
- **The Smell Says Why, the Catalog Says How:** A code smell names the symptom — Long Function, Feature Envy, Primitive Obsession. The catalog names the treatment and its step order. Pairing them is the intended use: a smell without a named transformation produces a rewrite, and a transformation without a smell produces churn.
- **Two Hats:** Fowler's rule for staying honest: you are either adding function or refactoring, and you may switch hats often, but never wear both at once. This is the discipline that keeps the behaviour-preservation claim true commit by commit.
- **Named Steps Are a Shared Vocabulary:** The catalog does for restructuring what the pattern catalogs did for design. "Extract a parameter object here" is a complete instruction between two people — or between a developer and a model — because the name carries the mechanics with it.
- **Preparatory Refactoring:** Making the change easy before making the change. The refactoring is not cleanup for its own sake; it buys a cheaper next commit, which is also the argument that convinces a manager.
- **Not _Patterns of Enterprise Application Architecture_:** That book covers Repository, Unit of Work, Active Record. Same author, different book, different catalog. Naming the wrong one gets you architecture patterns when you wanted code transformations.

### Where it comes from

The catalog belongs to Martin Fowler's _Refactoring: Improving the Design of Existing Code_ (1999, with Kent Beck, John Brant, William Opdyke and Don Roberts; second edition 2018).

### When to use

- Restructuring legacy code where you want named, reversible steps instead of one large rewrite
- Immediately after a code smell has been identified and you need the matching treatment
- Reviewing a pull request: ask which named refactoring the diff claims to be, and whether behaviour really stayed put
- Preparatory work before a feature, to separate the structural commit from the behavioural one
- Driving a model: "refactor using Fowler's catalog and name each refactoring you apply" yields a step sequence you can review, not a rewrite you have to re-read
- Alongside the Mikado Method when the refactoring will not complete in one step, and test seams when the safety net does not exist yet

### Common misreadings

- ✗ "Refactoring means cleaning up the code" — it means a behaviour-preserving transformation; cleanup that changes behaviour is a rewrite with a flattering label
- ✗ "A big restructuring is a big refactoring" — Fowler calls the long broken build the tell: that is restructuring, not refactoring
- ✗ "The catalog is the smell list" — the smells are the diagnosis chapter; the catalog is the remedy, and most of the book
- ✗ "Fowler's catalog is Repository and Unit of Work" — those are in _Patterns of Enterprise Application Architecture_, a different book
- ✗ "The names are fixed" — the 2nd edition renamed entries (Extract Method became *Extract Function*), so a name alone can date a conversation
- ✓ "Name the refactoring, then run the tests at the step the mechanics say" — the mechanics are the reason the catalog is more than vocabulary

### Criticism and later changes

- *An early attack is known here only from Fowler's reply.* Robert X. Cringely argued in a PBS column that most refactoring is wasted effort and that managers should stop paying for it. We could not find the column online, so its argument stands here as Fowler renders it. Fowler, "RefactoringCringely" (3 June 2003).
- *Measured against software metrics, refactoring looks like it makes things worse.* Stefan Burger and Oliver Hummel ran established metrics over refactorings of Fowler's own Video-Store example and over Lucene, and report "dass bekannte Softwaremetriken Code-Verbesserungen durch Refactoring nicht erkennen können, bzw. umgekehrt betrachtet, Refactoring die Codequalität verschlechtert". Burger and Hummel, "Über die Auswirkungen von Refactoring auf Softwaremetriken", GI (2013). The finding cuts against the metrics rather than against the practice -- which is the point worth carrying into any conversation where a dashboard is the arbiter of code quality.
- *Measured in industry, the practice does not match the definition, and practitioners price in the risk.* Miryung Kim, Thomas Zimmermann and Nachiappan Nagappan asked engineers at Microsoft and analysed the history of Windows 7. Refactoring there is not limited to changes that keep the behaviour, and developers expect substantial cost and risk. The modules refactored most lost more dependencies and complexity than the others, but also grew more. "An Empirical Study of Refactoring Challenges and Benefits at Microsoft", _IEEE Transactions on Software Engineering_ 40(7), July 2014.
- *The test suite is a check, not a proof.* Ralf Reißing warns that a change of structure can bring new defects in, and that running the tests before and after is only a control: it cannot show that nothing changed. Only refactorings in Opdyke's sense, with their preconditions met, provably keep the behaviour. Reißing, "Refactoring", GI-Informatiklexikon.
- *The catalog is maintained and the names moved.* The online catalog supports the 2nd edition (2018) and lists entries such as *Extract Function*, *Change Function Declaration*, *Move Field*, *Replace Conditional with Polymorphism* and *Split Phase*. The first-edition names — Extract Method, Rename Method, Add Parameter — still live in IDE menus and in older team vocabulary, so both naming generations circulate at once. refactoring.com/catalog.

Keywords: refactoring, refactoring catalog, named refactorings, Extract Function, Extract Method, Replace Conditional with Polymorphism, Introduce Parameter Object, Separate Query from Modifier, behaviour-preserving transformation, mechanics, Two Hats, preparatory refactoring
