---
id: mj-27vpzr1w
slug: kiss-principle
name:
  zh: KISS 原则（保持简单）
  en: KISS Principle
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 设计和写代码都尽量保持简单，避免不必要的复杂
  en: A design principle that systems work best when kept simple, so unnecessary complexity should be avoided.
checklist:
  - id: p1
    zh: 以简单为设计目标：系统保持简单最有效，尽量避免复杂
    en: 'Simplicity as a design goal: Systems work best when kept simple; complexity should be avoided whenever possible'
  - id: p2
    zh: 避免过度设计：不添加超出当前问题所需的复杂度、抽象或功能
    en: 'Avoid over-engineering: Don''t add complexity, abstraction, or features beyond what the current problem requires'
  - id: p3
    zh: 可读性优先于巧妙：易读易懂的代码胜过精巧但晦涩的方案
    en: 'Readability over cleverness: Code that is easy to read and understand is preferred over sophisticated but opaque solutions'
  - id: p4
    zh: 先做最简单可行的方案：先实现满足需求的最直接做法，需要时再改进
    en: 'Simplest working solution first: Implement the most straightforward approach that satisfies the requirements, then refine if needed'
  - id: p5
    zh: 降低认知负担：更简单的设计减少理解、维护和扩展系统所需的脑力
    en: 'Cognitive load reduction: Simpler designs reduce the mental effort required to understand, maintain, and extend a system'
  - id: p6
    zh: 渐进增强：从简单起步，只有具体需求证明有必要时才增加复杂度（与 YAGNI 搭配）
    en: 'Progressive enhancement: Start simple; add complexity only when justified by concrete requirements (pairs with YAGNI)'
confusables:
  - term: yagni
    boundary:
      zh: YAGNI 专指不要提前实现暂时用不到的功能，KISS 关注的是方案本身要简单
      en: YAGNI says not to build features you don't need yet; KISS is about keeping the solution itself simple.
    src: ai-draft-claude-sonnet-5-5
  - term: dry
    boundary:
      zh: DRY 要求消除重复知识，不等于让方案更简单
      en: DRY is about removing duplicated knowledge, not about making a solution simpler.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Keep It Simple, Stupid
    lang: en
    src: semantic-anchors
  - text: Keep It Super Simple
    lang: en
    src: semantic-anchors
  - text: KISS
    lang: en
    src: semantic-anchors
  - text: Keep It Simple
    lang: en
    src: semantic-anchors
  - text: 保持简单
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 别搞复杂
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 简单就好原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 越简单越好
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 反过度设计
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: don't over-engineer
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: simplest solution that works
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Follow the KISS principle: implement the simplest working solution first, favour readability over cleverness, and avoid abstraction or features the current problem does not require.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 遵循 KISS 原则（Keep It Simple）：先实现最简单可行的方案，可读性优先于巧妙，不添加当前问题不需要的抽象或功能。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - yagni
    - dry
    - solid-principles
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:kiss-principle
---

### Core concepts

- **Simplicity as a design goal:** Systems work best when kept simple; complexity should be avoided whenever possible
- **Avoid over-engineering:** Don't add complexity, abstraction, or features beyond what the current problem requires
- **Readability over cleverness:** Code that is easy to read and understand is preferred over sophisticated but opaque solutions
- **Simplest working solution first:** Implement the most straightforward approach that satisfies the requirements, then refine if needed
- **Cognitive load reduction:** Simpler designs reduce the mental effort required to understand, maintain, and extend a system
- **Progressive enhancement:** Start simple; add complexity only when justified by concrete requirements (pairs with YAGNI)

### When to use

- When facing the choice between a simple and a complex solution
- Reviewing code for maintainability and readability
- Designing APIs, interfaces, or data models
- Onboarding new team members to an unfamiliar codebase
- Refactoring code that has grown unnecessarily complicated

### Key proponents

Kelly Johnson (Lockheed Skunk Works, 1960s), Robert C. Martin ("Clean Code", 2008)

Keywords: kiss, simplicity, design-principles, over-engineering, readability
