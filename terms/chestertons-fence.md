---
id: mj-cweygf87
slug: chestertons-fence
name:
  zh: 切斯特顿栅栏
  en: Chesterton's Fence
type: methodology
domains:
  - thinking/problem-solving
  - engineering/workflow
definition:
  zh: 没弄清某物为何存在，就不要拆掉它
  en: The advice not to remove an existing barrier or rule until you understand why somebody put it there.
checklist:
  - id: p1
    zh: 存在看似无用的东西，如代码、开关、定时任务或流程
    en: Something that seems pointless exists, such as code, a flag, a job or a process
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 移除前先调查其最初目的
    en: Its original purpose is investigated before any removal
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 弄清目的且不再成立后才可移除
    en: Removal is allowed once the purpose is known and found wanting
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 并不意味着永远保留不理解的东西
    en: It does not mean permanent preservation of what is not understood
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: five-whys
    boundary:
      zh: 五问法是追问问题根因的分析手法，而不是删除前先了解其用途的原则
      en: Five Whys is a root-cause technique for problems, not a rule about understanding something before removing it.
    src: ai-draft-claude-sonnet-5-5
  - term: boy-scout-rule
    boundary:
      zh: 童子军规则鼓励顺手清理代码，而切斯特顿栅栏要求清理删除前先查明用途
      en: The Boy Scout Rule encourages leaving code cleaner, while Chesterton's Fence says to learn why something exists before removing it.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: don't remove a fence until you know why it was put up
    lang: en
    src: semantic-anchors
  - text: 不懂就别删
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 先搞清楚为什么再拆
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 栅栏原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 删代码前先问为什么
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: don't remove it until you know why
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: fence and gate parable
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: investigate before deleting
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Chesterton''s Fence: before deleting or changing code, a flag, a job or a process that looks unused, investigate why it exists. Remove it only once its purpose is known and no longer valid.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用切斯特顿栅栏（Chesterton's Fence）：删除或修改看似无用的代码、开关、任务或流程之前，先查明它为何存在；只有确认其目的已不成立才移除。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - second-order-thinking
    - five-whys
    - lehmans-classification
    - boy-scout-rule
    - residuality-theory
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:chestertons-fence
---

### When to use

- Inheriting or modernising a system whose oddities nobody on the current team can explain -- the case the principle was made for
- Any cleanup list that already contains the words "safe", "obviously unused" or "quick win"
- Reviewing a pull request whose diff is mostly deletions
- Deprecating an API, a config flag, a cron job or a database column that appears to have no callers
- Joining a team and meeting a process that looks pointless from the outside
- As a brake on a static analyser -- or an LLM -- that confidently reports dead code

### Common misreadings

- ✗ "Never change anything you don't understand" -- the principle demands an investigation, not permanent preservation. Chesterton explicitly allows destruction once the purpose is known and found wanting.
- ✗ "The fence stays until someone proves it useless" -- that turns the burden into an unfalsifiable one, because nobody can prove the absence of a reason. The test is a serious attempt to find the reason, bounded in time.
- ✗ "It is an argument for tradition" -- in Chesterton's essay it was one. Applied to a codebase it is an argument about evidence: the artifact is the only surviving witness to a failure whose ticket is long closed.
- ✗ "Understanding it means reading the code" -- the reason is rarely in the code. It is in the incident, the contract, the regulator's letter, the vendor who used to time out.
- ✓ "It is a stopping rule for confident deletion" -- fair, and that is what makes it usable rather than merely wise.

### Criticism and later changes

- *The reformers did see the use of the fence.* Paul Currion reads the essay against itself: the reformers Chesterton had in mind knew well enough what the fence was for; what they disputed was that this was a reason to keep it. Currion also calls the framing gatekeeping, because it lets one side decide who may take part in the debate. Currion, "Tearing down Chesterton's fence" (20 September 2020).
- *Invoked as a conversation-stopper, it is toothless.* Kevin Corcoran's objection is that the people arguing for removal have typically done the archaeology already; public choice theory, for one, explains how regulatory fences came to be built. Where that is so, invoking the fence is toothless and only shows that the speaker is a step behind. Corcoran, "Misusing Chesterton's Fence", Econlib (15 December 2022).
- *The removal process is itself a fence.* Stuart Armstrong turns the principle on itself: taking down old fences is a well-established practice with a decent record, so it too should be left alone by anybody who does not fully understand it. Caution about removal is a policy like any other, and it has costs that nobody counts. Armstrong, LessWrong (5 January 2016).
- *The principle cannot tell a wise fence from an unjust one.* Arnold Kling's counter-example is racial segregation, a fence that had stood for a long time and was wrong. Kling does not reject the principle, but asks for more than a ban on tearing down fences. Kling, "The Trouble with Chesterton's Fence" (25 August 2023).
- *The name is not Chesterton's.* _The Thing_ tells the parable, in "The Drift from Domesticity", but the words "Chesterton's fence" appear nowhere in the book. Who coined them, and when, we could not find out from a source that can be cited.
- *The compressed version that circulates is also not his.* Farnam Street states it as "Do not remove a fence until you know why it was put up in the first place" -- shorter, sharper and not a sentence in the essay. The same page carries the caveat the short form loses: "The point is not that the status quo is always right, that every fence should remain standing." The LessWrong wiki entry is the other main route by which the label spread, and it collects the counter-arguments alongside it.
- *Software adopted it as a rule about legacy code, not about institutions.* In essays such as Oskar Dudycz's on the fence and software architecture (17 August 2022), the fence is a line of code whose purpose is lost and the reform is a refactoring. Chesterton's own essay is about the home and the family.
- *The drift is worth naming in one direction only.* Nothing in the software reading contradicts the original argument; it narrows it. Where Chesterton's critics attack the essay's politics, the engineering use inherits none of it, because a payment service has no opponents to exclude.

Keywords: Chesterton's Fence, legacy code, code archaeology, safe deletion, institutional memory, why does this exist, status quo, epistemic humility, The Drift from Domesticity, modernisation
