---
id: mj-gqh6engq
slug: why-context-engineering
name:
  zh: 为什么需要上下文工程
  en: Why Context Engineering?
type: methodology
domains:
  - ai/agents
definition:
  zh: 精心设计提示词、指令和约束来引导智能体行为
  en: Deliberately designing and refining the prompts, instructions, tools and constraints an AI agent receives so it behaves as intended.
checklist:
  - id: p1
    zh: 有意设计提示词、指令和约束来引导智能体
    en: Prompts, instructions and constraints are written deliberately to steer the agent
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 找出智能体实际表现出的行为问题
    en: Observed behavioral issues in the agent are identified
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 针对问题反复修改上下文
    en: The context is revised iteratively to fix those issues
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 以是否达到预期结果来判断效果
    en: Success is judged by whether the desired outcome is achieved
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: active-prompt
    boundary:
      zh: 主动提示是挑选示例来改进思维链提示的具体方法，范围更窄
      en: Active-Prompt is a specific method for choosing exemplars for chain-of-thought prompting, much narrower in scope.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 给AI写好背景指令
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 调教智能体提示词
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 上下文设计
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: agent提示词优化
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: crafting agent prompts
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: tuning agent instructions
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply context engineering: deliberately write and refine the prompts, instructions, and constraints that guide the agent. Test the agent, note behavioral issues, and revise the context until it produces the desired outcome.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请运用上下文工程（Context Engineering）：有意识地编写并迭代引导智能体的提示词、指令和约束。先测试并记录行为问题，再修改上下文直到达到预期结果。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': prompt-engineering-guide
  definition.en: ai-draft-claude-opus-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: prompt-engineering-guide:agents/context-engineering
---

Context engineering involves carefully crafting and refining the prompts, instructions, and constraints that guide an AI agent's behavior to achieve desired outcomes.
