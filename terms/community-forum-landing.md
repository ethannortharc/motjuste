---
id: mj-4ffymy8k
slug: community-forum-landing
name:
  zh: 社区落地页
  en: Community landing page
type: ui-pattern
domains:
  - design/landing
definition:
  zh: 展示社区价值、热门话题和成员活跃度并引导加入的落地页
  en: A landing page for a community or forum that shows its value, popular topics and active members, and drives visitors to join.
checklist:
  - id: p1
    zh: 首屏说明社区是给谁的、加入后能得到什么，并有加入按钮
    en: The hero says who the community is for and what members get, with a join button
    src: ai-draft-claude-opus-5-5
  - id: p2
    zh: 展示热门话题或讨论分类，让访客看到这里在聊什么
    en: Popular topics or discussion categories show what people talk about there
    src: ai-draft-claude-opus-5-5
  - id: p3
    zh: 展示成员和近期活动，如成员介绍、最新帖子
    en: Members and recent activity are shown, such as member profiles or the latest posts
    src: ai-draft-claude-opus-5-5
  - id: p4
    zh: 加入按钮在页面后部再次出现
    en: The join call to action appears again further down the page
    src: ai-draft-claude-opus-5-5
aliases:
  - text: 社区首页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 论坛介绍页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 邀请加入社区的页面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 社群落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: forum signup landing page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Community/Forum Landing
    lang: en
    src: ui-ux-pro-max
  - text: 社区/论坛落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Build a Community/Forum Landing page: hero with community value, popular topics, active members showcase, then a prominent join CTA. Show member counts only if verified and dated, and let users pause live feeds.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 构建社区/论坛落地页（Community/Forum Landing）：首屏为社区价值主张，随后是热门话题、活跃成员展示和醒目的加入 CTA。成员数仅在已验证且标注日期时显示，实时动态需可暂停。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: ui-pattern/landing-astronomy
    prompt: 'Build the landing page for an online community for amateur astronomers as one self-contained HTML file with inline CSS and JavaScript. No external assets: draw images and video placeholders with CSS or inline SVG. Page structure and design: {{term}}. Reply with the HTML only.'
    output: html
    zh: 用一个自包含的 HTML 文件（可用 CSS 和 JavaScript）做一个业余天文爱好者社区的落地页，页面结构和设计：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
coined: true
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
upstream_key: ui-ux-pro-max:landing/community-forum-landing
---

Keywords: community, forum, social, members, discussion, verified member count, live update accessibility, pause updates, reduced motion final state

### Section order

Hero (community value prop) > Popular topics/categories > Active members showcase > Join CTA

### Primary CTA placement

Join button prominent + After member showcase

### Color strategy

Warm, welcoming. Member photos add humanity. Topic badges in brand colors. Activity indicators green.

### Recommended effects

Member avatars animation, activity feed live updates, topic hover previews, join success celebration

### Conversion

Preview real community value and simplify onboarding. Show member and activity counts only when current, verified, and dated; label activity as live only when backed by an active real-time source. Provide pause/update-frequency controls for moving feeds, stop work offscreen/hidden, and keep a static final state under reduced motion.
