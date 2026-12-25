---
id: mj-bjyk62kb
slug: mutation-testing
name:
  zh: 变异测试
  en: Mutation Testing
type: methodology
domains:
  - engineering/testing
definition:
  zh: 故意往代码里改出小错误，看测试能否发现
  en: Evaluates the quality of a test suite by making small deliberate changes to the code and checking that the tests fail.
checklist:
  - id: p1
    zh: 测试质量评估：评估测试发现缺陷的能力
    en: 'Test quality assessment: Evaluate how effective tests are at detecting bugs'
  - id: p2
    zh: 代码变异：故意在源码中引入细小的语法改动（变异体）
    en: 'Code mutations: Deliberately introduce small, syntactic changes (mutants) into source code'
  - id: p3
    zh: 变异算子：生成变异体的规则（如把 > 改成 >=、翻转布尔值、删除语句）
    en: 'Mutation operators: Rules for creating mutants (e.g., change > to >=, flip boolean, remove statement)'
  - id: p4
    zh: 被杀死的变异体：被失败的测试捕获（好）
    en: 'Killed mutants: Mutations caught by failing tests (good)'
  - id: p5
    zh: 存活的变异体：未被测试发现（说明测试薄弱）
    en: 'Survived mutants: Mutations not detected by tests (indicates test weakness)'
  - id: p6
    zh: 等价变异体：不改变程序行为的变异（误报）
    en: 'Equivalent mutants: Mutations that don''t change program behavior (false positives)'
  - id: p7
    zh: 变异得分：被杀死变异体的百分比：(killed / (total - equivalent)) × 100%
    en: 'Mutation score: Percentage of killed mutants: (killed / (total - equivalent)) × 100%'
  - id: p8
    zh: 一阶变异：每个变异体只含一处原子改动
    en: 'First-order mutations: Single atomic change per mutant'
confusables:
  - term: property-based-testing
    boundary:
      zh: 基于属性的测试是随机生成输入来验证性质，不是改动源码来检验测试
      en: Property-based testing generates random inputs to check properties; it doesn't alter source code to evaluate tests.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Mutation Analysis
    lang: en
    src: semantic-anchors
  - text: Fault-Based Testing
    lang: en
    src: semantic-anchors
  - text: 改代码测测试
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 变异分析
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 给代码植入bug测试
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 测试的测试
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: inject bugs to test tests
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: mutant testing
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply mutation testing: introduce small syntactic mutants into the source using mutation operators, run the tests, and report killed versus survived mutants. Exclude equivalent mutants and compute the mutation score.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请进行变异测试（Mutation Testing）：用变异算子在源码中引入小改动生成变异体，运行测试并报告被杀死与存活的变异体。排除等价变异体后计算变异得分。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - property-based-testing
    - testing-pyramid
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:mutation-testing
---

### Core concepts

- **Test quality assessment:** Evaluate how effective tests are at detecting bugs
- **Code mutations:** Deliberately introduce small, syntactic changes (mutants) into source code
- **Mutation operators:** Rules for creating mutants (e.g., change > to >=, flip boolean, remove statement)
- **Killed mutants:** Mutations caught by failing tests (good)
- **Survived mutants:** Mutations not detected by tests (indicates test weakness)
- **Equivalent mutants:** Mutations that don't change program behavior (false positives)
- **Mutation score:** Percentage of killed mutants: (killed / (total - equivalent)) × 100%
- **First-order mutations:** Single atomic change per mutant
- **Higher-order mutations:** Multiple changes combined
- **Weak mutation:** Test only needs to create different internal state
- **Strong mutation:** Test must produce different final output
- **Test adequacy criterion:** "Are tests good enough?" not just "Is coverage high enough?"

### When to use

- Evaluating test suite quality beyond coverage metrics
- Identifying gaps in test assertions
- Critical systems requiring high test confidence
- Complementing code coverage as a quality metric
- Refactoring legacy code with existing tests
- Teaching effective testing practices
- Continuous improvement of test effectiveness

### Key proponents

Richard Lipton (theoretical foundation, 1971), Richard DeMillo, Timothy Budd

Keywords: mutation testing, test quality, fault injection, test effectiveness, coverage
