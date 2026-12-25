---
id: mj-ety5vhyp
slug: github-flow
name:
  zh: GitHub Flow（GitHub 工作流）
  en: GitHub Flow
type: methodology
domains:
  - engineering/workflow
definition:
  zh: 从主干拉分支，经 PR 评审后合并的轻量协作流程
  en: A lightweight Git workflow where work is done on short-lived branches off main, reviewed by pull request, then merged and deployed.
checklist:
  - id: p1
    zh: 只有一条长期分支 main,且始终可部署
    en: Single long-lived branch, main, which is always deployable
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 所有工作都从 main 拉出带描述性名称的分支开始
    en: All work starts on a descriptively named branch created from main
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 合并前通过 pull request 讨论并评审
    en: Changes are discussed and reviewed through a pull request before merging
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 合并到 main 后很快部署
    en: Merge to main is followed promptly by deployment
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 没有 develop、release、hotfix 分支，区别于 Git Flow
    en: No develop, release or hotfix branches, unlike Git Flow
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: gitops
    boundary:
      zh: GitOps 是用 Git 中的期望状态持续调和线上系统，而非开发分支协作流程
      en: GitOps reconciles live systems against desired state stored in Git; it is not a branching and collaboration workflow.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 主干加功能分支流程
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 拉分支提 PR 再合并
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: GitHub 分支流程
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: PR 合并即部署
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: branch and pull request workflow
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: feature branch off main
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Follow GitHub Flow: keep main always deployable, create a feature branch for each change, open a pull request for review, then merge into main. State whether merging triggers immediate deployment (Chacon''s original) or not.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 遵循 GitHub Flow：保持 main 随时可部署，每个改动建功能分支，提交 PR 评审后合并回 main。请说明合并是否立即触发部署（Chacon 原版）。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - conventional-commits
    - semantic-versioning
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:github-flow
---

### Core concepts

- **Workflow steps:** Branch from main, commit, open a pull request, discuss and review, merge, deploy at once
- **Key Proponent:** Scott Chacon ("GitHub Flow", 2011), whose original has the deployment follow the merge immediately

### When to use

- Teams practicing continuous delivery or continuous deployment
- Projects where main must always be production-ready
- Issue-driven or ticket-driven development workflows
- Agentic coding workflows where context brevity matters

### Criticism and later changes

- GitHub's current official description has narrowed to a generic branch → PR → review → merge workflow with no deployment step at all — say which of the two you mean

Keywords: git, branching, pull-request, continuous-delivery, workflow, feature-branch, code-review, main-branch
