---
id: mj-wdcywjsf
slug: infinite-scroll-feed
name:
  zh: 信息流布局（无限滚动）
  en: Feed Layout (infinite scroll)
type: ui-pattern
domains:
- design/layout
definition:
  zh: 内容以单列形式一条接一条往下排，滑到底部自动加载更多，顶部通常是发布框。
  en: One endless column of posts that keeps loading as you move down, with a box for writing at the top.
checklist:
- id: p1
  zh: 居中的单列内容
  en: Single centred column of posts
  src: ai-draft-claude-opus-5-6
- id: p2
  zh: 列顶部有发布框
  en: Composer box at the top of the column
  src: ai-draft-claude-opus-5-6
- id: p3
  zh: 每条结构相同：头像、昵称、时间、内容
  en: 'Each post repeats the same structure: avatar, name, time, content'
  src: ai-draft-claude-opus-5-6
- id: p4
  zh: 每条下方有点赞、评论等操作
  en: Row of actions such as like and reply under each post
  src: ai-draft-claude-opus-5-6
- id: p5
  zh: 底部是加载动画或骨架屏，没有页码
  en: Loading spinner or skeleton at the bottom, no page numbers
  src: ai-draft-claude-opus-5-6
confusables:
- term: masonry-layout
  boundary:
    zh: 瀑布流：多列卡片高低错落；信息流是单列，从上往下逐条阅读。
    en: 'Masonry layout: cards of uneven height packed in several columns; this is one column read strictly from top to bottom.'
  src: ai-draft-claude-opus-5-6
aliases:
- text: Feed 流
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 动态流
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: News Feed
  lang: en
  src: ai-draft-claude-opus-5-6
- text: Timeline
  lang: en
  src: ai-draft-claude-opus-5-6
snippets:
- text: 'Use Feed Layout (infinite scroll): single centred column of posts; composer box at the top of the column; each post repeats the same structure: avatar, name, time, content; row of actions such as like and reply under each post; loading spinner or skeleton at the bottom, no page numbers.'
  lang: en
  model: '*'
  src: ai-draft-claude-opus-5-6
- text: 使用信息流布局（Feed Layout）：居中的单列内容；列顶部有发布框；每条结构相同：头像、昵称、时间、内容；每条下方有点赞、评论等操作；底部是加载动画或骨架屏，没有页码。
  lang: zh
  model: '*'
  src: ai-draft-claude-opus-5-6
status: draft
provenance:
  '*': ai-draft-claude-opus-5-6
---

