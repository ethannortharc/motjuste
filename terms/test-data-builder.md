---
id: mj-bacgy0jf
slug: test-data-builder
name:
  zh: 测试数据构建器（Test Data Builder）
  en: Test Data Builder (Pryce)
type: methodology
domains:
  - engineering/testing
definition:
  zh: 用链式方法带默认值构造测试对象的小工具
  en: A builder with safe defaults and chained overrides that creates test objects, so tests specify only the fields they care about.
checklist:
  - id: p1
    zh: 问题在于构造器噪音：测试为得到一个有效实例必须写出对象图的每个字段
    en: 'The problem is constructor noise: to get one valid instance, a test must name every field of a whole graph of objects'
  - id: p2
    zh: 对象母体是前身，其缺陷是变体爆炸：每种数据变化都要新增工厂方法
    en: 'Object Mother Is the Predecessor, and Its Failure Mode Is Variant Explosion: An Object Mother is a class of named factory methods — TestInvoices.newDeerstalkerAndCapeInvoice().'
  - id: p3
    zh: 四条规则定义构建器：每个构造参数对应一个实例变量，并带有初始默认值
    en: 'Four rules define the builder: a variable for each constructor parameter, safe default values, a build method, and chained methods that override them'
  - id: p4
    zh: 安全默认值加显式覆盖：默认值承担无关内容，with…() 只写测试关心的部分
    en: 'Safe Defaults Plus Explicit Overrides: The defaults carry everything the test does not care about; the with…() calls name exactly what the test does care about.'
  - id: p5
    zh: 用 but() 生成变体，构建器可嵌套使用其他构建器
    en: 'but() for variants: one builder can be derived from another, and builders can stand inside builders'
  - id: p6
    zh: with…() 方法名相当于语言没有提供的命名参数，比位置参数更易读
    en: 'The with…() names are the named arguments the language did not give you: easier to read than positional ones, and hard to swap by mistake'
  - id: p7
    zh: 有时构建器会被带入生产代码使用
    en: 'Sometimes They Escape Into Production: some builders improve the code so much that the production code comes to use them too'
  - id: p8
    zh: 它用于测试的 Arrange（准备）步骤
    en: 'Where It Sits: The builder is a tool for the *Arrange* step of Arrange-Act-Assert.'
confusables:
  - term: object-mother-pattern
    boundary:
      zh: 对象母体用一组命名工厂方法造数据，变体多了方法就膨胀
      en: Object Mother uses named factory methods for test data, and the methods multiply as variants grow
    src: ai-draft-claude-sonnet-5-5
  - term: builder-pattern
    boundary:
      zh: 建造者模式是通用的分步构造模式，测试数据构建器专为测试准备，自带默认值
      en: Builder pattern is the general step-by-step construction pattern; Test Data Builder pattern is tailored to tests with defaults
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: test data builder
    lang: en
    src: semantic-anchors
  - text: test builder
    lang: en
    src: semantic-anchors
  - text: builder-based fixture
    lang: en
    src: semantic-anchors
  - text: 测试数据生成器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 测试对象构建器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 链式造测试数据
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 测试夹具构建器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: test object builder
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: builder for test fixtures
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: alternative to object mother
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use a Test Data Builder (Pryce): a builder per class with an instance variable per constructor parameter, safe defaults, chained with…() overrides and a build() method, so each test names only the fields it cares about in the Arrange step.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用测试数据构建器（Test Data Builder，Pryce）：每个类一个构建器，每个构造参数对应一个变量并带安全默认值，用链式 with…() 覆盖、build() 生成，让测试在 Arrange 步骤只写关心的字段。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - builder-pattern
    - test-double-meszaros
    - tdd-london-school
    - arrange-act-assert
    - code-smells
tasks:
  - id: methodology/invoice-tests
    prompt: 'Write Java unit tests for an invoice total calculation, where an invoice has a customer, an address and line items. Approach to test data: {{term}}. Reply with the code only.'
    output: code
    zh: 为发票总额计算写 Java 单元测试，发票有客户、地址和明细，测试数据的做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:test-data-builder
---

### Core concepts

- **The Problem Is Constructor Noise:** Pryce starts from a test that has to name every field of an object graph to get one valid instance. The test becomes hard to read, because most of what it says has nothing to do with the behaviour under test, and brittle, because a change to a constructor breaks many tests at once.
- **Object Mother Is the Predecessor, and Its Failure Mode Is Variant Explosion:** An Object Mother is a class of named factory methods — TestInvoices.newDeerstalkerAndCapeInvoice(). Pryce's objection is variation: every slightly different piece of test data asks for another factory method, so the class either fills with duplicated code or falls apart into a great many tiny methods. Martin Fowler names the same fault from the other side: many tests come to depend on the exact data in the mothers.
- **Four Rules Define the Builder:** Pryce's recipe for each class a test needs: the builder keeps one instance variable per constructor parameter, sets them to common or safe values, makes a new object from them in its `build` method, and offers public methods, which can be chained, to replace single values.
- **Safe Defaults Plus Explicit Overrides:** The defaults carry everything the test does not care about; the with…() calls name exactly what the test does care about. A test therefore reads as its own specification, because only the significant values appear in it.
- **but() for Variants, Builders Inside Builders:** A complete builder, by Pryce's own list, holds the properties and their defaults, a build method, a static factory function in front of a private constructor, chained with…() methods for what a test sets explicitly, and a but() method that derives one builder from another. Nesting comes from the defaults themselves being built: his InvoiceBuilder starts with `Recipient recipient = new RecipientBuilder().build();`.
- **The with…() Names Are the Named Arguments the Language Did Not Give You:** Pryce's comparison sets a positional factory call against a builder chain and then makes the point about the positional one: nothing in it shows that "London" was passed as the second street line instead of the city. With the builder, the name of each method says which field is meant.
- **Sometimes They Escape Into Production:** Pryce reports builders that improved the code so much that the production code came to use them too.
- **Where It Sits:** The builder is a tool for the *Arrange* step of Arrange-Act-Assert. It is the GoF Builder aimed at a different goal, and its source text is the book of the London School of TDD.

### Where it comes from

Nat Pryce named the pattern in the article _Test Data Builders: an alternative to the Object Mother pattern_ (27 August 2007); he and Steve Freeman carried it into their book _Growing Object-Oriented Software, Guided by Tests_ (2009). Object Mother is older: Peter Schuh and Stephanie Punke presented a paper on it at XP Universe 2001, and Martin Fowler records that the name was coined on a Thoughtworks project around the turn of the century.

### When to use

- Tests littered with long constructor calls whose arguments have nothing to do with the behaviour under test
- An Object Mother that has grown past a dozen factory methods, or that tests now depend on field by field
- Immutable value objects with mandatory constructor parameters, where there is no setter to reach for
- Writing the Arrange step of many tests over the same aggregate, each varying one field
- Reviewing a test suite for the code smells of irrelevant setup data and fixtures shared by accident

### Common misreadings

- ✗ "Test Data Builder and Object Mother are two names for the same idea" — the builder was introduced as the answer to the Object Mother's variant explosion
- ✗ "It is just the GoF Builder" — same mechanics, different purpose: GoF separates constructing a complex object from its representation; the test builder exists to make irrelevant data invisible and relevant data explicit
- ✗ "Reuse one builder instance to make several objects" — that aliases shared state between them; but() exists precisely to derive a fresh builder from an existing one
- ✗ "Every test should spell out every field, for clarity" — then the defaults carry nothing and the noise is back
- ✗ "Defaults should be realistic production data" — Pryce says "commonly used or safe values"; a default whose value a test silently depends on couples the suite to the builder
- ✓ "A builder lets the Arrange step say only what the test depends on" — accurate, and the whole point

### Criticism and later changes

- *Pryce himself is not satisfied with the implementation cost.* Three years after naming the pattern, Pryce finds far too much repetitive code in it, to be written first and then maintained as the domain classes change. The effect of the builders stays positive, but the overhead can be cut; the answer is a small Java library, Make It Easy. Pryce, "Writing Test Data Builders: Make It Easy on Yourself", 30 January 2010.
- *Mark Seemann argues the pattern is a workaround for a missing language feature.* After working it through in C#, Haskell and F#, Seemann advises builders for mutable object models; better, value objects with methods that copy and update; better still, a language with copy-and-update expressions built in. Where records have that syntax, the language already does the builder's job. Seemann, "Test data without Builders", 11 September 2017.
- *From the practitioner side, the boilerplate charge stands, and Lombok's generated builders bring no safe defaults.* Arho Huttunen names the boilerplate as the one major drawback. `@Builder` saves the typing but not the choice of defaults, the very part that made the builder valuable. Huttunen, "How to Create a Test Data Builder" (last updated 27 February 2021).
- *The predecessor's criticism carries over if the defaults are abused.* Fowler's objection to Object Mothers — "a heavy coupling in that many tests will depend on the exact data in the mothers" — reappears whenever tests assert against values the builder supplied by default rather than values they set themselves. Fowler, "ObjectMother", 24 October 2006.
- *The name is stable and the attribution is not contested.* Pryce's 2007 article is still the canonical reference, the pattern entered the mainstream through the 2009 GOOS book, and Seemann's 2017 critique is an argument about language choice rather than about what the pattern means. Nothing in the literature has renamed it.

Keywords: Test Data Builder, Object Mother, test fixture, safe defaults, fluent interface, with methods, but method, nested builders, Arrange phase, GOOS, Growing Object-Oriented Software, brittle tests, Make It Easy
