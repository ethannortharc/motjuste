---
id: mj-dqg7eqsx
slug: simplified-technical-english
name:
  zh: 简化技术英语（ASD-STE100）
  en: Simplified Technical English (ASD-STE100)
type: methodology
domains:
  - engineering/documentation
definition:
  zh: 用限定词表和53条规则写成的受控技术英语
  en: A controlled version of English for technical documentation, defined by a closed word list and 53 writing rules, so instructions are read the same way.
checklist:
  - id: p1
    zh: 词汇受限：用简单的获批词，一词一义，同一事物始终用同一个词
    en: 'Uses a restricted vocabulary: simple approved words, each with one meaning, and the same word for the same thing throughout'
    src: ai-draft-claude-opus-5-5
  - id: p2
    zh: 操作句简短（不超过 20 个词），每句只给一条指令
    en: Procedural sentences are short (at most 20 words) and give one instruction each
    src: ai-draft-claude-opus-5-5
  - id: p3
    zh: 用于维护、操作或安全说明
    en: Used for maintenance, operating or safety instructions
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 指令用祈使句和主动语态，警告和注意事项放在它所针对的步骤之前
    en: Instructions are in the imperative and the active voice, and each warning or caution comes before the step it applies to
    src: ai-draft-claude-opus-5-5
  - id: p5
    zh: 避免规则禁止的结构，如动词的 -ing 形式和超过三个名词的名词串
    en: Avoids constructions the rules forbid, such as -ing verb forms and clusters of more than three nouns
    src: ai-draft-claude-opus-5-5
confusables:
  - term: plain-english-strunk-white
    boundary:
      zh: Strunk & White 是提倡简洁的通用写作建议，没有封闭词表和编号规则
      en: Strunk & White is general advice favoring concise writing, with no closed word list or numbered rule set
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: STE
    lang: en
    src: semantic-anchors
  - text: AECMA Simplified English
    lang: en
    src: semantic-anchors
  - text: STE
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 受控英语
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 简化英语
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 飞机维修手册英语
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: controlled English for technical manuals
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: ASD-STE100
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: simplified English word list
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Write in Simplified Technical English (ASD-STE100): use only words from the approved closed word list, each with its defined meaning, and follow the 53 writing rules so instructions are unambiguous.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用简化技术英语（ASD-STE100）写作：只用获批封闭词表中的词并按其规定含义使用，遵循53条写作规则，让说明没有歧义。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - plain-english-strunk-white
    - gutes-deutsch-wolf-schneider
    - docs-as-code
tasks:
  - id: methodology/filter-replacement
    prompt: 'Write the maintenance instructions for replacing the filter cartridge of a home water purifier. Writing standard: {{term}}. Reply with the instructions only.'
    output: text
    zh: 写家用净水器更换滤芯的维护说明，写作规范：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:simplified-technical-english
---

### When to use

- Maintenance, operating and safety instructions, especially where readers are not native English speakers
- Documentation that will be translated, where source ambiguity multiplies across target languages
- Regulated or safety-critical contexts where a misread instruction has physical consequences

### Common misreadings

- *Reading it as "write simply".* The specific content is the closed word list and the 53 rules; a general instruction to simplify is not STE and does not need the name.
- *Assuming it is an ISO standard.* ASD describes the move "from specification to international standard" as its own ambition; no formal ISO status is documented.
- *Confusing it with Plain Language.* ISO 24495-1:2023 is principle-based and audience-oriented; STE is rule- and wordlist-based. The ISO scope names controlled languages as a neighbouring field, not the same one.

### Criticism and later changes

- *The efficacy evidence is thinner than the reputation, and those who gathered it say so.* Heather Holmback of Boeing, Serena Shubert and Jan Spyridakis, who ran the evaluations Boeing paid for, name the limits: no standard for compliance, and so no agreement on what good Simplified English is; a benefit only for the more complex of two procedures; no significant difference in time; less clear results for translation. "Issues in Conducting Empirical Evaluations of Controlled Languages" (CLAW '96).
- *Adoption costs are real.* Karin Disborg's 2007 thesis at Linköping University names the "extensive learning time" and reports, from her literature base, roughly 20 percent more writing time in a controlled language. The study is qualitative with a small sample and was commissioned by a documentation service provider; its readability results favoured STE.
- *Strict compliance can work against other goals.* TechScribe notes that following STE strictly harms findability in search engines, because synonyms are what readers actually search for, and cites Barry Rosenberg's argument that synonyms improve readability for non-technical verbs.
- *Actively maintained, and free.* ASD-STE100 is published by the AeroSpace and Defence Industries Association of Europe and maintained by the Simplified Technical English Maintenance Group. *Issue 9* appeared on 15 January 2025: no new rules, but 31 of the 53 rules reworded and 555 dictionary entries revised. The specification is available free of charge, as PDF, on request.
- *Older than its name.* It began as AECMA Simplified English, first issued in 1986; the maintenance group was founded in 1983 and renamed STEMG in 2004 when AECMA became ASD. The official site dates the origin to the late 1970s, Wikipedia to the 1980s -- the starting point is not settled, the 1986 first issue is.
- *In use beyond aerospace.* ASD names land and sea vehicles, renewable energy and medical technology. Tooling exists (the Boeing Simplified English Checker, in use since 1990, and commercial alternatives), but ASD and the STEMG explicitly "do not endorse or certify any company, organization, or individual that sells tools claimed to be 'fully compliant'".

Keywords: Simplified Technical English, ASD-STE100, STE, controlled language, controlled natural language, technical documentation, approved words, AECMA
