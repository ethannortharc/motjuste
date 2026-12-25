---
id: mj-ab59tf3z
slug: bluf
name:
  zh: BLUF（结论先行）
  en: BLUF (Bottom Line Up Front)
type: writing
domains:
  - communication/presentation
definition:
  zh: 第一句先说结论或请求，再补充细节的写法
  en: A writing style that puts the conclusion or request in the opening sentence and gives supporting detail afterwards.
checklist:
  - id: p1
    zh: 结论优先：立即说明要点、决定或建议
    en: 'Conclusion First: State the main point, decision, or recommendation immediately'
  - id: p2
    zh: 倒金字塔：最重要的信息在前，支撑细节在后
    en: 'Inverted Pyramid: Most important information first, supporting details follow'
  - id: p3
    zh: 面向行动：开头就说需要做什么或已决定什么
    en: 'Action Orientation: Lead with what needs to happen or what was decided'
  - id: p4
    zh: 为忙碌读者优化：让时间紧的读者立刻拿到关键信息
    en: 'Busy Reader Optimization: Enable time-pressed readers to get key information instantly'
  - id: p5
    zh: 依据随后：详细理由、数据和背景放在结论之后
    en: 'Supporting Evidence Follows: Detailed rationale, data, and background come after the conclusion'
  - id: p6
    zh: 便于扫读：层次清晰，读者可在所需深度停下
    en: 'Scannable Structure: Clear hierarchy enables readers to stop at their needed depth'
  - id: p7
    zh: 清晰胜过悬念：不铺垫、不拖延结论
    en: 'Clarity Over Suspense: No narrative buildup or delayed conclusions'
  - id: p8
    zh: 首句一句话：理想情况下BLUF本身就是一句清楚的话
    en: 'One Sentence First: Ideally, the BLUF itself is a single, clear sentence'
confusables:
  - term: pyramid-principle
    boundary:
      zh: 金字塔原理是把结论与分组论据组织成多层结构，不只是首句给结论
      en: The Pyramid Principle organizes a conclusion and grouped supporting arguments into layers, beyond just a first-sentence conclusion.
    src: ai-draft-claude-sonnet-5-5
  - term: inverted-pyramid-style
    boundary:
      zh: 倒金字塔是新闻写作中按重要性递减排列全文，BLUF 强调开头一句给出结论或请求
      en: Inverted pyramid orders a whole news piece by decreasing importance; BLUF stresses a first-sentence conclusion or request.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Direct Answer Format
    lang: en
    src: semantic-anchors
  - text: Conclusion-First Communication
    lang: en
    src: semantic-anchors
  - text: 结论先行
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 开头先说结论
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 先说重点再解释
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 直接给答案的写法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: conclusion first writing
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: lead with the answer
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Write this using BLUF (Bottom Line Up Front): state the conclusion, decision, or request in the first sentence, then follow with supporting rationale and background. No narrative buildup.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用 BLUF（结论先行，Bottom Line Up Front）来写：第一句就说出结论、决定或请求，之后再给支撑理由和背景，不要铺垫。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - pyramid-principle
    - mece
    - inverted-pyramid-style
    - plain-english-strunk-white
tasks:
  - id: writing/release-delay-email
    prompt: 'Write an email (about 200 words) to the company''s leadership: the mobile app release planned for next week will slip by two weeks because it failed a security review, and the team needs approval to bring in an outside security firm. Structure: {{term}}. Reply with the email only.'
    output: text
    zh: 给公司管理层写一封邮件（约 200 词）：下周的手机 App 发布因安全审查未通过要推迟两周，团队需要批准请外部安全公司，结构：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:bluf
---

BLUF — Bottom Line Up Front — is a communication structure from US military practice: state the conclusion, decision, or key request in the very first sentence, then give the supporting detail. The reader gets the essential takeaway immediately instead of reading to the end to find it.

### Core concepts

- **Conclusion First:** State the main point, decision, or recommendation immediately
- **Inverted Pyramid:** Most important information first, supporting details follow
- **Action Orientation:** Lead with what needs to happen or what was decided
- **Busy Reader Optimization:** Enable time-pressed readers to get key information instantly
- **Supporting Evidence Follows:** Detailed rationale, data, and background come after the conclusion
- **Scannable Structure:** Clear hierarchy enables readers to stop at their needed depth
- **Clarity Over Suspense:** No narrative buildup or delayed conclusions
- **One Sentence First:** Ideally, the BLUF itself is a single, clear sentence

### When to use

- Executive summaries and briefings
- Status reports to leadership
- Email to busy stakeholders
- Incident reports requiring immediate action
- Any high-stakes communication where the reader needs the conclusion first
- Technical documentation for time-constrained readers

### With other methods

- Related to the Pyramid Principle but more narrowly focused on conclusion-first structure
- Complements MECE by providing the organizational principle for grouped information
- Contrasts with narrative or exploratory writing styles

### Key proponents

US Military (Army writing standards), adopted broadly in business and government

Keywords: BLUF, bottom line up front, concise communication, executive summary, clarity
