---
id: mj-v4tgh3hp
slug: keep-a-changelog
name:
  zh: Keep a Changelog（更新日志规范）
  en: Keep a Changelog
type: methodology
domains:
  - engineering/documentation
  - engineering/workflow
definition:
  zh: 面向人阅读、按版本和变更类型整理更新日志的约定
  en: A convention for writing a human-readable release history file, with one entry per version and changes grouped by kind.
checklist:
  - id: p1
    zh: 读者是人：更新日志是写给人看的，而不是给机器
    en: 'The reader is a person: a changelog is written for people, not for machines'
  - id: p2
    zh: 只有六种变更类型：Added、Changed、Deprecated、Removed、Fixed、Security
    en: 'Six change types, no more: Added, Changed, Deprecated, Removed, Fixed and Security'
  - id: p3
    zh: 其余原则：每个版本都有条目、同类变更归组、版本和章节可链接、最新版本在最前
    en: 'The other principles: an entry for every version, changes of one type grouped, versions and sections that can be linked, the latest version first'
  - id: p4
    zh: '[Unreleased] 段放在顶部，用来收集即将发布的变更'
    en: '[Unreleased] sits at the top: a section that collects the changes of the next version'
  - id: p5
    zh: 日期用 ISO 格式，即 YYYY-MM-DD
    en: 'Dates in the ISO format, largest unit first: YYYY-MM-DD'
  - id: p6
    zh: 不能拿提交记录直接当更新日志，因为噪音太多；机器可以起草，取舍由人来做
    en: 'A dump of the commit log is no changelog, because it is full of noise; machines may draft, people decide what goes in'
confusables:
  - term: conventional-commits
    boundary:
      zh: 约定式提交规范的是提交信息格式，常用于自动生成，而这里是手写给人看的日志
      en: Conventional Commits standardises commit messages, often for automation; Keep a Changelog is a curated human-written log.
    src: ai-draft-claude-sonnet-5-5
  - term: semantic-versioning
    boundary:
      zh: 语义化版本规定版本号怎么编，更新日志规范规定每个版本的变更怎么记录
      en: SemVer defines how version numbers are assigned; Keep a Changelog defines how each version's changes are recorded.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: the CHANGELOG.md convention
    lang: en
    src: semantic-anchors
  - text: keepachangelog format
    lang: en
    src: semantic-anchors
  - text: the Added/Changed/Fixed format
    lang: en
    src: semantic-anchors
  - text: CHANGELOG.md 写法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 更新日志规范
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 版本更新记录格式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Added/Changed/Fixed 格式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: CHANGELOG.md format
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: how to write a changelog
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Added Changed Fixed format
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Write the changelog following Keep a Changelog: newest version first, an [Unreleased] section on top, YYYY-MM-DD dates, and changes grouped under Added, Changed, Deprecated, Removed, Fixed and Security. Write for humans, not from raw commit logs.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 按 Keep a Changelog 规范编写更新日志：最新版本在前，顶部放 [Unreleased] 段，日期用 YYYY-MM-DD，变更按 Added、Changed、Deprecated、Removed、Fixed、Security 分组；面向人来写，不要直接照搬提交记录。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - semantic-versioning
    - conventional-commits
    - inverted-pyramid-style
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:keep-a-changelog
---

### Core concepts

- **The Reader Is a Person:** The first guiding principle is the whole argument: "Changelogs are _for humans_, not machines." Everything else in the convention follows from choosing an audience.
- **Six Change Types, No More:** Quoted exactly as the standard prints them -- Added for new features; Changed for changes in existing functionality; Deprecated for soon-to-be removed features; Removed for now removed features; Fixed for any bug fixes; Security in case of vulnerabilities. "Breaking Changes" is *not* one of them; a breaking change appears under Changed or Removed, and the break is signalled by the version number.
- **The Remaining Guiding Principles:** Every version has an entry, changes of the same type stand together, versions and sections can be linked to, the latest version comes first, each version shows its release date, and the file says whether the project follows Semantic Versioning.
- **[Unreleased] Sits at the Top:** Version 2.0.0 asks for an Unreleased section at the top that collects upcoming changes; at release time its contents move into the new version. It is the one section that makes the convention sustainable, because entries get written while the change is fresh.
- **ISO Dates, Largest Unit First:** "Use the YYYY-MM-DD format. It orders from the largest unit to the smallest, avoids the confusion of regional date formats, and is an ISO standard." So: ## [1.2.0] - 2026-10-03.
- **A Dump of the Commit Log Is Not a Changelog:** Version 1.1.0 puts it bluntly: "Using commit log diffs as changelogs is a bad idea: they're full of noise." Version 2.0.0 restates the position as a division of labour -- "machines can draft, but humans curate" -- and leaves CI the mechanical part: moving the Unreleased section into a dated version at release time and checking the format of the file.

### When to use

- Writing or restructuring a CHANGELOG.md for a library or product with external users
- Pairing with semantic-versioning, which the convention asks you to mention and which supplies the version numbers the sections are keyed on
- Settling the argument about what belongs in a release entry: notable user-visible change, yes; internal refactor and typo fix, no
- Reviewing a release process in which the changelog is a git log dump, and the question is whether anyone reads it
- Asking an LLM for release notes, where naming the convention is what produces the correct six categories rather than a plausible-looking set

### Common misreadings

- ✗ "Breaking Changes is one of the standard sections" -- it is not; the six types are fixed, and this is the single most common error
- ✗ "Keep a Changelog is a tool" -- it is a convention for a plain text file; the tools are other projects
- ✗ "The changelog is generated from the commit log" -- the convention says the opposite in both published versions
- ✗ "Every commit needs an entry" -- only notable changes do; the curation is the work
- ✓ "Machines can draft, humans curate" -- the standard's own formulation of where automation stops

### Criticism and later changes

- *The Conventional Commits specification points the other way.* Among its benefits it counts a changelog generated from the commits and a version number worked out from their types; Keep a Changelog wants a person to decide what goes in and how it is said. Conventional Commits 1.0.0.
- *Keep a Changelog's answer, and the sentence the argument turns on.* "A commit and a changelog entry are written for different people, and one does not convert cleanly into the other." Keep a Changelog 2.0.0. Whether that holds is an empirical question about your audience, not a settled one -- for an internal library whose only readers are the contributors, the two audiences coincide and the objection loses its force.
- *Two critics name what a file kept by hand in the repository costs.* Josh Triplett: it keeps running into merge conflicts and makes rebasing almost unusable, and for single changes there is `git log` (Hacker News, 16 February 2015). Jan Krutisch of Depfu: the further the writing is from the change, the more gets forgotten or wrong, while enforced commit messages can give decent results. In doubt, though, Krutisch too advises writing by hand. "Changelogs: To write or to generate?" (2 October 2018).
- *Two published versions, and the site's front page does not point at the newer one.* Version 2.0.0 was published on 7 June 2026, but keepachangelog.com still links "Continue to Keep a Changelog" to /en/1.1.0/. Quote the format safely; quote a version number carefully. 1.1.0 -- 2.0.0. Created and maintained by Olivier Lacan, designed by Tyler Fortune.
- *The format itself did not drift.* The six change types, the [Unreleased] section, YYYY-MM-DD dates and latest-version-first are identical in 1.1.0 and 2.0.0. What 2.0.0 adds is the explicit stance on automation.

Keywords: Keep a Changelog, keepachangelog, CHANGELOG.md, changelog, release notes, Unreleased, Added Changed Deprecated Removed Fixed Security, ISO 8601, reverse chronological, curated changelog
