---
id: mj-6z1wz5b7
slug: player-layout
name:
  zh: 播放器布局（视频播放页）
  en: Media Player Layout
type: ui-pattern
domains:
- design/layout
definition:
  zh: 以大画面为主体，下方是进度条和播放控制，旁边或下面列出接下来要播的内容。
  en: A large picture area with a progress bar and playback buttons below, and a list of upcoming items beside it.
checklist:
- id: p1
  zh: 画面区域占比最大
  en: The picture area is the largest element
  src: ai-draft-claude-opus-5-6
- id: p2
  zh: 进度条区分已播部分，并有圆形滑块
  en: A scrubber shows the played part and a round handle
  src: ai-draft-claude-opus-5-6
- id: p3
  zh: 显示当前时间和总时长
  en: Elapsed and total time are shown
  src: ai-draft-claude-opus-5-6
- id: p4
  zh: 播放/暂停键最大或居中，两侧是快退、快进
  en: Play or pause is centred or largest, with skip buttons beside it
  src: ai-draft-claude-opus-5-6
- id: p5
  zh: 播放列表带缩略图和时长
  en: A queue lists next items with thumbnails and lengths
  src: ai-draft-claude-opus-5-6
- id: p6
  zh: 列表里正在播放的一条高亮
  en: The item now playing is highlighted in the queue
  src: ai-draft-claude-opus-5-6
aliases:
- text: Video player UI
  lang: en
  src: ai-draft-claude-opus-5-6
- text: Player interface
  lang: en
  src: ai-draft-claude-opus-5-6
- text: 播放器界面
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 播放页
  lang: zh
  src: ai-draft-claude-opus-5-6
snippets:
- text: 'Use Media Player Layout: the picture area is the largest element; a scrubber shows the played part and a round handle; elapsed and total time are shown; play or pause is centred or largest, with skip buttons beside it; a queue lists next items with thumbnails and lengths; the item now playing is highlighted in the queue.'
  lang: en
  model: '*'
  src: ai-draft-claude-opus-5-6
- text: 使用播放器布局（Media Player Layout）：画面区域占比最大；进度条区分已播部分，并有圆形滑块；显示当前时间和总时长；播放/暂停键最大或居中，两侧是快退、快进；播放列表带缩略图和时长；列表里正在播放的一条高亮。
  lang: zh
  model: '*'
  src: ai-draft-claude-opus-5-6
status: draft
provenance:
  '*': ai-draft-claude-opus-5-6
---

### Often confused with

Video gallery: a grid of equal thumbnails to choose from, while here one picture dominates and has a scrubber and controls.

视频列表页：一格格同样大小的封面供挑选；播放器布局以一个大画面为主，并带进度条和控制键。
