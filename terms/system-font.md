---
id: mj-nj7fwkb1
slug: system-font
name:
  zh: 系统字体
  en: System font
type: visual-style
domains:
  - design/typography
definition:
  zh: 用户设备上默认已安装、无需下载的字体
  en: A font already assumed to be on the vast majority of users’ devices, with no need for a web font to be downloaded.
checklist:
  - id: p1
    zh: 已默认安装在用户设备上
    en: Already installed on the user's device by default
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 无需下载网页字体
    en: No web font download needed
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 在主流操作系统上可用，或按系统自动对应
    en: Available across major operating systems, or resolved per OS
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: '可在 CSS 中调用，如 font-family: system-ui'
    en: 'Can be invoked in CSS, for example font-family: system-ui'
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: web-font
    boundary:
      zh: 网络字体不是默认安装，需要从网站下载后才能使用
      en: A web font is not installed by default and must be downloaded from the site to be used.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: web-safe font
    lang: en
    src: google-fonts-knowledge
  - text: 网页安全字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 默认字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 设备自带字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不用下载的字体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: default device font
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: no-download font
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a system font stack (e.g. font-family: system-ui) so text renders in the device''s default installed font with no web font download.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: '使用系统字体（system font）栈，例如 font-family: system-ui，让文字以设备默认安装的字体渲染，无需下载网页字体。'
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - font
    - web-font
    - typeface
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:system_font_web_safe_font
---

A system font or web-safe font is one that’s already assumed to be on the vast majority of users’ devices, with no need for a web font to be downloaded.

Prior to the arrival and widespread adoption of web fonts, web designers were limited to using typefaces in their designs that would render as intended on all users’ computers—and the only way this could be assured would be to use fonts that were installed across the major operating systems of the world. In practice, this meant a small overlap between the fonts installed by default on Apple Macs, Windows-powered PCs, and Linux systems.

In certain settings, system fonts are still employed as the sensible default, such as in word processing apps that generate documents that will need to be edited on other users’ computers. It’s possible in CSS to invoke system UI fonts in web pages: font-family: system-ui results in Segoe on Windows, San Francisco on macOS, and Roboto on Android.
