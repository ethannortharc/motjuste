---
id: mj-5p3mvz9z
slug: conventional-commits
name:
  zh: 约定式提交（Conventional Commits）
  en: Conventional Commits
type: methodology
domains:
  - engineering/workflow
definition:
  zh: 按固定格式书写提交信息的约定
  en: A convention for writing Git commit messages in a fixed structure of type, optional scope, description, and optional body and footer.
checklist:
  - id: p1
    zh: 提交标题以类型标签(如 feat、fix)开头，后接冒号和简短描述
    en: Commit subject starts with a type label (e.g. feat, fix) followed by a colon and a short description
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 类型后可带括号包裹的可选范围，指明受影响的模块
    en: An optional scope in parentheses may follow the type, naming the affected area
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 破坏性变更用类型/范围后的“!”或 BREAKING CHANGE 脚注标明
    en: A breaking change is flagged by "!" after the type/scope or a BREAKING CHANGE footer
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 可选的正文和脚注与标题之间以空行分隔
    en: Optional body and footers are separated from the subject by a blank line
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 结构可被机器解析，类型能对应到变更日志和语义化版本号的升级
    en: The structure is machine-parseable, so types can map to changelog entries and semantic version bumps
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: semantic-versioning
    boundary:
      zh: 语义化版本规定版本号如何递增，而不是提交信息怎么写
      en: SemVer defines how version numbers are bumped, not how commit messages are written.
    src: ai-draft-claude-sonnet-5-5
  - term: 50-72-rule
    boundary:
      zh: 50/72 规则只约束标题和正文的长度与换行，不规定类型前缀
      en: The 50/72 rule only constrains subject and body line length, with no type prefixes.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 提交信息规范
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: commit 格式约定
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: feat fix 前缀提交
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: git 提交写法规则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: commit message convention
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: semantic commits
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: feat/fix commit prefixes
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Write commit messages following Conventional Commits: `type(optional scope)!: description`, with an optional body and footer. Use standard types such as feat and fix, and mark breaking changes with `!`.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: '提交信息遵循约定式提交（Conventional Commits）：格式为 `type(可选范围)!: 描述`，可附正文和脚注。使用 feat、fix 等标准类型，破坏性变更用 `!` 标记。'
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - semantic-versioning
    - github-flow
    - definition-of-done
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:conventional-commits
---

### Core concepts

- **Schema:** `type(scope)!: description`, then an optional body and footer; the scope and the `!` are optional
- **Types:** feat and fix have their meaning from the specification; other types are allowed; docs, style, refactor, perf, test, build, ci and chore are common and come from the Angular convention

### When to use

- everything-as-code paradigm targeted
- team-/community-communication
- repository quality improvements

### Key proponents

Benjamin E. Coe, James J. Womack, Steve Mao

Keywords: conventional commits, commit messages, semantic commits, changelog, git
