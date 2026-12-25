---
id: mj-8ad3vwk2
slug: todotxt-flavoured-markdown
name:
  zh: todo.txt 风格 Markdown
  en: todo.txt-flavoured Markdown
type: methodology
domains:
  - thinking/knowledge
definition:
  zh: 用 todo.txt 约定扩展 Markdown 任务清单的写法
  en: A way of writing task lists in Markdown that adds plain-text conventions for priority, project and context tags, and metadata.
checklist:
  - id: p1
    zh: Markdown 任务列表：标准 GitHub 风格语法（- [ ] 未完成，- [x] 已完成）
    en: 'Markdown task lists: Standard GitHub-flavoured markdown syntax (- [ ] uncompleted, - [x] completed)'
  - id: p2
    zh: 优先级标记：使用 todo.txt 的 (A)、(B)、(C)，(A) 最高
    en: 'Priority markers: Uses todo.txt priority notation (A), (B), (C) where (A) is highest priority'
  - id: p3
    zh: 项目标签：以 + 开头，用于归组相关任务（如 +website）
    en: 'Project tags: Prefixed with + to group related tasks (e.g., +website, +semantic-anchors)'
  - id: p4
    zh: 情境标签：以 @ 开头，表示地点/工具/情境（如 @computer、@home）
    en: 'Context tags: Prefixed with @ to indicate location/tool/context (e.g., @computer, @home, @research)'
  - id: p5
    zh: 键值元数据：如 due:YYYY-MM-DD、priority:high 或自定义字段
    en: 'Key-value metadata: Structured data pairs like due:YYYY-MM-DD, priority:high, or custom fields'
  - id: p6
    zh: 日期记录：创建和完成日期使用 ISO 格式（YYYY-MM-DD）
    en: 'Date tracking: Creation dates and completion dates in ISO format (YYYY-MM-DD)'
  - id: p7
    zh: 易读：纯文本，无需特殊工具也能读懂
    en: 'Human readability: Plain text format that remains readable without special tools'
  - id: p8
    zh: 工具无关：Markdown 渲染器和 todo.txt 工具都能处理
    en: 'Tool-agnostic: Can be processed by both markdown renderers and todo.txt tools'
confusables:
  - term: gtd
    boundary:
      zh: GTD 是个人生产力方法论，不是任务的文本书写格式
      en: GTD is a personal productivity method, not a text syntax for writing tasks.
    src: ai-draft-claude-sonnet-5-5
  - term: para-method
    boundary:
      zh: P.A.R.A. 按可行动性组织笔记和文件，不规定任务行的语法
      en: P.A.R.A. organizes notes and files by actionability and defines no task-line syntax.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: todo.txt-flavoured Markdown Task Lists
    lang: en
    src: semantic-anchors
  - text: Enhanced Markdown Tasks
    lang: en
    src: semantic-anchors
  - text: Markdown with todo.txt conventions
    lang: en
    src: semantic-anchors
  - text: 带标签的 Markdown 待办
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Markdown 待办加优先级
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: todo.txt 加 Markdown
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 纯文本任务清单写法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: markdown tasks with priorities and tags
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: todo.txt in markdown
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: enhanced markdown task list
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Write tasks in todo.txt-flavoured Markdown: GitHub task lists (- [ ] / - [x]) with (A)/(B)/(C) priorities, +project and @context tags, key:value metadata like due:YYYY-MM-DD, and ISO dates. Keep it plain-text readable.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用 todo.txt 风格 Markdown（todo.txt-flavoured Markdown）写任务：GitHub 任务列表（- [ ] / - [x]），配合 (A)/(B)/(C) 优先级、+项目与 @情境标签、due:YYYY-MM-DD 等键值元数据和 ISO 日期，保持纯文本可读。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - gtd
    - para-method
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:todotxt-flavoured-markdown
---

### Core concepts

- **Markdown task lists:** Standard GitHub-flavoured markdown syntax (- [ ] uncompleted, - [x] completed)
- **Priority markers:** Uses todo.txt priority notation (A), (B), (C) where (A) is highest priority
- **Project tags:** Prefixed with + to group related tasks (e.g., +website, +semantic-anchors)
- **Context tags:** Prefixed with @ to indicate location/tool/context (e.g., @computer, @home, @research)
- **Key-value metadata:** Structured data pairs like due:YYYY-MM-DD, priority:high, or custom fields
- **Date tracking:** Creation dates and completion dates in ISO format (YYYY-MM-DD)
- **Human readability:** Plain text format that remains readable without special tools
- **Tool-agnostic:** Can be processed by both markdown renderers and todo.txt tools
- **Searchable and filterable:** Easy to grep/search by tags, priorities, or metadata

### When to use

- Task management in markdown documentation
- Project planning and tracking in README files
- GitHub issues and pull request descriptions requiring structured task lists
- Personal productivity systems using plain text
- Documentation that combines narrative with actionable tasks
- When you need both human readability and programmatic parsing
- Team collaboration where tasks need clear priorities and contexts
- Generating consistent task list formats with LLMs

### Where it comes from

- The task lists are those of GitHub-flavoured Markdown
- todo.txt is Gina Trapani's format, described at todotxt.org: one task per line, priorities as (A), projects as +project, contexts as @context

### Trade-offs

- Renders nicely in GitHub, GitLab, and other markdown viewers
- Remains fully functional in plain text editors
- Enables rich metadata without sacrificing readability
- Facilitates both manual and automated task tracking
- The combination has no standard of its own: it is a convention that each project sets for itself, so write the rules down, and paste them into a prompt instead of relying on the name

Keywords: todo.txt, task management, markdown, Gina Trapani, plain text, task lists
