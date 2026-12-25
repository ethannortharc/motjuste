---
id: mj-pnrhy1g9
slug: horizontal-scroll-journey
name:
  zh: 横向滚动叙事
  en: Horizontal scroll storytelling
type: ui-pattern
domains:
  - design/landing
definition:
  zh: 竖向开头后进入横向滚动轨道的叙事型落地页
  en: A landing page pattern where vertical scrolling leads into a horizontal track of chapters that tells a story.
checklist:
  - id: p1
    zh: 纵向滚动后进入横向的章节轨道
    en: Vertical scroll leads into a horizontal track of chapters
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 各章节沿轨道按顺序讲述故事
    en: Chapters tell a sequential story along the track
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 轨道结束后回到纵向滚动(详情、页脚)
    en: Page returns to vertical scroll after the track (detail, footer)
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 有进度指示显示旅程位置
    en: A progress indicator shows position in the journey
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 减少动效时退回纵向阅读布局
    en: Reduced motion falls back to a vertical reading layout
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: scroll-reveal
    boundary:
      zh: 滚动显现只是元素滚入视野时出现，不会把页面变成横向轨道
      en: Scroll Reveal only makes elements appear as they enter the viewport and does not turn the page into a horizontal track.
    src: ai-draft-claude-sonnet-5-5
  - term: parallax-scroll
    boundary:
      zh: 视差滚动是不同图层以不同速度移动，不一定横向滚动
      en: Parallax Scroll moves layers at different speeds and is not necessarily horizontal.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 横着滑动的长页面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 左右滚动讲故事
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 横向滚动画廊页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 往右滑的叙事网页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: horizontal scrolling storytelling page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: side-scrolling gallery section
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Horizontal Scroll Journey
    lang: en
    src: ui-ux-pro-max
  - text: 横向滚动叙事页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Build a Horizontal Scroll Journey: a vertical intro leads into a horizontal track of chapters with a progress indicator, then a detail reveal and vertical footer. Keep navigation visible and, under reduced motion, render chapters vertically without scroll-jacking.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 构建横向滚动叙事页（Horizontal Scroll Journey）：竖向开头后进入带进度指示器的横向章节轨道，随后是细节展示和竖向页脚。保持导航可见，减少动效模式下改为竖向排列并关闭滚动劫持。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
  text.checklist: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:landing/horizontal-scroll-journey
---

Keywords: horizontal, scroll, journey, gallery, storytelling, panoramic, storytelling-driven

### Section order

Intro (Vertical) > The Journey (Horizontal Track) > Detail Reveal > Vertical Footer

### Primary CTA placement

Floating Sticky CTA or End of Horizontal Track

### Color strategy

Continuous palette transition. Chapter colors. Progress bar #000000.

### Recommended effects

Scroll-jacking (careful), parallax layers, horizontal slide, progress indicator

### Conversion

Immersive product discovery. High engagement. Keep navigation visible. Preserve a normal vertical navigation path and disable scroll-jacking under reduced motion. Pause effects when offscreen/hidden and render every chapter in its final vertical reading state under reduced motion.

### Implementation checklist

- Section order: vertical intro, horizontal journey track, detail reveal, vertical footer
- Chapters are laid out along a horizontal track
- Progress indicator is shown
- Primary CTA is floating sticky or at the end of the track
- Under reduced motion, chapters render in a vertical reading state with normal navigation
