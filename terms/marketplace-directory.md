---
id: mj-0nzfqpbw
slug: marketplace-directory
name:
  zh: 市集列表页
  en: Marketplace listing page
type: ui-pattern
domains:
  - design/landing
definition:
  zh: 以搜索为核心、展示大量商品或服务列表的页面
  en: A search-first listing page where users browse categories and featured listings from many hosts or sellers.
checklist:
  - id: p1
    zh: 搜索栏是首屏的视觉焦点
    en: Search bar is the focal point of the hero
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 提供可浏览的分类及来自多个卖家/房东的精选列表
    en: Browsable categories and featured listings from many sellers/hosts
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 设有面向买家的信任与安全板块
    en: Has a trust/safety section for buyers
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 有邀请用户成为房东/卖家的供给方CTA
    en: Supply-side CTA invites users to become a host/seller
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 轮播可用键盘操作、可暂停，并有静态备选
    en: Carousel is operable by keyboard and pausable, with a static fallback
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 搜索为主的列表页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 二手交易平台首页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 民宿租房网站首页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 分类信息网站布局
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: search-focused listing site homepage
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Airbnb-style landing page
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: classifieds site layout
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Marketplace / Directory
    lang: en
    src: ui-ux-pro-max
  - text: 市集/目录页
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design a Marketplace / Directory landing page: a search-focused hero, then categories with icons, featured listings in an accessible carousel, a trust/safety section, and a final ''become a host/seller'' CTA. The carousel needs prev/next and play/pause buttons, keyboard access, and must stop on focus, hover, or reduced motion.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 设计一个市集/目录页（Marketplace / Directory）：以搜索为核心的首屏，随后依次是图标分类、可访问的精选列表轮播、信任安全区块和“成为房东/卖家”行动号召。轮播需有上一个/下一个和播放/暂停按钮、支持键盘操作，并在聚焦、悬停或减少动效时停止。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: ui-pattern/landing-gear
    prompt: 'Build the landing page for a marketplace for renting camping gear from local owners as one self-contained HTML file with inline CSS and JavaScript. No external assets: draw images and video placeholders with CSS or inline SVG. Page structure and design: {{term}}. Reply with the HTML only.'
    output: html
    zh: 用一个自包含的 HTML 文件（可用 CSS 和 JavaScript）做向本地个人租借露营装备的平台的落地页，页面结构和设计：{{term}}。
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
  text.checklist: ai-draft-claude-sonnet-5-5
upstream_key: ui-ux-pro-max:landing/marketplace-directory
---

Keywords: marketplace, directory, search, listing, carousel accessibility, keyboard accessible carousel, pause auto rotation, reduced motion final state, marketplace carousel, keyboard carousel controls

### Section order

Hero (Search focused) > Categories > Featured Listings > Trust/Safety > CTA (Become a host/seller)

### Primary CTA placement

Hero Search Bar + Navbar 'List your item'

### Color strategy

Search: High contrast. Categories: Visual icons. Trust: Blue/Green.

### Recommended effects

Search autocomplete animation, map hover pins, card carousel

### Conversion

Search is the primary CTA. Reduce friction with useful suggestions. For featured-listing carousels, provide previous/next and play/pause buttons, full keyboard access, and a single-pointer alternative to swiping; stop rotation on focus, hover, offscreen/hidden, or reduced motion and render the selected listing as the static final state.

### Implementation checklist

- Hero section is centered on a prominent search bar
- Section order: Hero search, Categories, Featured Listings, Trust/Safety, CTA to become a host/seller
- Navbar has a 'List your item' style CTA
- Categories use visual icons; trust section uses blue/green
- Featured carousel has previous/next and play/pause buttons, keyboard access, and a non-swipe alternative
- Carousel stops rotating on focus, hover, hidden, or reduced motion, showing a static selected listing
