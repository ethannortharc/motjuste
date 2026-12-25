---
id: mj-mc0wfce5
slug: effective-java
name:
  en: Effective Java
type: methodology
domains:
  - engineering/workflow
definition:
  zh: Java最佳实践的条目式经验手册
  en: A catalogue of short, numbered best-practice items for writing robust and clear code in Java, each with its reasoning.
checklist:
  - id: p1
    zh: 条目形式：每处改动注明依据的条目（编号或标题），每个条目是一条带理由和权衡的具体规则
    en: 'Items format: Each change names the Item it follows, by number or title; every Item is a short, concrete rule with its reason and trade-offs'
    src: ai-draft-claude-opus-5-5
  - id: p2
    zh: 对象创建：优先静态工厂方法而非构造器；参数多时用 Builder；有意识地强制单例和不可实例化
    en: 'Object creation: Static factory methods over constructors; the Builder pattern for many parameters; enforce singletons and non-instantiability deliberately'
  - id: p3
    zh: 通用对象契约：遵守 equals/hashCode/compareTo/clone 契约；重写 equals 必须重写 hashCode；始终重写 toString
    en: 'The general object contracts: Obey the equals/hashCode/compareTo/clone contracts; always override hashCode when overriding equals; consistently override toString'
  - id: p4
    zh: 类与接口：最小化可访问性和可变性（优先不可变类）；组合优于继承；接口优于抽象类；为继承而设计并写文档，否则禁止继承
    en: 'Classes and interfaces: keep access and mutability to a minimum, favour composition over inheritance and interfaces over abstract classes, design for inheritance or forbid it'
  - id: p5
    zh: 泛型：消除未检查警告；列表优于数组，优先泛型类型/方法；按 PECS 规则（Producer-Extends, Consumer-Super）使用有界通配符
    en: 'Generics: Eliminate unchecked warnings; prefer lists to arrays and generic types/methods; use bounded wildcards by the PECS rule (Producer-Extends, Consumer-Super)'
  - id: p6
    zh: 枚举与注解：用枚举代替 int 常量；使用 EnumMap/EnumSet；注解优于命名模式；始终使用 @Override
    en: 'Enums and annotations: Use enums instead of int constants; use the EnumMap/EnumSet; prefer annotations to naming patterns; consistently use @Override'
  - id: p7
    zh: Lambda 与流：lambda 优于匿名类，方法引用优于 lambda；谨慎使用流，优先无副作用函数（Java 8 特性）
    en: 'Lambdas and streams: prefer lambdas to anonymous classes and method references to lambdas; use streams with care and without side effects'
  - id: p8
    zh: 方法与异常：检查参数有效性；谨慎设计方法签名；仅在异常情况下使用异常；优先标准异常；为所有异常写文档
    en: 'Methods and exceptions: check parameters, design signatures carefully, keep exceptions for exceptional cases, prefer the standard ones and document them all'
confusables:
  - term: effective-go
    boundary:
      zh: Effective Go 是Go语言的惯用法指南，而非Java
      en: Effective Go is an idiomatic-usage guide for Go, not Java
    src: ai-draft-claude-sonnet-5-5
  - term: effective-python
    boundary:
      zh: Effective Python 是Python语言的最佳实践条目集，而非Java
      en: Effective Python is a catalog of best practices for Python, not Java
    src: ai-draft-claude-sonnet-5-5
  - term: solid-principles
    boundary:
      zh: SOLID 是五条面向对象设计原则，不是按条目列出的 Java 具体做法目录
      en: SOLID is a set of five object-oriented design principles, not a catalog of concrete Java-specific rule items.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Java最佳实践
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Java编码经验手册
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Java地道写法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Java避坑指南
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Java best practices book
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Java idioms and rules
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Follow Effective Java: prefer static factories and Builders, honor the equals/hashCode contract, minimize mutability, favor composition over inheritance, and use generics, enums and lambdas properly.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 遵循 Effective Java：优先静态工厂和 Builder，遵守 equals/hashCode 契约，最小化可变性，组合优于继承，并正确使用泛型、枚举和 lambda。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - effective-go
    - builder-pattern
    - solid-principles
tasks:
  - id: code-pattern/java-product-class
    prompt: |-
      Review this Java class and rewrite it, explaining each change in a short comment. Approach: {{term}}.

      ```java
      import java.util.*;

      public class Product {
          public static final int BOOK = 0;
          public static final int MUSIC = 1;
          public static final int GAME = 2;

          public String name;
          public double price;
          public int category;
          public List tags;
          public int stock;

          public Product(String name, double price, int category, List tags, int stock, boolean onSale, String supplier) {
              this.name = name;
              this.price = price;
              this.category = category;
              this.tags = tags;
              this.stock = stock;
          }

          public boolean equals(Object o) {
              if (!(o instanceof Product)) return false;
              return ((Product) o).name.equals(name);
          }

          public static Product[] cheapest(Product[] all, int n) {
              Arrays.sort(all, new Comparator() {
                  public int compare(Object a, Object b) {
                      return (int) (((Product) a).price - ((Product) b).price);
                  }
              });
              return Arrays.copyOf(all, n);
          }

          public static Product find(List products, String name) {
              try {
                  for (int i = 0; i < products.size(); i++) {
                      Product p = (Product) products.get(i);
                      if (p.name.equals(name)) return p;
                  }
              } catch (Exception e) {
              }
              return null;
          }
      }
      ```

      Reply with the code only.
    output: code
    zh: 审查这个 Java 类并重写，每处改动用简短注释说明，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:effective-java
---

### Core concepts

- **Items format:** A catalog of ~90 short, self-contained "Items", each a concrete best-practice rule with rationale and trade-offs
- **Object creation:** Static factory methods over constructors; the Builder pattern for many parameters; enforce singletons and non-instantiability deliberately
- **The general object contracts:** Obey the equals/hashCode/compareTo/clone contracts; always override hashCode when overriding equals; consistently override toString
- **Classes and interfaces:** Minimize accessibility and mutability (favour immutable classes); favour composition over inheritance; prefer interfaces to abstract classes; design and document for inheritance or prohibit it
- **Generics:** Eliminate unchecked warnings; prefer lists to arrays and generic types/methods; use bounded wildcards by the PECS rule (Producer-Extends, Consumer-Super)
- **Enums and annotations:** Use enums instead of int constants; use the EnumMap/EnumSet; prefer annotations to naming patterns; consistently use @Override
- **Lambdas and streams:** Prefer lambdas to anonymous classes and method references to lambdas; use streams judiciously and favour side-effect-free functions (Java 8 features, added in the 3rd edition)
- **Methods and exceptions:** Check parameters for validity; design method signatures carefully; use exceptions only for exceptional conditions; favour standard exceptions; document all thrown exceptions
- **Resource and concurrency hygiene:** Prefer try-with-resources to try-finally; prefer executors and tasks to threads; favour concurrency utilities over wait/notify; document thread safety
- **Key Proponent:** Joshua Bloch ("Effective Java", Addison-Wesley) — former Sun/Google engineer who led the design of the Java Collections Framework and other core APIs

### When to use

- Onboarding Java developers to idiomatic, robust API and class design
- Code review discussions grounded in a shared, citable rule set ("Item 17: minimize mutability")
- Establishing team-wide Java coding standards and design conventions
- Explaining Java-specific contracts (equals/hashCode, generics, PECS) and their pitfalls
- Prompting an LLM to produce idiomatic, robust Java code

### Criticism and later changes

- The 3rd edition (Addison-Wesley, published December 2017, commonly cited as 2018) is the current edition. It added items for Java 7-9 features — lambdas, streams, the java.time package, and try-with-resources
- Because it predates Java's six-month release cadence, some Item advice now has newer language alternatives: *records* (Java 16) replace much hand-written immutable-class and Builder boilerplate; *sealed classes* (Java 17) and *pattern matching for switch* (Java 21) supersede some inheritance and instanceof guidance; *virtual threads* (Java 21) change the "prefer executors to threads" calculus

Keywords: java, best-practices, idiomatic, api-design, style-guide
