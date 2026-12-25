---
id: mj-ns4eghqk
slug: single-page-checkout
name:
  zh: 单页结账（一页式结账）
  en: Single-page Checkout
type: ui-pattern
domains:
- design/layout
definition:
  zh: 联系方式、配送和支付都在同一页填完，左边是表单，右边的订单摘要始终可见。
  en: Contact, delivery and payment fields all on one screen, beside an order summary that stays in view.
checklist:
- id: p1
  zh: 联系人、配送、支付几组表单在左栏依次排下
  en: Contact, delivery and payment sections stack in one left column
  src: ai-draft-claude-opus-5-6
- id: p2
  zh: 右侧订单摘要固定，滚动时不动
  en: The order summary sits on the right and stays put on scroll
  src: ai-draft-claude-opus-5-6
- id: p3
  zh: 摘要里有商品、运费和加粗的合计
  en: The summary lists items, shipping and a bold total
  src: ai-draft-claude-opus-5-6
- id: p4
  zh: 只有一个支付按钮，常直接写出金额
  en: There is a single pay button, often showing the amount
  src: ai-draft-claude-opus-5-6
- id: p5
  zh: 各组之间没有“下一步”按钮
  en: There is no next-step button between sections
  src: ai-draft-claude-opus-5-6
aliases:
- text: One-page checkout
  lang: en
  src: ai-draft-claude-opus-5-6
- text: 一页式结账
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 单页下单
  lang: zh
  src: ai-draft-claude-opus-5-6
snippets:
- text: 'Use Single-page Checkout: contact, delivery and payment sections stack in one left column; the order summary sits on the right and stays put on scroll; the summary lists items, shipping and a bold total; there is a single pay button, often showing the amount; there is no next-step button between sections.'
  lang: en
  model: '*'
  src: ai-draft-claude-opus-5-6
- text: 使用单页结账（Single-page Checkout）：联系人、配送、支付几组表单在左栏依次排下；右侧订单摘要固定，滚动时不动；摘要里有商品、运费和加粗的合计；只有一个支付按钮，常直接写出金额；各组之间没有“下一步”按钮。
  lang: zh
  model: '*'
  src: ai-draft-claude-opus-5-6
status: draft
provenance:
  '*': ai-draft-claude-opus-5-6
---

### Often confused with

Multi-step checkout: a progress bar and next buttons spread the fields over several screens, while here every section is visible on one page.

分步结账：有步骤条和“下一步”，字段拆到几个页面；单页结账所有内容都在一页里。
