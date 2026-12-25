---
id: mj-pq6s1j65
slug: unix-philosophy
name:
  zh: Unix 哲学
  en: Unix Philosophy
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 小工具各做好一件事，再用管道组合
  en: A design approach where small programs each do one thing well and combine through text streams.
checklist:
  - id: p1
    zh: 做好一件事：让每个程序只把一件事做好
    en: 'Do one thing well: each program does a single job'
  - id: p2
    zh: 组合小工具：每个程序的输出都可能成为另一个程序的输入，小而锐利的工具通过管道组成更大的流程
    en: 'Compose small tools: Expect the output of every program to become the input to another, as yet unknown, program; small sharp tools combine into larger workflows via pipes'
  - id: p3
    zh: 文本流作为通用接口：纯文本让彼此独立的工具能够互通
    en: 'Text streams as universal interface: "Write programs to handle text streams, because that is a universal interface" — plain text is the lingua franca that lets independent tools interoperate'
  - id: p4
    zh: 尽早做原型：敢于丢掉笨拙的部分重做，偏好快速原型而非过度设计
    en: 'Build prototypes early: Don''t hesitate to throw away the clumsy parts and rebuild them; favour fast prototyping over over-design'
  - id: p5
    zh: Worse is better：Richard P. Gabriel 的观点
    en: 'Worse is better: Richard P.'
  - id: p6
    zh: 模块化原则：用简单部件通过清晰定义的接口构建程序（Eric S. Raymond）
    en: 'Rule of Modularity: build a program out of simple parts connected by clean interfaces (Eric S. Raymond)'
  - id: p7
    zh: 组合原则：程序设计成可与其他程序连接，格式易解析（Eric S. Raymond）
    en: 'Rule of Composition: design programs to be connected to other programs, with formats that are easy to parse (Eric S. Raymond)'
  - id: p8
    zh: 沉默原则：没有意外要说就保持安静，使输出可作他用（Eric S. Raymond）
    en: 'Rule of Silence: a program with nothing surprising to say says nothing, so that its output can feed another program (Eric S. Raymond)'
confusables:
  - term: separation-of-concerns
    boundary:
      zh: 关注点分离是把系统按职责拆分，不强调管道和文本流组合
      en: Separation of Concerns splits a system by responsibility, without the emphasis on piping text-stream tools.
    src: ai-draft-claude-sonnet-5-5
  - term: kiss-principle
    boundary:
      zh: KISS 强调保持简单，不特指小工具组合与文本接口
      en: KISS says keep things simple, without specifying composable tools and text interfaces.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Software Tools philosophy
    lang: en
    src: semantic-anchors
  - text: Unix design philosophy
    lang: en
    src: semantic-anchors
  - text: 一个程序只做一件事
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 管道小工具思想
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Unix 设计哲学
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 小而专的命令行工具
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: do one thing well
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: small composable tools
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Follow the Unix philosophy: build small programs that each do one thing well, communicate via plain text streams, and compose through pipes.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 遵循 Unix 哲学（Unix Philosophy）：程序小而专，只做好一件事，通过纯文本流通信，并用管道组合。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - separation-of-concerns
    - dry
    - kiss-principle
    - code-smells
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:unix-philosophy
---

### Core concepts

- **Do one thing well:** "Make each program do one thing well. To do a new job, build afresh rather than complicate old programs by adding new features." (Doug McIlroy, Bell System Technical Journal, 1978)
- **Compose small tools:** Expect the output of every program to become the input to another, as yet unknown, program; small sharp tools combine into larger workflows via pipes
- **Text streams as universal interface:** "Write programs to handle text streams, because that is a universal interface" — plain text is the lingua franca that lets independent tools interoperate
- **Build prototypes early:** Don't hesitate to throw away the clumsy parts and rebuild them; favour fast prototyping over over-design
- **Worse is better:** Richard P. Gabriel's observation that simple, available implementations spread faster than elegant, complete ones — a descriptive lens on why the Unix style won
- **Rule of Modularity:** Build a program out of simple parts connected by clean, well-defined interfaces (Eric S. Raymond)
- **Rule of Composition:** Design programs to be connected to other programs; keep formats parseable so tools chain together (Eric S. Raymond)
- **Rule of Silence:** "When a program has nothing surprising to say, it should say nothing" — quiet success keeps output usable as another program's input (Eric S. Raymond)

### When to use

- Designing CLI tools, scripts, and pipelines meant to compose with others
- Deciding whether to extend an existing program or build a separate, focused one
- Arguing for plain-text, line-oriented data formats over opaque binary blobs
- Reviewing a tool that is accumulating flags and feature creep
- Prompting an LLM to produce small, single-purpose, composable Unix-style programs

### Criticism and later changes

- Rob Pike and Brian Kernighan, "Program Design in the UNIX Environment" / "cat -v Considered Harmful" (1984) — argue that Unix itself drifted from the philosophy, with utilities like cat accreting flags (-n, -s, -b, -v) that violate "do one thing well"; summarized at Unix philosophy (Wikipedia)
- Simson Garfinkel, Daniel Weise, Steven Strassmann (eds.), The UNIX-HATERS Handbook (1994) — a compilation of the UNIX-HATERS mailing list attacking the "worse is better" design culture as a source of obscure flags, cryptic errors, and lost work
- Richard P. Gabriel, "The Rise of Worse is Better" (1989, published 1991) — frames the philosophy descriptively rather than as a virtue: simple-but-incomplete designs (C, Unix) outcompeted more correct, elegant ones (Lisp machines), implying the style spreads for market reasons, not because it is right
- The philosophy remains the conceptual core of CLI tooling, shells, and pipelines, but sits in tension with modern monolithic GUI/IDE and all-in-one platform tooling, where integration and discoverability are valued over composition of small text-stream tools

### Key proponents

Doug McIlroy (Bell System Technical Journal, 1978), Eric S. Raymond ("The Art of Unix Programming", 2003, with 17 design rules)

Keywords: modularity, composability, simplicity, pipes, kiss
