---
id: mj-r6rg1p8g
slug: test-seam
name:
  zh: 接缝（Seam）
  en: Test Seam
type: methodology
domains:
  - engineering/testing
definition:
  zh: 不改原地代码就能替换行为的程序位置
  en: A seam is a place in a program where behavior can be changed without editing the code at that place.
checklist:
  - id: p1
    zh: Seam：程序中无需修改该处代码就能改变行为的位置
    en: 'Seam: A place in a program where behavior can be altered without editing the code at that place.'
  - id: p2
    zh: Enabling Point（启用点）：每个接缝都配有一个在接缝之外选择行为的位置，如构造函数参数、classpath 条目
    en: 'Enabling point: every seam has a place outside it where the behaviour is chosen, such as a constructor parameter or a classpath entry'
  - id: p3
    zh: Object Seam：面向对象代码中最常见的接缝，靠多态在启用点注入子类或接口实现
    en: 'Object Seam: The most common seam in object-oriented code.'
  - id: p4
    zh: Link Seam：以链接器、classpath 或模块加载器作为启用点
    en: 'Link Seam: The linker, classpath, or module loader is the enabling point.'
  - id: p5
    zh: Preprocessing Seam：存在于带宏预处理器的语言（C、C++）中
    en: 'Preprocessing Seam: Available in languages with a macro preprocessor (C, C++).'
  - id: p6
    zh: 打破依赖：找出接缝是为了解开写死的依赖，让遗留代码无需先重构就能被测试
    en: 'Breaking dependencies: seams are found in order to loosen hard-wired dependencies, so that legacy code can be tested without being restructured first'
confusables:
  - term: test-double-meszaros
    boundary:
      zh: 测试替身是被换进去的对象，而接缝是允许替换发生的位置
      en: A test double is the object swapped in, whereas a seam is the place that allows the swap.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Seam (Feathers)
    lang: en
    src: semantic-anchors
  - text: Legacy Seam
    lang: en
    src: semantic-anchors
  - text: 测试接缝
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 可替换点
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 遗留代码的缝
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不改代码就能换行为的地方
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: place to swap behavior without editing code
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: legacy code seam
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Identify a Test Seam (Feathers) in this legacy code: a place where behavior can change without editing that spot. Name its enabling point, such as a constructor parameter, and use it to substitute the dependency in tests.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 在这段遗留代码中找出测试接缝（Test Seam，Feathers）：即无需修改该处代码就能改变行为的位置。指明它的启用点（如构造函数参数），并用它在测试中替换依赖。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - tdd-london-school
    - testing-pyramid
    - test-double-meszaros
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:test-seam
---

### Core concepts

- **Seam:** A place in a program where behavior can be altered without editing the code at that place. Feathers defines it as "a place where you can alter behavior in your program without editing in that place" ("Working Effectively with Legacy Code", Addison-Wesley, 2004, Chapter 4: "The Seam Model").
- **Enabling Point:** Every seam has a paired enabling point — a location outside the seam where the choice of behavior is made (e.g., a constructor parameter, a classpath entry, a preprocessor define). The enabling point is where test substitution happens; the seam is what makes it possible.
- **Object Seam:** The most common seam in object-oriented code. Polymorphism means the method executed is determined at runtime; injecting a subclass or interface implementation at the enabling point replaces the dependency without touching the callee. Feathers recommends this type for OO languages.
- **Link Seam:** The linker, classpath, or module loader is the enabling point. Substituting a different library or class at link time swaps behavior without source changes. Useful when object seams are unavailable (e.g., static method calls, final classes).
- **Preprocessing Seam:** Available in languages with a macro preprocessor (C, C++). Preprocessor defines are the enabling points; macros rewrite code before compilation, allowing test-time substitution without modifying production source.
- **Breaking dependencies:** The purpose of identifying seams is to break hard-wired dependencies so that units of legacy code can be placed under test — without first restructuring the production logic.

### When to use

- Introducing tests into an untested legacy codebase without restructuring production code first
- Identifying where a test double can be injected when direct construction prevents replacement
- Choosing between object, link, or preprocessing seams based on language constraints and available tooling
- Naming testability boundaries in design or code-review discussions — seam vocabulary makes visible what can and cannot be intercepted in a test

### Criticism and later changes

- Martin Fowler extended the concept in "Legacy Seam" (bliki, 2023), adapting it to TypeScript and JavaScript: module-level exports become a modern enabling point alongside classic OO and link seams, and the article broadens the use beyond pure testing to legacy displacement and behavior probing.
- Mike Bland connected seams to interface quality in "Legacy code, seams, and the most important design guideline" (2023), arguing that object seams are the most common and flexible kind and that seam quality tracks directly with interface quality (Scott Meyers: "Make interfaces easy to use correctly and hard to use incorrectly").

### Key proponents

Michael Feathers ("Working Effectively with Legacy Code", Addison-Wesley, 2004, Chapter 4: "The Seam Model" — coined the term and the three-type taxonomy)

Keywords: legacy-code, seams, testability, refactoring, dependency-breaking
