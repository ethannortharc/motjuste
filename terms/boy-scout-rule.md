---
id: mj-v3msttx5
slug: boy-scout-rule
name:
  zh: 童子军军规
  en: Boy Scout Rule
type: code-pattern
domains:
  - engineering/design-principles
  - engineering/workflow
definition:
  zh: 改动代码时顺手让它比之前更干净一点的原则
  en: A principle to leave code a little cleaner than you found it whenever you touch it, with small cleanups bounded by the task.
checklist:
  - id: p1
    zh: 清理范围仅限任务已涉及的代码
    en: Cleanup is limited to code the task already touched
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 每次改动都让代码略微更整洁
    en: Each change leaves the code slightly cleaner
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 清理与行为改动可分离，如单独提交
    en: Cleanup is separable from behavior change, e.g. its own commit
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 改进小而渐进
    en: Improvements are small and incremental
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 评审者仍能找到真正的改动
    en: Reviewers can still find the actual change
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: code-smells
    boundary:
      zh: 代码异味是用来识别问题的症状，而非改进代码的行为准则
      en: Code Smells are symptoms for spotting problems, not a rule about improving code as you go.
    src: ai-draft-claude-sonnet-5-5
  - term: mikado-method
    boundary:
      zh: Mikado 方法是为大型重构规划依赖步骤的方法，而非顺手小清理
      en: Mikado Method plans dependency-ordered steps for large refactorings, not small incidental cleanups.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: The Boy Scout Rule
    lang: en
    src: semantic-anchors
  - text: Leave the campground cleaner than you found it
    lang: en
    src: semantic-anchors
  - text: Check in cleaner than you checked out
    lang: en
    src: semantic-anchors
  - text: 顺手重构
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 离开时更干净
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 露营地要更干净
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 顺带清理代码
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: leave code cleaner than you found it
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: opportunistic cleanup
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Boy Scout Rule: leave each file you touch slightly cleaner than you found it. Keep cleanups small and limited to the code the task touches, and separate them from behavioral changes in their own commit.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 遵循童子军军规（Boy Scout Rule）：每个改动过的文件都要比之前略干净。清理要小，且仅限任务涉及的代码，并与行为改动分开提交。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - code-smells
    - red-green-tdd
    - conventional-commits
    - mikado-method
    - lehmans-classification
tasks:
  - id: code-pattern/tail-bug
    prompt: |-
      Users report that tail returns one line too few. Fix it. Show the final code, then the commits you would make, each with its message and what it changes. Approach: {{term}}.

      ```go
      // tail returns the last n lines.
      func tail(lines []string, n int) []string {
      	var out []string
      	if n<=0 { return out }
      	start := len(lines)-n+1
      	if start < 0 { start = 0 }
      	for i:=start;i<len(lines);i++ {
      		l := lines[i]
      		out = append(out, l)
      	}
      	return out
      }

      func readLog(p string) ([]string, error) {
      	f, e := os.Open(p)
      	if e != nil { return nil, e }
      	data, e := io.ReadAll(f)
      	if e != nil { return nil, e }
      	s := string(data)
      	ls := strings.Split(s, "\n")
      	return ls, nil
      }
      ```
    output: text
    zh: 用户反馈 tail 少返回一行，修好它，给出最终代码和你会做的提交（每个提交的说明和改动），做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:boy-scout-rule
---

### When to use

- Fixing a bug in a file nobody has read in years
- Codebases with no dedicated refactoring budget, where improvement has to be smuggled into ordinary work
- As a shared team norm, so the cleanup is expected rather than defended in review
- Where code is generated or changed faster than humans critically review it, and decay would otherwise accumulate unobserved

### Common misreadings

- *Reading it as a licence to refactor anything nearby.* The rule is bounded by what the task already touched. Unbounded, it produces pull requests whose reviewers cannot find the actual change.
- *Mixing structural and behavioural change in one commit.* The cleanup and the fix should be separable, so that a reviewer can read one without the other and a revert does not take both. Kent Beck's _Tidy First?_ makes that separation its central rule.
- *Confusing "cleaner" with "in my style".* Reformatting to personal preference adds diff noise and removes no decay.
- *Applying it without tests.* Then it is not tidying, it is an unreviewed change under a virtuous name.

### Criticism and later changes

- *The cleanup and the fix arrive in the same diff.* Jason Swett names two consequences: a reviewer can hardly tell any more what changed between the old and the new code, and neither the fix nor the refactoring can be rolled back without the other. Some problems, Swett adds, are too big for the rule and need a project of their own that everyone has agreed on. Swett, "Why the Boy Scout Rule is insufficient" (17 December 2018).
- *It cannot reach the debt that matters most.* Philippe Bourgau points out that the rule is local and does not touch design or architecture at a large scale. And a second bound that is rarely stated: people can clean the code only as far as their skills go. Bourgau, "When the Boy Scout Rule Fails" (2 August 2016). The rule is limited both by scope and by whoever happens to open the file.
- *The review burden is real, and has a proposed remedy.* Marius Elvert writes that cleanup found along the way "'pollutes' your merge-/pull-requests, making it harder to review", and answers it with cleanup in its own commit, marked with a BSR: prefix so a reviewer can skip or read it separately -- an approach he restricts to small refactorings. Elvert, Schneide Blog (13 January 2022).
- *The judgement the rule depends on is the one it does not supply.* Every critic above converges on the same missing piece: what counts as "minor" cleanup. The rule states the obligation and leaves the boundary to the person holding the editor.
- *Martin credits the rule to the Boy Scouts, not to himself.* Chapter 1 of _Clean Code_ (Prentice Hall, 2008) takes over the scouts' rule to leave the campground cleaner than you found it. Martin's contribution is the transfer to code.
- *Still advocated, now with conditions attached.* The advocacy since 2022 keeps the rule and adds guards rather than dropping it: cleanup should be "local and limited", and "large refactoring still require a separate task with a separate time slot" -- Anton, DEV Community (23 February 2025).
- *The discourse moved to the separation discipline, not away from the rule.* Kent Beck's _Tidy First?_ (2023) made "structural and behavioral changes should be kept in separate PRs (or at least in separate commits)" the mainstream framing -- which is exactly the remedy the rule's critics ask for. Worth stating precisely: Beck does not name the Boy Scout Rule. He supplies the discipline; he is not on record as correcting it.

Keywords: boy scout rule, code cleanliness, refactoring, technical debt, code rot, opportunistic refactoring, Clean Code, Martin
