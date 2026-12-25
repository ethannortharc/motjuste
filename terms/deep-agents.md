---
id: mj-2fg9jncc
slug: deep-agents
name:
  zh: 深度智能体（Deep Agents）
  en: Deep Agents
type: methodology
domains:
  - ai/agents
definition:
  zh: 能规划、记忆并委派任务，处理长复杂问题的智能体
  en: Agents that plan ahead, keep memory and hand parts of the work to other agents, built for long tasks with many steps.
checklist:
  - id: p1
    zh: 在长任务前和过程中进行有策略的规划
    en: Plans strategically before and during a long task
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 跨步骤保留记忆
    en: Keeps memory across steps
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 智能地委派子任务
    en: Delegates sub-tasks intelligently
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 面向深度研究、智能体编程等长链多步问题
    en: Targets long, multi-step problems such as deep research or agentic coding
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 深度代理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 会规划的长任务智能体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 能委派子任务的智能体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 深度研究型智能体
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: long-horizon planning agent
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: agent that plans and delegates
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design this as a Deep Agent: it should plan strategically, keep memory across steps, and delegate sub-tasks to other agents, so it can handle long, multi-step problems like deep research or agentic coding.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 按深度智能体（Deep Agents）设计：能有策略地规划、跨步骤记忆并把子任务委派出去，以处理深度研究、智能体编程等长链多步问题。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': prompt-engineering-guide
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: prompt-engineering-guide:agents/deep-agents
---

Simple agents easily break down on long, multi-step problems (e.g., deep research or agentic coding).

We’re entering the era of "Deep Agents", systems that strategically plan, remember, and delegate intelligently for solving very complex problems.
