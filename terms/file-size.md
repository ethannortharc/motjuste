---
id: mj-wf1x9bjz
slug: file-size
name:
  zh: 文件大小
  en: Font file size
type: visual-style
domains:
  - design/typography
definition:
  zh: 字体文件需下载的数据量，影响网页加载速度
  en: 'A key consideration for web typography: Font files, like all website assets, are resources that need downloading—this affects overall loading times.'
checklist:
  - id: p1
    zh: 使用的字体家族数量很少
    en: Number of typefaces used is kept small
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 字重和样式的数量受到限制
    en: Number of weights and styles is limited
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 字体文件被视为影响加载时间的下载资源
    en: Font files are treated as downloadable assets that affect load time
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 多个字重和样式可合并进一个可变字体文件
    en: Multiple weights and styles can be packed into one variable font file
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: variable-fonts
    boundary:
      zh: 可变字体是一种字体格式，用单个文件容纳多种变体，可用来减小文件大小
      en: Variable fonts are a format holding many variations in one file, a way to reduce file size rather than the size itself
    src: ai-draft-claude-sonnet-5-5
  - term: web-font
    boundary:
      zh: 网络字体指需要下载的网页字体本身，文件大小是它的体积指标
      en: Web fonts are the downloaded fonts themselves; file size is just one measure of their cost
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 字体文件体积
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体太大加载慢
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体包大小
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字体加载体积
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: font download weight
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: how big font files are
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: font loading size
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: File size
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: 'Keep font file size low: use few typefaces, limit weights and styles, and prefer one variable font file over many separate static files to cut loading time.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 控制字体文件大小（File size）：只用少量字体家族，限制字重和样式数量，优先用一个可变字体文件代替多个静态文件，以缩短加载时间。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - web-font
    - font
    - typeface
    - weight
    - style
    - variable-fonts
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:file_size
---

At the simplest level, this is a valid argument for using only a small number of typefaces in our designs, but also it means limiting the number of weights and styles used on the site to save on file size.

This is a core advantage of variable fonts: If we’re using multiple weights and styles (i.e., more than the “usual” Regular, Italic, Bold, and Bold Italic), all of them are contained in one file—and that file is almost always considerably smaller than downloading individual font files. Plus, there's virtually no limit to the number of discreet styles we can use with variable fonts. This allows for a much richer typographic experience.
