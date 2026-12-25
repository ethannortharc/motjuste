---
id: mj-w6szp5rm
slug: code-smells
name:
  zh: 代码异味
  en: Code Smells
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 提示代码设计可能有问题的表面特征
  en: Surface symptoms in source code that suggest a deeper design problem and point to a likely restructuring.
checklist:
  - id: p1
    zh: 坏味道是表面症状，不是缺陷或编译错误；代码仍能运行
    en: A smell is a surface symptom, not a bug or compile error; the code still works
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 它暗示更深层的设计问题，需要人来判断确认
    en: It hints at a deeper design problem and needs human judgment to confirm
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 每种坏味道都有可识别的名称，如“过长函数”“依恋情结”
    en: Each smell has a recognisable name, such as Long Method or Feature Envy
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 每种坏味道都对应已知的重构手法
    en: Each smell maps to known refactorings as a remedy
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 源自 Fowler 与 Beck 的重构目录，并被 Martin 等人扩充
    en: Comes from Fowler and Beck's refactoring catalogue, extended by others such as Martin
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: refactoring-catalog
    boundary:
      zh: 重构目录列出的是修复手法，异味是需要被修复的征兆
      en: The refactoring catalog lists the fixes; smells are the symptoms that call for them.
    src: ai-draft-claude-sonnet-5-5
  - term: cohesion-criteria
    boundary:
      zh: 内聚标准衡量模块内部关联程度，许多异味只是低内聚的表现
      en: Cohesion criteria grade how related a module's parts are; many smells are just low-cohesion symptoms.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Bad Smells in Code
    lang: en
    src: semantic-anchors
  - text: Refactoring Smells
    lang: en
    src: semantic-anchors
  - text: 代码坏味道
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 坏味道
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 代码闻起来不对
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 代码有问题的迹象
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: signs of bad code
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Review the code for code smells, naming each one found (as in Fowler's catalogue) and the refactoring that would fix it.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 检查代码中的代码异味（Code Smells），逐一指出（参照 Fowler 的异味清单）并给出对应的重构方法。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - fowler-patterns
    - cohesion-criteria
    - solid-principles
    - solid-srp
    - kiss-principle
    - refactoring-catalog
tasks:
  - id: code-pattern/review-order-report
    prompt: |-
      Review the following Python code and write your review comments for its author. Approach: {{term}}.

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
    zh: 审查下面这段 Python 代码，给作者写审查意见，方法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:code-smells
---

### Core concepts

- **What a smell is:** A sign on the surface of the code that often points to a deeper problem; a reason to look, not proof of a fault
- **Fowler's catalogue:** Chapter 3 of _Refactoring_; the second edition (2018) has, among others, Duplicated Code, Long Function, Large Class, Long Parameter List, Feature Envy, Data Clumps, Primitive Obsession, Divergent Change and Shotgun Surgery
- **Martin's extensions:** Chapter 17 of _Clean Code_ (2008), "Smells and Heuristics", adds smells and heuristics for comments, environment, functions, names and tests
- **Terminology origin:** Kent Beck coined the term while helping Martin Fowler with _Refactoring_ (1999), as Fowler writes in "CodeSmell" (2006)

### When to use

- Code review: a shared vocabulary for "this feels wrong" that turns taste into checkable signals
- Refactoring planning: each smell maps to known refactorings, so a smell is an actionable handle
- Teaching: junior developers learn faster from a named smell + named fix than from abstract design lectures
- Technical-debt inventory: enumerate smells to quantify and prioritise cleanup work
- LLM prompting: asking the model to "identify code smells" activates a richer inspection than "find problems"
- Self-review before PR: a mental pass over the smell list catches issues a reader would otherwise flag

### Key proponents

Kent Beck (coined the term), Martin Fowler (_Refactoring_, 1999, 2nd ed. 2018 — canonical catalogue), Robert C. Martin (_Clean Code_, 2008, chapter 17 — extended enumeration).

Keywords: refactoring, code-quality, clean-code, maintainability, smells
