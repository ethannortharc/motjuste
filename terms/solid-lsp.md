---
id: mj-h72819b2
slug: solid-lsp
name:
  zh: 里氏替换原则（LSP）
  en: SOLID-Liskov Substitution Principle
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 子类必须能无差别地替换父类使用
  en: The Liskov Substitution Principle says subtypes must be usable wherever their base type is expected without breaking the program's correct behavior.
checklist:
  - id: p1
    zh: 子类可在任何使用父类的地方替换而不影响程序正确性
    en: Subclass can be used anywhere the base class is expected without changing program correctness
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 重写方法遵守父类契约（前置条件不更强，后置条件不更弱）
    en: Overridden methods keep the base class's contract (preconditions not stronger, postconditions not weaker)
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 客户端代码无需用 instanceof 或类型判断来特殊处理子类
    en: Client code needs no instanceof or type checks to handle specific subclasses
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 子类不会抛出意外异常，也不会删掉继承的行为
    en: Subclasses do not throw unexpected exceptions or remove inherited behavior
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 继承在行为上确实体现“是一个”的关系
    en: Inheritance reflects a true "is-a" relationship in behavior
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: solid-principles
    boundary:
      zh: SOLID 原则是包含 LSP 在内的五条原则的总称，不只讲子类替换
      en: SOLID Principles is the umbrella of five principles including LSP, not only about subtype substitution
    src: ai-draft-claude-sonnet-5-5
  - term: solid-ocp
    boundary:
      zh: OCP 讲对扩展开放、对修改关闭，而非子类行为的一致性
      en: OCP is about being open for extension and closed for modification, not subtype behavioral consistency
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: SOLID Liskov Substitution Principle (LSP)
    lang: en
    src: semantic-anchors
  - text: 里氏代换原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 子类能替换父类
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 子类不能破坏父类行为
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: L原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: subclass must replace parent safely
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Liskov principle
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Liskov Substitution Principle (LSP): every subclass must be usable wherever its base class is expected, honoring the base contract with no stronger preconditions, weaker postconditions, or instanceof checks in client code.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 遵循里氏替换原则（Liskov Substitution Principle, LSP）：子类必须能在任何使用父类的地方替换，且遵守父类契约，不加强前置条件、不削弱后置条件，客户端也无需 instanceof 判断。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - solid-principles
    - solid-ocp
    - solid-dip
tasks:
  - id: code-pattern/senders
    prompt: |-
      Review this Python code and redesign the class hierarchy. Show the new code with short comments explaining the design. Approach: {{term}}.

      ```python
      class Sender:
          def send(self, to: str, text: str, attachments: list[bytes]) -> None: ...

      class EmailSender(Sender):
          def send(self, to, text, attachments):
              ...  # sends an email with the attachments

      class SmsSender(Sender):
          def send(self, to, text, attachments):
              if attachments:
                  raise NotImplementedError("SMS cannot carry attachments")
              if len(text) > 160:
                  raise ValueError("too long")
              ...

      def notify_all(senders: list[Sender], to: str, text: str, files: list[bytes]):
          for s in senders:
              if isinstance(s, SmsSender):
                  s.send(to, text[:160], [])
              else:
                  s.send(to, text, files)
      ```

      Reply with the code only.
    output: code
    zh: 审查这段 Python 代码并重新设计类层次，给出带简短注释的新代码，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:solid-lsp
---

### When to use

- Subclass overrides break expected behavior of the base class
- instanceof/type checks appear in client code
- Inheritance hierarchies violate "is-a" relationships

Keywords: SOLID, design principle, LSP, liskov, substitution
