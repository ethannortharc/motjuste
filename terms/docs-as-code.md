---
id: mj-xzzj7n06
slug: docs-as-code
name:
  zh: 文档即代码（Docs-as-Code）
  en: Docs-as-Code according to Ralf D. Müller
type: methodology
domains:
  - engineering/documentation
definition:
  zh: 用写代码的工具和流程来写文档
  en: 'Docs-as-Code treats documentation like code: plain text in version control, built by automated toolchains, as described by Ralf D. Müller.'
checklist:
  - id: p1
    zh: 纯文本格式：AsciiDoc、Markdown
    en: 'Plain text formats: AsciiDoc, Markdown'
  - id: p2
    zh: 版本控制：文档与代码一起放在Git中
    en: 'Version control: Documentation in Git alongside code'
  - id: p3
    zh: 自动化工具链：为文档建立构建流水线
    en: 'Automated toolchains: Build pipelines for documentation'
  - id: p4
    zh: 单一事实来源：从一份源文件生成多种输出格式
    en: 'Single source of truth: Generate multiple output formats from one source'
  - id: p5
    zh: 图表即代码：PlantUML、Mermaid、Graphviz、Kroki
    en: 'Diagrams as code: PlantUML, Mermaid, Graphviz, Kroki'
  - id: p6
    zh: 持续文档：随每次提交更新
    en: 'Continuous documentation: Updated with every commit'
  - id: p7
    zh: 对开发者友好：使用与代码相同的工具和流程
    en: 'Developer-friendly: Use same tools and workflows as for code'
  - id: p8
    zh: 评审流程：文档变更通过拉取请求审核
    en: 'Review process: Pull requests for documentation changes'
confusables:
  - term: policy-as-code
    boundary:
      zh: 策略即代码把策略规则存成文件并执行，对象是策略而不是文档
      en: Policy as Code stores policy definitions as files and enforces them; its subject is policy, not documentation.
    src: ai-draft-claude-sonnet-5-5
  - term: diataxis-framework
    boundary:
      zh: Diátaxis 规定文档按内容类型如何分类组织，不涉及用什么工具链来构建
      en: Diátaxis defines how documentation content is categorized, not the toolchain used to build it.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Docs-as-Code Approach according to Ralf D. Müller
    lang: en
    src: semantic-anchors
  - text: 把文档当代码写
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 用Git写文档
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 文档放代码仓库
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Markdown加流水线写文档
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: documentation in git like code
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: treat docs like code
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Docs-as-Code (per Ralf D. Müller): write docs in plain text (AsciiDoc or Markdown) in Git beside the code. Build them via automated pipelines from a single source, use diagrams as code, and change them through pull requests.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请采用文档即代码（Docs-as-Code，Ralf D. Müller 的做法）：用纯文本（AsciiDoc 或 Markdown）写文档并与代码一起放在 Git 中。通过自动化流水线从单一源生成输出，图表用代码绘制，并经拉取请求修改。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - diataxis-framework
    - arc42
    - conventional-commits
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:docs-as-code
---

### Core concepts

- **Plain text formats:** AsciiDoc, Markdown
- **Version control:** Documentation in Git alongside code
- **Automated toolchains:** Build pipelines for documentation
- **Single source of truth:** Generate multiple output formats from one source
- **Diagrams as code:** PlantUML, Mermaid, Graphviz, Kroki
- **Continuous documentation:** Updated with every commit
- **Developer-friendly:** Use same tools and workflows as for code
- **Review process:** Pull requests for documentation changes
- **Modular documentation:** Includes and composition
- **Key Proponent:** Ralf D. Müller (docToolchain creator)

### When to use

- Technical documentation for software projects
- When documentation needs to stay synchronized with code
- Distributed teams collaborating on documentation
- Projects requiring multiple output formats (HTML, PDF, etc.)

Keywords: docs as code, documentation, AsciiDoc, version control, technical writing, Mueller
