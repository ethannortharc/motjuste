---
id: mj-qnadjzpb
slug: effective-python
name:
  zh: Effective Python（Python 高效编程）
  en: Effective Python
type: methodology
domains:
  - engineering/workflow
definition:
  zh: Python最佳实践的条目式经验手册
  en: A catalogue of short best-practice items for writing idiomatic code in Python, each explaining its reasoning and trade-offs.
checklist:
  - id: p1
    zh: 条目形式：每处改动注明依据的条目（编号或标题），每个条目是一条带理由和权衡的具体规则
    en: 'Items format: Each change names the Item it follows, by number or title; every Item is a short, concrete rule with its reason and trade-offs'
    src: ai-draft-claude-opus-5-5
  - id: p2
    zh: Pythonic 思维：遵循 PEP 8 和 Python 之禅；f-string 优于 % 和 str.format；区分 bytes 与 str；优先用辅助函数而非复杂表达式
    en: 'Pythonic thinking: follow PEP 8 and the Zen of Python, prefer f-strings, tell bytes from str, prefer helper functions to complex expressions'
  - id: p3
    zh: 列表与字典：推导式优于 map/filter；用 enumerate 代替 range；用 zip 并行迭代；用通配解包代替索引；避免在 for/while 后使用 else 块
    en: 'Lists and dictionaries: prefer comprehensions to map and filter, enumerate to range, zip to parallel indexing and unpacking to indexes; avoid else after loops'
  - id: p4
    zh: 函数：抛出异常优于返回 None；用仅限关键字和仅限位置参数增强清晰度；返回生成器而非构建列表
    en: 'Functions: raise exceptions rather than return None, make calls clear with keyword-only and positional-only arguments, return generators instead of building lists'
  - id: p5
    zh: 推导式与生成器：大型推导用生成器表达式；用 yield from 组合生成器；手写迭代前先用 itertools
    en: 'Comprehensions and generators: Use generator expressions for large comprehensions; compose generators with yield from; reach for itertools before hand-rolling iteration'
  - id: p6
    zh: 类与接口：用类组合而非深层嵌套字典/元组；使用 @classmethod 多态；公有属性和 @property 优于 getter/setter
    en: 'Classes and interfaces: compose classes instead of nesting dicts and tuples, use @classmethod polymorphism, prefer public attributes and @property to getters and setters'
  - id: p7
    zh: 资源管理：用 with 语句和 contextlib 处理资源的打开与清理，而不是手写 open/close 或 try/finally
    en: 'Resources: Use with statements and contextlib for setup and cleanup instead of manual open/close or try/finally'
    src: ai-draft-claude-opus-5-5
confusables:
  - term: effective-java
    boundary:
      zh: Effective Java 是Java语言的最佳实践条目集，而非Python
      en: Effective Java is a catalog of best practices for Java, not Python
    src: ai-draft-claude-sonnet-5-5
  - term: effective-go
    boundary:
      zh: Effective Go 是Go语言的惯用法指南，而非Python
      en: Effective Go is an idiomatic-usage guide for Go, not Python
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Python最佳实践
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Pythonic写法指南
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Python编码经验手册
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Python避坑指南
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Pythonic best practices book
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Python idioms and rules
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Python写法规则合集
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Python地道写法手册
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Python best practices book
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Pythonic coding rules
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Follow Effective Python: write Pythonic code per PEP 8, prefer comprehensions and generators, use f-strings, raise exceptions instead of returning None, and use asyncio rather than threads for parallelism.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 遵循 Effective Python：按 PEP 8 写 Pythonic 代码，优先推导式和生成器，使用 f-string，抛出异常而非返回 None，并发场景用 asyncio 而非靠线程做并行。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - effective-java
    - effective-go
    - solid-principles
tasks:
  - id: code-pattern/load-users
    prompt: |-
      Rewrite this Python function, explaining each change in a short comment. Approach: {{term}}.

      ```python
      def load_users(path):
          f = open(path)
          users = []
          lines = f.readlines()
          for i in range(len(lines)):
              line = lines[i]
              parts = line.strip().split(",")
              if len(parts) == 3:
                  users.append({"name": parts[0], "age": int(parts[1]), "email": parts[2]})
              else:
                  print("bad line %d" % i)
          f.close()
          result = []
          for u in users:
              if u["age"] >= 18:
                  result.append(u)
          if len(result) == 0:
              return None
          return result
      ```

      Reply with the code only.
    output: code
    zh: 重写这个 Python 函数，每处改动用简短注释说明，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:effective-python
---

### Core concepts

- **Items format:** A catalog of ~125 short, self-contained "Items", each a concrete best-practice rule with rationale and trade-offs (grouped into chapters)
- **Pythonic thinking:** Follow PEP 8 style and the Zen of Python; prefer f-strings over % and str.format; know the difference between bytes and str; prefer helper functions to complex expressions
- **Lists and dictionaries:** Prefer comprehensions to map/filter; use enumerate instead of range; use zip to iterate in parallel; use catch-all unpacking over indexing; avoid else blocks after for/while
- **Functions:** Prefer raising exceptions to returning None; enforce clarity with keyword-only and positional-only arguments; return generators instead of building lists; never modify default argument values (use None and docstrings)
- **Comprehensions and generators:** Use generator expressions for large comprehensions; compose generators with yield from; reach for itertools before hand-rolling iteration
- **Classes and interfaces:** Compose classes rather than nesting dicts/tuples deeply; use @classmethod polymorphism; prefer public attributes and @property over getters/setters; use functions instead of classes for simple interfaces
- **Metaclasses and attributes:** Use @property and descriptors for reusable attribute behaviour; prefer getattr/getattribute sparingly; validate subclasses with __init_subclass__
- **Concurrency and parallelism:** Use threads for blocking I/O, not parallelism (the GIL); use Queue to coordinate pipelines; use coroutines and asyncio for many concurrent functions; use concurrent.futures and processes for true parallelism
- **Robustness, testing, and collaboration:** Make programs robust and performant (new chapters in the 3rd edition); test with unittest/Mock; document with docstrings; isolate dependencies with virtual environments (venv)
- **Key Proponent:** Brett Slatkin ("Effective Python", Addison-Wesley) — principal software engineer at Google and creator of the book's runnable example suite

### When to use

- Onboarding Python developers to idiomatic, robust ("Pythonic") code
- Code review discussions grounded in a shared, citable rule set ("Item 30: consider generators instead of returning lists")
- Establishing team-wide Python coding standards and conventions
- Explaining Python-specific idioms and pitfalls (comprehensions, generators, the GIL, @property, keyword-only arguments)
- Prompting an LLM to produce idiomatic, production-quality Python code

### Criticism and later changes

- The 3rd edition (Pearson Addison-Wesley, published 20 November 2024, ISBN 978-0-13-817218-3) is the current edition. It expands from the 2nd edition's 90 Items to 125 Items — 35 new Items plus two new chapters on robustness and performance
- The 1st edition (2015) targeted Python 2 as well as 3; the 2nd edition (2019) was Python-3-only through ~3.8; the 3rd edition covers modern Python 3, including features such as the walrus operator, structural pattern matching, and updated typing and asyncio guidance

Keywords: python, best-practices, idiomatic, pythonic, style-guide
