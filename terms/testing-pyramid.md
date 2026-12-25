---
id: mj-9qbmq65s
slug: testing-pyramid
name:
  zh: 测试金字塔
  en: Testing Pyramid
type: methodology
domains:
  - engineering/testing
definition:
  zh: 单元测试多、端到端测试少的分层测试策略
  en: A testing strategy with many fast unit tests at the base and progressively fewer, slower end-to-end tests at the top.
checklist:
  - id: p1
    zh: 测试分层：底层为单元测试，中层为服务/集成测试，顶层为UI/端到端测试
    en: 'Tests are arranged in layers: unit at the base, service/integration in the middle, UI/end-to-end at the top'
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 越往上数量越少：单元测试多，端到端测试少
    en: 'Test count shrinks going up: many unit tests, few end-to-end tests'
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 越低层越快、越便宜、越隔离；越高层越慢、越昂贵
    en: Lower layers are faster, cheaper and more isolated; higher layers are slower and costlier
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 每种行为在能发现它的最低层测试，而非经由UI
    en: Each behavior is tested at the lowest layer that can catch it, not through the UI
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 倒置形态(冰淇淋筒)被视为反模式
    en: The inverted shape (ice cream cone) is treated as the anti-pattern
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: pyramid-principle
    boundary:
      zh: 金字塔原理是先说结论再展开论据的表达结构，与测试无关
      en: The Pyramid Principle structures communication conclusion-first and has nothing to do with testing.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Testing Pyramid according to Mike Cohn
    lang: en
    src: semantic-anchors
  - text: 测试分层比例
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 单元测试多UI测试少
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 自动化测试金字塔
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Mike Cohn测试金字塔
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: unit tests at the bottom, E2E at the top
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: test automation pyramid
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply the Testing Pyramid: write many fast, cheap unit tests, fewer integration tests, and only a few slow E2E tests. Avoid the ice cream cone anti-pattern, and test at the lowest level that gives confidence.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 按测试金字塔（Testing Pyramid）设计测试：大量快速廉价的单元测试，较少的集成测试，极少的慢速端到端测试。避免“冰淇淋蛋筒”反模式，在能提供足够信心的最低层级做测试。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - tdd-london-school
    - tdd-chicago-school
    - mutation-testing
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:testing-pyramid
---

### Core concepts

- **Three layers:** Many unit tests at the base, fewer service or integration tests in the middle, few end-to-end tests at the top
- **Proportional distribution:** More unit tests, fewer E2E tests
- **Cost and speed:** Unit tests cheap and fast, E2E tests expensive and slow
- **Feedback loops:** Faster feedback from lower levels
- **Anti-pattern: Ice cream cone:** Too many E2E tests, too few unit tests
- **Test at the right level:** Don't test through UI what can be tested in isolation
- **Confidence gradient:** Balance confidence with execution speed
- **Key Proponent:** Mike Cohn ("Succeeding with Agile", 2009)

### When to use

- Planning test strategy for projects
- Balancing test types in CI/CD pipelines
- Evaluating existing test suites
- Guiding team testing practices

### Criticism and later changes

- Kent C. Dodds, "Write tests. Not too many. Mostly integration." (2019) — proposes the *Testing Trophy*: integration tests give the best confidence per cost, so the pyramid's unit-heavy base optimises for the wrong metric
- Spotify Engineering, "Testing of Microservices" (2018) — proposes the *honeycomb* shape for microservices: unit-heavy suites couple tests to implementation details and break under refactoring
- The layer boundaries blur in modern stacks — fast in-memory "integration" tests undermine the pyramid's core assumption that higher-level tests are necessarily slow and expensive

Keywords: testing pyramid, unit tests, integration tests, e2e, test strategy, Mike Cohn
