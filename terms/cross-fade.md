---
id: mj-m36vcvfh
slug: cross-fade
name:
  zh: 交叉淡化
  en: Cross-fade
type: motion
domains:
- design/motion
definition:
  zh: 前一画面淡出的同时，后一画面在同一位置淡入，两者会短暂重叠可见。
  en: One image fades out while the next fades in on the same spot, so both are briefly visible together.
checklist:
- id: p1
  zh: 两幅画面在同一画框内重叠
  en: Two images overlap in the same frame
  src: ai-draft-claude-opus-5-6
- id: p2
  zh: 过渡中点时两者均为半透明
  en: Both are semi-transparent at the midpoint
  src: ai-draft-claude-opus-5-6
- id: p3
  zh: 两幅画面都不发生位移
  en: Neither image shifts position
  src: ai-draft-claude-opus-5-6
- id: p4
  zh: 新旧画面之间没有硬边界
  en: No hard edge divides old from new
  src: ai-draft-claude-opus-5-6
confusables:
- term: wipe-transition
  boundary:
    zh: 擦除转场：移动的边界把画面分成新旧两区；交叉淡化则是整幅画面同时混合。
    en: 'Wipe transition: a moving edge splits the frame into old and new areas; here both images blend across the whole frame.'
  src: ai-draft-claude-opus-5-6
aliases:
- text: 叠化
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 溶解转场
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 两张图慢慢融过去
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 前一张淡出后一张淡入
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: dissolve transition
  lang: en
  src: ai-draft-claude-opus-5-6
- text: one image melts into another
  lang: en
  src: ai-draft-claude-opus-5-6
- text: xfade
  lang: en
  src: ai-draft-claude-opus-5-6
snippets:
- text: 'Use Cross-fade: two images overlap in the same frame; both are semi-transparent at the midpoint; neither image shifts position; no hard edge divides old from new.'
  lang: en
  model: '*'
  src: ai-draft-claude-opus-5-6
- text: 使用交叉淡化（Cross-fade）：两幅画面在同一画框内重叠；过渡中点时两者均为半透明；两幅画面都不发生位移；新旧画面之间没有硬边界。
  lang: zh
  model: '*'
  src: ai-draft-claude-opus-5-6
status: draft
provenance:
  '*': ai-draft-claude-opus-5-6
---

