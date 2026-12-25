---
id: mj-cswn5g20
slug: solid-principles
name:
  zh: SOLID 原则
  en: SOLID Principles
type: code-pattern
domains:
  - engineering/design-principles
definition:
  zh: 面向对象设计的五条基本原则合集
  en: A set of five object-oriented design guidelines intended to make software easier to maintain and extend.
checklist:
  - id: p1
    zh: 恰好包含五条原则：SRP、OCP、LSP、ISP、DIP
    en: 'Consists of exactly five principles: SRP, OCP, LSP, ISP, DIP.'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 面向面向对象设计，与Robert C. Martin相关联
    en: Is aimed at object-oriented design, and is associated with Robert C. Martin.
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 一个类只有一个变化的理由(SRP)
    en: A class has one reason to change (SRP).
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 无需修改现有代码即可扩展行为(OCP),子类型可安全替换基类型(LSP)
    en: Behaviour is extended without editing existing code (OCP), and subtypes can replace base types safely (LSP).
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 接口小而面向客户端(ISP),高层代码依赖抽象(DIP)
    en: Interfaces are small and client-specific (ISP), and high-level code depends on abstractions (DIP).
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: gof-design-patterns
    boundary:
      zh: GoF 设计模式是具体的可复用代码结构目录，而不是设计原则
      en: GoF Design Patterns is a catalog of concrete reusable code structures, not design principles
    src: ai-draft-claude-sonnet-5-5
  - term: clean-architecture
    boundary:
      zh: 整洁架构是系统分层与依赖方向的整体架构，而非类级别的五条原则
      en: Clean Architecture is a system-level layering and dependency-direction architecture, not five class-level principles
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: SOLID Object-Oriented Design Principles
    lang: en
    src: semantic-anchors
  - text: 面向对象五大原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: SOLID五原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 面向对象设计原则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: S.O.L.I.D
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: five OOP design principles
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: SRP OCP LSP ISP DIP
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Follow the SOLID principles: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion, to keep code loosely coupled and highly cohesive.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 遵循 SOLID 原则（SOLID Principles）：单一职责、开闭、里氏替换、接口隔离、依赖倒置，使代码低耦合、高内聚。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - gof-design-patterns
    - clean-architecture
tasks:
  - id: code-pattern/order-service
    prompt: |-
      Review this Java class and redesign it. Show the new code with short comments explaining the design. Approach: {{term}}.

      ```java
      public class OrderService {
          private final Connection db = DriverManager.getConnection("jdbc:mysql://prod/shop");

          public void placeOrder(Order order, String paymentType) throws Exception {
              if (order.getItems().isEmpty()) throw new IllegalArgumentException("empty order");
              double total = 0;
              for (Item i : order.getItems()) total += i.getPrice() * i.getQty();
              if (paymentType.equals("card")) { /* call the card gateway */ }
              else if (paymentType.equals("paypal")) { /* call PayPal */ }
              else if (paymentType.equals("invoice")) { /* create an invoice */ }
              PreparedStatement st = db.prepareStatement("insert into orders values (?, ?)");
              st.setString(1, order.getId());
              st.setDouble(2, total);
              st.executeUpdate();
              new SmtpClient("smtp.shop.example").send(order.getEmail(), "Thanks", "Total: " + total);
          }
      }
      ```

      Reply with the code only.
    output: code
    zh: 审查并重新设计这个 Java 类，给出带简短注释的新代码，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:solid-principles
---

SOLID is a set of five object-oriented design principles popularised by Robert C. Martin: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion. Together they steer code toward loose coupling and high cohesion, reducing rigidity and fragility as a system grows.

### Core concepts

- **Single Responsibility Principle (SRP):** Each class should have one responsibility
- **Open/Closed Principle (OCP):** Entities should be open for extension, closed for modification
- **Liskov Substitution Principle (LSP):** Subtypes must be substitutable for their base types
- **Interface Segregation Principle (ISP):** Clients should not be forced to depend on interfaces they do not use
- **Dependency Inversion Principle (DIP):** Depend on abstractions, not concrete implementations
- **Key Proponent:** Robert C. Martin ("Uncle Bob")

### When to use

- Designing maintainable and scalable object-oriented systems
- Refactoring legacy code to improve structure
- Building systems where flexibility and testability are important
- Teaching or enforcing good software design practices

### Criticism and later changes

- Dan North, "CUPID — for joyful coding" (2022; preceded by his 2017 talk "Why Every Single Element of SOLID is Wrong") — the principles are too vague to guide decisions ("responsibility" is undefined) and optimise for a style of OO design that mainstream practice has moved past; he proposes the CUPID properties as an alternative
- John Ousterhout, "A Philosophy of Software Design" (2018) — SRP-driven decomposition produces many shallow classes whose interfaces add more complexity than their implementations hide; he argues for fewer, deeper modules
- The principles rest on anecdote and authority rather than empirical evidence — a recurring point in the debate around both critiques

Keywords: design-principles, oop, solid, uncle-bob
