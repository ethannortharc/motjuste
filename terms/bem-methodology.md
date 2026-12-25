---
id: mj-x5bf7wcq
slug: bem-methodology
name:
  zh: BEM（块-元素-修饰符命名法）
  en: BEM Methodology
type: methodology
domains:
  - engineering/workflow
definition:
  zh: 用块、元素、修饰符三部分给CSS类名命名的方法
  en: A CSS naming methodology that structures class names as block, element and modifier to keep styles independent and maintainable.
checklist:
  - id: p1
    zh: 动机：解决大型代码库中的CSS优先级冲突、命名冲突和样式表维护问题
    en: 'Motivation: Solve CSS specificity wars, naming conflicts, and stylesheet maintainability issues in large codebases'
  - id: p2
    zh: 块：自身有独立意义的组件（如menu、button、header）
    en: 'Block: Standalone component that is meaningful on its own (e.g., menu, button, header)'
  - id: p3
    zh: 元素：块的一部分，本身无独立意义（如menuitem、buttonicon）
    en: 'Element: Part of a block with no standalone meaning (e.g., menuitem, buttonicon)'
  - id: p4
    zh: 修饰符：块或元素上改变外观或行为的标记（如button--disabled、menu__item--active）
    en: 'Modifier: Flag on blocks or elements that changes appearance or behavior (e.g., button--disabled, menu__item--active)'
  - id: p5
    zh: 命名规范：block__element--modifier 结构
    en: 'Naming convention: block__element--modifier structure'
  - id: p6
    zh: 独立性：块自成一体、可复用
    en: 'Independence: Blocks are self-contained and reusable'
  - id: p7
    zh: 无级联：避免深层选择器，使用扁平结构
    en: 'No cascading: Avoid deep CSS selectors, use flat structure'
  - id: p8
    zh: 关系明确：通过命名表明清晰的父子关系
    en: 'Explicit relationships: Clear parent-child relationships through naming'
confusables:
  - term: separation-of-concerns
    boundary:
      zh: 关注点分离是通用设计原则，不规定CSS类名的具体命名格式
      en: Separation of Concerns is a general design principle and does not prescribe a CSS class naming format.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Block Element Modifier (BEM) (S)CSS Methodology
    lang: en
    src: semantic-anchors
  - text: 双下划线双横线命名
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: CSS类名命名规范
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 块元素修饰符
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: block__element写法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: block__element--modifier naming
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: CSS class naming convention
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: double underscore CSS naming
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use BEM (Block Element Modifier) naming: classes follow block__element--modifier, blocks are standalone and reusable, and selectors stay flat with no deep cascading.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 BEM（块-元素-修饰符）命名：类名遵循 block__element--modifier，块独立可复用，选择器保持扁平，避免深层级联。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - separation-of-concerns
    - kiss-principle
    - unix-philosophy
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:bem-methodology
---

### Core concepts

- **Motivation:** Solve CSS specificity wars, naming conflicts, and stylesheet maintainability issues in large codebases
- **Block:** Standalone component that is meaningful on its own (e.g., menu, button, header)
- **Element:** Part of a block with no standalone meaning (e.g., menuitem, buttonicon)
- **Modifier:** Flag on blocks or elements that changes appearance or behavior (e.g., button--disabled, menu__item--active)
- **Naming convention:** block__element--modifier structure
- **Independence:** Blocks are self-contained and reusable
- **No cascading:** Avoid deep CSS selectors, use flat structure
- **Explicit relationships:** Clear parent-child relationships through naming
- **Reusability:** Components can be moved anywhere in the project
- **Mix:** Combining multiple BEM entities on a single DOM node
- **File structure:** Often paired with component-based file organization

### When to use

- Large-scale web applications with many components
- Team projects requiring consistent (S)CSS naming conventions
- When (S)CSS maintainability and scalability are priorities
- Projects where developers need to quickly understand (S)CSS structure
- Component-based architectures (React, Vue, Angular)

### Criticism and later changes

- The definition at getbem.com and bem.info is stable and still accurate — BEM itself is a finished methodology
- Mainstream practice has shifted: State of CSS 2024 shows Tailwind CSS "far ahead of other, more traditional competitors", and the survey no longer even tracks naming methodologies as it did in 2020; CSS Modules, CSS-in-JS, and native scoping/nesting/cascade layers solve by platform the global-namespace problem BEM solved by convention

### Key proponents

Yandex development team

Keywords: BEM, Block Element Modifier, CSS, SCSS, naming convention, frontend, stylesheets
