---
id: mj-g0g4ry3n
slug: lead-magnet-form
name:
  zh: 引流资料落地页
  en: Lead magnet landing page
type: ui-pattern
domains:
  - design/landing
definition:
  zh: 用免费资料预览换取访客填写邮箱的落地页
  en: A landing page that previews a free resource, such as an ebook, and trades it for a visitor's details through a minimal form.
checklist:
  - id: p1
    zh: 以免费资源(电子书、清单)换取联系信息
    en: Offers a free resource (ebook, checklist) in exchange for contact details
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 表单前以视觉形式预览该资源
    en: Previews the resource visually before the form
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 表单只收集交付资源所需的信息
    en: Form asks only for what is needed to deliver it
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 表单提交按钮是唯一主要CTA
    en: Form submit is the single primary CTA
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 成功状态确认资源将送达
    en: Success state confirms the resource will be delivered
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: webinar-registration
    boundary:
      zh: 网络研讨会报名页是为报名线上研讨会，而不是领取资料
      en: Webinar registration page signs people up for a live event rather than delivering a downloadable resource.
    src: ai-draft-claude-sonnet-5-5
  - term: newsletter-content-first
    boundary:
      zh: 邮件订阅页以内容为先再引导订阅，而非以资料预览加表单为核心
      en: Newsletter signup page leads with content and then invites subscription, rather than centering on a magnet preview and form.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 免费资料换邮箱页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 电子书下载表单页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 订阅领资料落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 留资落地页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: ebook download signup page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: email capture landing page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: free resource opt-in form
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Lead Magnet + Form
    lang: en
    src: ui-ux-pro-max
  - text: 引流素材＋表单
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Build a Lead Magnet + Form landing page in this order: hero with a benefit headline, lead magnet preview (ebook cover or checklist), minimal-field form, then a brand-color submit CTA. Use a clean white form with #CCCCCC input borders, and add focus, validation and success animations.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: '按此顺序做引流素材＋表单（Lead Magnet + Form）落地页：突出收益的首屏标题、素材预览（电子书封面或清单）、字段极少的表单、品牌色提交按钮。表单白底、输入框边框 #CCCCCC，并加入聚焦、校验和成功动画。'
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
upstream_key: ui-ux-pro-max:landing/lead-magnet-form
---

Keywords: lead, form, signup, capture, email, magnet

### Section order

Hero (benefit headline) > Lead magnet preview (ebook cover, checklist, etc) > Form (minimal fields) > CTA submit

### Primary CTA placement

Form CTA: Submit button

### Color strategy

Lead magnet: Professional design. Form: Clean white bg. Inputs: Light border #CCCCCC. CTA: Brand color

### Recommended effects

Form focus state animations, input validation animations, success confirmation animation

### Conversion

Ask only for information necessary to deliver the lead magnet. Preview its value and show submission progress.

### Implementation checklist

- Hero section with a benefit-focused headline
- Lead magnet preview (ebook cover, checklist, etc.) follows the hero
- Form with minimal fields, only what is needed to deliver the magnet
- Submit button is the primary CTA, in brand color
- Clean white form background with light #CCCCCC input borders
- Focus, validation and success confirmation animations show progress
