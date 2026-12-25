---
id: mj-t8e24dyg
slug: feature-toggle-pattern
name:
  zh: 功能开关（Feature Toggle）
  en: Feature Toggle
type: code-pattern
domains:
  - engineering/patterns/behavioral
definition:
  zh: 用开关在运行时打开或关闭功能，无需重新发布代码
  en: Turns features of an application on or off while it runs, without deploying new code.
checklist:
  - id: p1
    zh: 代码中用条件判断，由开关值控制功能是否生效
    en: A conditional check in code gates the feature behind a toggle value
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 开关状态可在运行时修改，无需重新部署
    en: Toggle state can be changed at runtime without redeploying
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 开关配置存放在代码之外，如配置文件、数据库或开关服务
    en: Toggle configuration is stored outside the code (config, database or flag service)
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 可以只对特定用户或用户组开启功能
    en: Features can be enabled for specific users or groups
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 出问题的功能可以快速关闭，起到回滚作用
    en: A problematic feature can be switched off quickly as a rollback
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: strategy-pattern
    boundary:
      zh: 策略模式是在多种可互换算法中选一种，而不是开关某个功能
      en: Strategy pattern picks among interchangeable algorithms rather than switching a feature on or off
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Feature Toggle pattern
    lang: en
    src: java-design-patterns
  - text: Feature Flag
    lang: en
    src: java-design-patterns
  - text: Feature Switch
    lang: en
    src: java-design-patterns
  - text: 功能开关
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 特性开关
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 灰度开关
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 功能旗标
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 上线前先藏起来的开关
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: turn features on and off without deploying
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Implement this using the Feature Toggle pattern: gate the new feature behind a flag read from external configuration, so it can be enabled or disabled at runtime, per user or group, without redeploying.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请使用功能开关（Feature Toggle）模式：用从外部配置读取的开关控制新功能，使其无需重新部署即可在运行时开启或关闭，并可按用户或用户组生效。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - strategy-pattern
    - observer-pattern
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': java-design-patterns
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: java-design-patterns:feature-toggle
---

To enable or disable features in a software application dynamically without deploying new code.

### In plain words

The Feature Toggle design pattern allows developers to introduce new features gradually instead of deploying them all at once, facilitating better dynamic feature management.

### When to use

- Dynamic feature management to different users and groups.
- Rolling out a new feature incrementally.
- Switching between development and production environments.
- Quickly disable problematic features
- External management of feature deployment
- Ability to maintain multiple version releases of a feature
- 'Hidden' deployment, releasing a feature in code for designated testing but not publicly making it available

### Trade-offs

- Facilitates A/B testing and canary releases.
- Allows for quicker rollback and minimal risk deployments.
- Enables conditional feature execution without redeploying the application.
- Code complexity is increased.
- Testing of multiple states is harder and more time-consuming.
- Potential for technical debt if toggles remain in the code longer than necessary.
- Risk of toggle misconfiguration leading to unexpected behavior.

Keywords: Decoupling, Extensibility, Feature management, Scalability
