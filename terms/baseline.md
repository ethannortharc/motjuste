---
id: mj-z1wdpkf5
slug: baseline
name:
  zh: 基线
  en: Typographic baseline
type: visual-style
domains:
  - design/typography
definition:
  zh: 文字字母底部所依托的那条看不见的水平线
  en: The invisible line upon which a line of type rests.
checklist:
  - id: p1
    zh: 字母所坐落的不可见水平线
    en: An invisible horizontal line the letters sit on
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 作为度量行高和 x 高度的参照点
    en: Serves as the reference for measuring line-height and x-height
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 同一文本块的各行对齐到一致的基线
    en: Lines of text in a block align to consistent baselines
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 基线网格按固定垂直间距排布，例如每 16px 一条
    en: A baseline grid sets fixed vertical spacing, e.g. every 16px
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: line-height-leading
    boundary:
      zh: 行高是相邻两行基线之间的垂直距离，而基线是那条线本身
      en: Line height is the vertical distance between lines' baselines, not the baseline itself.
    src: ai-draft-claude-sonnet-5-5
  - term: x-height
    boundary:
      zh: x 高度是小写字母从基线向上的高度，而基线是起点
      en: X-height is the height of lowercase letters measured up from the baseline, not the baseline itself.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 文字底线
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 字母站立的那条线
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 基准线
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 文字对齐线
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: line text sits on
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: text bottom line
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: baseline grid
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Baseline
    lang: en
    src: google-fonts-knowledge
snippets:
  - text: Align text to a consistent baseline, the invisible line letters rest on, and use a baseline grid (e.g. 16px) so lines of text fall on regular vertical intervals.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 让文字对齐一致的基线（Baseline，即字母所依托的隐形线），并使用基线网格（如 16px），使各行文字落在规则的垂直间隔上。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - line-height-leading
    - x-height
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': google-fonts-knowledge
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: google-fonts-knowledge:baseline
---

The baseline is the invisible line upon which letters rest. It’s used as a point from which other elements are measured, such as line-height and x-height.

A baseline grid refers to the vertical space between the baselines in a block of text; e.g. a 16 pixel baseline grid means there’s a baseline every 16 vertical pixels.
