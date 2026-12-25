---
id: mj-z89f9h4x
slug: connextra-user-story
name:
  zh: Connextra 用户故事格式
  en: Connextra User Story Format
type: methodology
domains:
  - product/requirements
definition:
  zh: “作为…我想要…以便…”三段式的用户故事句式
  en: A three-slot user story template, "As a…, I want…, so that…", devised at Connextra in London.
checklist:
  - id: p1
    zh: 一句话三个空位：作为[角色],我想要[目标],以便[收益]
    en: 'One sentence in three slots: As a [role], I want [goal], so that [benefit]'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: “以便”部分说明原因或价值，而非重复“想要”
    en: The “so that” slot states the reason or value, not a restatement of the want
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 指明具体的用户角色，而非“系统”或笼统的“用户”
    en: Names a specific user role, not “the system” or a vague “user”
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 只是故事模板；验收标准另行编写，如用 Given-When-Then
    en: Is only the story's template; acceptance criteria are written separately, e.g. in Given-When-Then
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 作为引发讨论的提示，而非完整规格
    en: Serves as a prompt for conversation, not a full specification
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: invest
    boundary:
      zh: INVEST 是判断故事好坏的六条标准，而不是句子的写法
      en: INVEST judges whether a story is good; it does not define the sentence form
    src: ai-draft-claude-sonnet-5-5
  - term: bdd-given-when-then
    boundary:
      zh: BDD 的 Given-When-Then 用来写验收标准，而不是写故事本身
      en: BDD Given-When-Then writes acceptance criteria, not the story sentence itself
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Connextra format
    lang: en
    src: semantic-anchors
  - text: the user story template
    lang: en
    src: semantic-anchors
  - text: the three-part story template
    lang: en
    src: semantic-anchors
  - text: the "As a … I want … so that …" format
    lang: en
    src: semantic-anchors
  - text: role-goal-benefit
    lang: en
    src: semantic-anchors
  - text: 作为我想要以便
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 用户故事模板
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 三段式用户故事
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 角色目标收益句式
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: as a I want so that
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: user story template
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Write each requirement in the Connextra user story format: one sentence with three slots, "As a <role>, I want <goal>, so that <reason>". Do not drop the third slot.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用 Connextra 用户故事格式（Connextra user story format）撰写需求：一句话三个空位，“作为<角色>，我想要<目标>，以便<原因>”，不要省略第三项。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - invest
    - user-story-mapping
    - jobs-to-be-done
    - bdd-given-when-then
    - cockburn-use-cases
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:connextra-user-story
---

### Core concepts

- **Always Say the Qualified Name:** Use "the Connextra user story format", never the bare company name, which does not say that a story format is meant.
- **Three Slots, One Sentence:** *As a* `<role>`, *I want* `<goal>`, *so that* `<benefit>`. Mike Cohn writes the skeleton as "As a …, I … so that …." -- who, what, why. The third slot is the one most often dropped and the only one that carries the reason the work is worth doing.
- **A Form, Not a Quality Standard:** INVEST judges whether a story is any good -- independent, negotiable, valuable, estimable, small, testable. This name stands for the *shape* the sentence takes. A story can fill all three slots and still fail every INVEST letter.
- **The Sentence Is the Promise of a Conversation, Not the Requirement:** The card exists to be talked about. This is the point the template's own critics press hardest, and it is part of the concept rather than an objection to it.
- **Where It Sits Among the Neighbours:** The Connextra form writes the story; Given-When-Then writes its acceptance criteria; User Story Mapping arranges many stories along a user's journey; Jobs To Be Done and the job story offer a different sentence with a different unit of analysis.
- **The Attributable Name:** Most practitioners know the template with no name at all. "Connextra" is what makes it citable -- a specific team at a specific London company in the early 2000s, rather than anonymous agile folklore.

### When to use

- Turning stakeholder notes into backlog items, where the benefit clause is the test of whether anyone knows why the item exists
- Reviewing a backlog for stories whose role slot says "system" or "developer", a reliable sign the item is a task
- Teaching the form to a team new to stories, as a learning aid with an explicit exit -- see Criticism and later changes
- Asking an LLM to draft backlog items, where naming the qualified form imposes the three-part shape
- Deciding deliberately between this form and a job story, rather than defaulting

### Common misreadings

- ✗ "Connextra is a coding kata" -- it is a London software company
- ✗ "Connextra format and INVEST are the same thing" -- one is the sentence's form, the other is a quality check on the result
- ✗ "A story is the sentence on the card" -- the card is a token for a conversation; Jeff Patton's whole objection is aimed at this reading
- ✗ "Everything in the backlog must fit the template" -- Mike Cohn, who popularised it, says otherwise in plain words (see Criticism and later changes)
- ✗ "As a system, I want …" -- no beneficiary, therefore no benefit clause worth writing; that item is a task
- ✓ "It is the standard three-part form for a user story, and its author is attributable" -- accurate, and the reason it belongs next to INVEST rather than inside it

### Criticism and later changes

- *Jeff Patton: the template turned stories into requirements.* _User Story Mapping_ was written, Patton says, to save stories from the template zombies. The objection is not that the form is wrong, but that filling it in has replaced the conversation it was meant to start. Patton, "Jeff Patton's Book Released: User Story Mapping" (30 January 2015).
- *Alan Klement and Intercom: three structural defects, and a different sentence.* Klement names three problems of the user story format: it uses personas, it couples the implementation with motivations and outcomes, and it ignores context, situations and anxieties. Because of the coupling nobody can tell what was wrong when a feature fails. His replacement is the job story, "When [situation]…[motivation]…[expected outcome]." Klement, "Designing Features Using Job Stories", Inside Intercom (23 December 2013).
- *Chris Matts: put the value first.* Matts' Feature Injection reverses the order: the business benefit opens the sentence, then come the people who need something for it, then the feature. The objection is about emphasis: the Connextra form opens with the stakeholder, so the benefit arrives last and is the easiest slot to leave empty. Keogh, "Feature Injection and handling technical stories" (10 September 2008).
- *Mike Cohn, who popularised the template, limits it himself.* Where a story makes no sense in the template, do not use the template. And too many stories that begin with a bare "as a user" can be a sign of a system that user stories do not suit. Cohn, "User Story Template: What It Is and Why It Works So Well", Mountain Goat Software.
- *German-language criticism makes the same point about narrowed thinking.* Die Produktwerker: "Aber wer alles in das Format „Als (Nutzer) möchte ich…, damit …“ zwängt, läuft Gefahr, das Denken zu verengen." Die Produktwerker, "Die fünf größten Fehler bei der Arbeit mit User Stories" (July 2025).
- *The origin is attributable to a team and a company; the exact year is not as firm as it is usually printed.* Mike Cohn and Seb Rose both name Rachel Davies at the British company Connextra, and both say no more than "in the early 2000s". Davies is reported to credit the team. The year 2001, often given, is in neither. Rose, "User stories and BDD (part #1)" (31 October 2019).
- *Popularised, not authored, by Cohn.* _User Stories Applied_ (2004) and _Agile Estimating and Planning_ are why the form is near-universal.

Keywords: Connextra, Connextra user story format, user story template, As a I want so that, role goal benefit, three-part template, Rachel Davies, Mike Cohn, user story, story card
