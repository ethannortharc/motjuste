---
id: mj-pr47yk08
slug: property-based-testing
name:
  zh: 基于属性的测试
  en: Property-Based Testing
type: methodology
domains:
  - engineering/testing
definition:
  zh: 用自动生成的大量输入，检验代码始终满足的规律
  en: Tests code by stating general rules it must always satisfy and checking them against many automatically generated inputs.
checklist:
  - id: p1
    zh: 属性：应当始终成立的不变量
    en: 'Properties: Invariants that should always hold'
  - id: p2
    zh: 生成器：自动创建测试数据
    en: 'Generators: Automatic test data creation'
  - id: p3
    zh: 收缩：把失败用例缩减到最简形式
    en: 'Shrinking: Minimizing failing test cases to simplest form'
  - id: p4
    zh: 全称量化：针对“所有输入”进行测试
    en: 'Universal quantification: Testing "for all inputs"'
  - id: p5
    zh: 规约测试：测试高层属性，而不是具体示例
    en: 'Specification testing: Testing high-level properties, not examples'
  - id: p6
    zh: 边界发现：找出你没想到的情况
    en: 'Edge case discovery: Finds cases you didn''t think of'
  - id: p7
    zh: 与示例测试互补：与传统单元测试配合使用
    en: 'Complementary to example-based: Works alongside traditional unit tests'
  - id: p8
    zh: 有状态测试：测试一连串操作
    en: 'Stateful testing: Testing sequences of operations'
confusables:
  - term: mutation-testing
    boundary:
      zh: 变异测试是故意改动源码，检查现有测试能否发现，而不是生成输入来验证属性
      en: Mutation Testing deliberately alters the source code to see whether existing tests catch it, rather than generating inputs to check properties.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Generative Testing
    lang: en
    src: semantic-anchors
  - text: QuickCheck-style Testing
    lang: en
    src: semantic-anchors
  - text: 属性测试
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 随机生成输入测试
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 自动造数据测试
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: QuickCheck 式测试
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: random input testing with invariants
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: test for all inputs
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Write property-based tests: state invariants that must hold for all inputs, use generators to produce test data automatically, and rely on shrinking to reduce any failure to its simplest case. Keep them alongside example-based unit tests.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 编写基于属性的测试（Property-Based Testing）：声明对所有输入都应成立的不变量，用生成器自动产生测试数据，并通过收缩把失败用例缩到最简，同时保留示例式单元测试。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - mutation-testing
    - testing-pyramid
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:property-based-testing
---

### Core concepts

- **Properties:** Invariants that should always hold
- **Generators:** Automatic test data creation
- **Shrinking:** Minimizing failing test cases to simplest form
- **Universal quantification:** Testing "for all inputs"
- **Specification testing:** Testing high-level properties, not examples
- **Edge case discovery:** Finds cases you didn't think of
- **Complementary to example-based:** Works alongside traditional unit tests
- **Stateful testing:** Testing sequences of operations
- **Model-based testing:** Compare implementation against simpler model
- **Key Tools:** QuickCheck (Haskell), Hypothesis (Python), fast-check (JavaScript), FsCheck (.NET)

### When to use

- Testing pure functions and algorithms
- Validating business rules and invariants
- Testing parsers and serializers
- Finding edge cases in complex logic
- Complementing example-based TDD

Keywords: property-based testing, QuickCheck, invariants, generative testing, Hypothesis
