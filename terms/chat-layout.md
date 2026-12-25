---
id: mj-2pd7fyfy
slug: chat-layout
name:
  zh: 聊天界面布局（IM 布局）
  en: Chat Layout
type: ui-pattern
domains:
- design/layout
definition:
  zh: 一侧是会话列表，另一侧是左右分布的消息气泡，输入框固定在底部。
  en: A conversation list beside a thread of left and right message bubbles, with the input box pinned at the bottom.
checklist:
- id: p1
  zh: 会话列表含头像、最新消息和未读角标
  en: Conversation list with avatars, last message and unread badges
  src: ai-draft-claude-opus-5-6
- id: p2
  zh: 对方气泡靠左，自己的气泡靠右
  en: Received bubbles on the left, sent bubbles on the right
  src: ai-draft-claude-opus-5-6
- id: p3
  zh: 双方气泡颜色不同
  en: The two sides use different bubble colours
  src: ai-draft-claude-opus-5-6
- id: p4
  zh: 输入框固定在底部
  en: Input box fixed to the bottom edge
  src: ai-draft-claude-opus-5-6
- id: p5
  zh: 最新消息紧挨输入框上方
  en: Newest message sits nearest the input box
  src: ai-draft-claude-opus-5-6
- id: p6
  zh: 消息之间有时间或日期分隔
  en: Time stamps or date dividers between groups
  src: ai-draft-claude-opus-5-6
aliases:
- text: 对话界面
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 即时通讯界面
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: Messaging UI
  lang: en
  src: ai-draft-claude-opus-5-6
- text: Chat UI
  lang: en
  src: ai-draft-claude-opus-5-6
snippets:
- text: 'Use Chat Layout: conversation list with avatars, last message and unread badges; received bubbles on the left, sent bubbles on the right; the two sides use different bubble colours; input box fixed to the bottom edge; newest message sits nearest the input box; time stamps or date dividers between groups.'
  lang: en
  model: '*'
  src: ai-draft-claude-opus-5-6
- text: 使用聊天界面布局（Chat Layout）：会话列表含头像、最新消息和未读角标；对方气泡靠左，自己的气泡靠右；双方气泡颜色不同；输入框固定在底部；最新消息紧挨输入框上方；消息之间有时间或日期分隔。
  lang: zh
  model: '*'
  src: ai-draft-claude-opus-5-6
status: draft
provenance:
  '*': ai-draft-claude-opus-5-6
---

### Often confused with

Comment thread: replies are all left-aligned and indented under a post; here bubbles alternate sides by sender.

评论区：回复统一靠左，缩进在正文下方；聊天界面按发送方左右分布气泡。
