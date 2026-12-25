---
id: mj-g1ez925r
slug: ai-native-ui
name:
  zh: AI 原生界面
  en: AI-Native UI
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 围绕对话和流式回复设计的极简 AI 产品界面
  en: A minimal, conversational interface style for AI products, with chat bubbles, streaming text, typing indicators and context cards.
checklist:
  - id: p1
    zh: 主要交互是对话流，并带常驻输入框
    en: Primary interaction is a conversation thread with a persistent input
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: AI回复逐步流式出现，并有输入/思考指示
    en: AI replies stream in progressively, with a typing or thinking indicator
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: AI与用户消息在视觉上明显区分
    en: AI and user messages are visually distinct
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 上下文卡片或建议内嵌在对话中
    en: Context cards or suggestions appear inline with the dialogue
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 界面装饰极简:中性底色配单一强调色
    en: 'Chrome is minimal: neutral surfaces with one accent color'
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: zero-interface
    boundary:
      zh: 零界面尽量不要可见界面，靠语音或感知交互，而不是聊天界面
      en: Zero Interface minimizes visible UI in favor of voice or sensing, rather than a chat interface.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 聊天机器人界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: ChatGPT那种界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 对话式界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: AI助手界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: chatbot UI
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: conversational interface
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: copilot-style UI
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design an AI-native interface. Use: minimal chrome, conversational layout, streaming text area, typing indicators (3-dot pulse), context cards, subtle AI accent color (#6366F1), clean input field, response bubbles.'
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 使用AI原生界面（AI-Native UI）：聊天气泡布局，AI回复有区分，用户消息靠右，带三点输入指示器、流式文字、上下文卡片和固定在底部的输入框；中性色加单一强调色（#6366F1）。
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
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:styles/ai-native-ui
---

Keywords: Chatbot, conversational, voice, assistant, agentic, ambient, minimal chrome, streaming text, AI interactions

### Effects & animation

Typing indicators (3-dot pulse), streaming text animations, pulse animations, context cards, smooth reveals

### Colors

Neutral + single accent, #6366F1 (AI Purple), #10B981 (Success), #F5F5F5 (Background)
Status indicators, streaming highlights, context card colors, subtle accent variations

### Best for

AI products, chatbots, voice assistants, copilots, AI-powered tools, conversational interfaces

### Do not use for

Traditional forms, data-heavy dashboards, print-first content

### Era / origin

2020s AI-Era

### CSS

`chat bubble layout (flex-direction: column), typing animation (3 dots pulse), streaming text (overflow: hidden + animation), input: sticky bottom, context cards (border-left accent), minimal borders`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Chat layout responsive
- Typing indicator smooth
- Input always visible
- Context cards styled
- AI responses distinct
- User messages aligned right
