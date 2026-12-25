---
id: mj-pbyt97a9
slug: semantic-versioning
name:
  zh: 语义化版本（SemVer）
  en: Semantic Versioning (SemVer)
type: methodology
domains:
  - engineering/workflow
definition:
  zh: 用主版本.次版本.修订号表达变更影响的版本规则
  en: A versioning scheme using MAJOR.MINOR.PATCH numbers to signal whether a release has breaking changes, new features, or bug fixes.
checklist:
  - id: p1
    zh: 版本号形如 主.次.补丁，由三个非负整数组成
    en: Version has the form MAJOR.MINOR.PATCH, three non-negative integers.
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 主版本号递增表示不向后兼容的API变更
    en: Incrementing MAJOR signals backward-incompatible API changes.
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 次版本号递增表示向后兼容的新功能
    en: Incrementing MINOR signals backward-compatible new functionality.
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 补丁号递增仅表示向后兼容的缺陷修复
    en: Incrementing PATCH signals backward-compatible bug fixes only.
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 预发布用连字符后缀，构建元数据用加号后缀；构建元数据不参与优先级比较
    en: Pre-release uses a hyphen suffix and build metadata uses a plus suffix; build metadata is ignored in precedence.
    src: ai-draft-claude-sonnet-5-5
  - id: p6
    zh: 版本号依附于已声明的公共API;0.y.z表示不稳定的初始开发
    en: Versions are tied to a declared public API; 0.y.z marks unstable initial development.
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: conventional-commits
    boundary:
      zh: 约定式提交规范提交信息格式，可用来推导版本号，但本身不定义版本号规则
      en: Conventional Commits standardizes commit messages and can drive version bumps, but does not define version rules.
    src: ai-draft-claude-sonnet-5-5
  - term: keep-a-changelog
    boundary:
      zh: 更新日志规范管的是变更日志怎么写，而非版本号的编号规则
      en: Keep a Changelog standardizes how a changelog is written, not how versions are numbered.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Semantic Versioning Specification
    lang: en
    src: semantic-anchors
  - text: 语义版本号
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 主次修订版本号
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: x.y.z版本号
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 三段式版本号
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: major minor patch versioning
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: semver
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: x.y.z version numbers
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Version releases with Semantic Versioning: MAJOR.MINOR.PATCH, bumping MAJOR for breaking changes, MINOR for backward-compatible features, and PATCH for backward-compatible fixes. Use hyphen suffixes for pre-releases and plus suffixes for build metadata.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用语义化版本（Semantic Versioning）管理发布：格式为 MAJOR.MINOR.PATCH，破坏性变更升主版本，向后兼容的新功能升次版本，向后兼容的修复升修订号；预发布用连字符后缀，构建元数据用加号后缀。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - conventional-commits
    - twelve-factor-app
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:semantic-versioning
---

### Core concepts

- **Version format:**
  - **MAJOR:** Incompatible API changes (breaking changes)
  - **MINOR:** Backward-compatible functionality additions
  - **PATCH:** Backward-compatible bug fixes
  - **Pre-release versions:** Append hyphen and identifiers (e.g., 1.0.0-alpha.1)
- **Build metadata:** Append plus sign and identifiers (e.g., 1.0.0+20241111)
- **Version precedence:** Clear rules for version comparison
- **Initial development:** 0.y.z for initial development (API unstable)
- **Public API declaration:** Once public API declared, version dependencies matter
- **Key Proponent:** Tom Preston-Werner

### When to use

- Libraries and APIs consumed by other software
- Software with defined public interfaces
- Projects requiring dependency management
- Communication of change impact to users/consumers

Keywords: semantic versioning, SemVer, versioning, major minor patch, Tom Preston-Werner
