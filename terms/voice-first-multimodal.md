---
id: mj-6vtgchp3
slug: voice-first-multimodal
name:
  zh: 语音优先的多模态界面
  en: Voice-first multimodal interface
type: visual-style
domains:
  - design/visual-style
definition:
  zh: 以语音为主、配合视觉反馈的免手操作界面风格
  en: A voice-led interface style that pairs speech input and output with clear visual feedback, such as waveforms and status indicators.
checklist:
  - id: p1
    zh: 语音是主要输入方式，并以语音回应
    en: Speech is the primary input, with spoken replies as output
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 聆听、处理、说话三种状态在视觉上各不相同
    en: Distinct visible states for listening, processing and speaking
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 有与实时音频关联的波形或脉动视觉
    en: Waveform or pulse visual tied to live audio
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 屏幕为语音提供视觉确认，而非取代语音
    en: Screen supports voice with visual confirmation, not replaces it
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 同样任务仍可用触控或文字完成
    en: Touch or text alternative remains available for the same tasks
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 语音助手界面风格
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 说话控制的界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 免手操作界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 带声波动画的界面
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: voice assistant UI style
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: hands-free interface with waveform
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Voice-First Multimodal
    lang: en
    src: ui-ux-pro-max
  - text: 语音优先多模态
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design a voice-first multimodal interface. Use: voice waveform visualization, listening state indicator, speaking animation, minimal visible UI, audio feedback cues, hands-free optimized, conversational flow, ambient design.'
    lang: en
    model: '*'
    src: ui-ux-pro-max
  - text: 采用语音优先多模态（Voice-First Multimodal）风格：以语音为主要输入，配有声波动画、清晰的聆听/处理/说话状态、柔和中性配色、大触控区域，并提供备用视觉界面。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: visual-style/cooking
    prompt: 'Build the main screen of a cooking assistant app that guides the user through a recipe as one self-contained HTML file with inline CSS and JavaScript. No external assets or libraries. Interface style: {{term}}. Reply with the HTML only.'
    output: html
    zh: 用一个自包含的 HTML 文件（可用 JavaScript）做一步步带用户做菜的烹饪助手应用主界面，界面风格：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': ui-ux-pro-max
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: motjuste-editorial
upstream_key: ui-ux-pro-max:styles/voice-first-multimodal
---

Keywords: Voice UI, multimodal, audio feedback, conversational, hands-free, ambient, contextual, speech recognition

### Effects & animation

Voice waveform visualization, listening pulse, processing spinner, speak animation, smooth transitions

### Colors

Calm neutrals: Soft White #FAFAFA, Muted Blue #6B8FAF, Gentle Purple #9B8FBB
Audio waveform colors, status indicators (listening/processing/speaking), success/error tones

### Best for

Voice assistants, accessibility apps, hands-free tools, smart home, automotive UI, cooking apps

### Do not use for

Visual-heavy content, data entry, complex forms, noisy environments

### Era / origin

2025+ Voice Era

### CSS

`Web Speech API integration, canvas for waveform, animation: pulse for listening, status indicators (color change), audio visualization (Web Audio API), minimal chrome, large touch targets`

*From [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)*

- Voice recognition works
- Visual feedback clear
- Listening state obvious
- Speaking animation smooth
- Fallback UI provided
- Accessibility excellent
