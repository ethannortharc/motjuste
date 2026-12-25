---
id: mj-xftnxyt9
slug: chain-of-thought
name:
  zh: 思维链（CoT）
  en: Chain of Thought (CoT)
type: methodology
domains:
  - thinking/problem-solving
  - ai/prompting
definition:
  zh: 让模型先一步步推理再给出最终答案的提示技巧
  en: A prompting technique that has a language model work through intermediate reasoning steps before it states its final answer.
checklist:
  - id: p1
    zh: 逐步推理：在得出结论前明确写出中间推理步骤
    en: 'Step-by-Step Reasoning: Explicitly show intermediate reasoning steps before reaching a conclusion'
  - id: p2
    zh: 推理透明：展示思考过程，而不只是最终答案
    en: 'Reasoning Transparency: Make the thought process visible, not just the final answer'
  - id: p3
    zh: 中间表示：把复杂问题拆成更小、可处理的步骤
    en: 'Intermediate Representations: Break complex problems into smaller, manageable steps'
  - id: p4
    zh: 减少错误：暴露推理过程便于中途发现逻辑错误
    en: 'Error Reduction: Exposing reasoning allows detection of logical errors mid-process'
  - id: p5
    zh: 复杂任务分解：处理无法一步到位的多步问题
    en: 'Complex Task Decomposition: Handle multi-step problems that cannot be solved in one jump'
  - id: p6
    zh: 零样本思维链：用“让我们一步步思考”之类的简单提示触发
    en: 'Zero-Shot CoT: Simple prompt like "Let''s think step by step" to trigger CoT behavior'
  - id: p7
    zh: 少样本思维链：提供带推理过程的示例来引导模型
    en: 'Few-Shot CoT: Provide examples with reasoning chains to guide the model'
  - id: p8
    zh: 自洽性：生成多条推理路径，选出最一致的答案
    en: 'Self-Consistency: Generate multiple reasoning paths and select most consistent answer'
confusables:
  - term: tree-of-thoughts-tot
    boundary:
      zh: 思维树会同时探索多条分支并可回溯，而不是一条线性推理链
      en: Tree of Thoughts explores multiple branches and can backtrack, instead of following one linear reasoning chain
    src: ai-draft-claude-sonnet-5-5
  - term: react-prompting
    boundary:
      zh: ReAct 把推理与调用工具等行动交替进行，而不只是在内部推理
      en: ReAct interleaves reasoning with actions such as tool calls, rather than reasoning alone
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Chain of Thought Prompting
    lang: en
    src: semantic-anchors
  - text: CoT
    lang: en
    src: prompt-engineering-guide
  - text: 让AI一步步想
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 分步推理提示
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 先想后答
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 逐步思考提示词
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 推理链
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: think step by step prompt
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: step-by-step reasoning prompt
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use Chain of Thought (CoT): reason step by step, write out each intermediate step, and only then state the final answer. Check each step for logical errors before concluding.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用思维链（Chain of Thought, CoT）：一步步推理，写出每个中间步骤，最后再给出答案，并在得出结论前检查每一步是否有逻辑错误。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - first-principles-thinking
    - feynman-technique
    - fermi-estimation
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:chain-of-thought
---

Chain of Thought (CoT) is a prompting technique for large language models that asks the model to reason step by step before stating a final answer. Making the intermediate steps explicit improves accuracy on multi-step arithmetic, logic, and reasoning tasks compared with answering directly.

### Core concepts

- **Step-by-Step Reasoning:** Explicitly show intermediate reasoning steps before reaching a conclusion
- **Reasoning Transparency:** Make the thought process visible, not just the final answer
- **Intermediate Representations:** Break complex problems into smaller, manageable steps
- **Error Reduction:** Exposing reasoning allows detection of logical errors mid-process
- **Complex Task Decomposition:** Handle multi-step problems that cannot be solved in one jump
- **Zero-Shot CoT:** Simple prompt like "Let's think step by step" to trigger CoT behavior
- **Few-Shot CoT:** Provide examples with reasoning chains to guide the model
- **Self-Consistency:** Generate multiple reasoning paths and select most consistent answer

### When to use

- Complex reasoning problems (multi-step math, logic puzzles)
- When you need to verify the reasoning process, not just the answer
- Debugging incorrect LLM outputs by seeing where reasoning went wrong
- Teaching or explaining complex topics where steps matter
- Problems requiring planning or strategy
- Any task where intermediate steps provide value

### With other methods

- Tree of Thoughts (ToT): Extension allowing branching and backtracking
- Self-Consistency: Sample multiple reasoning paths
- Least-to-Most Prompting: Build up from simple to complex

### Criticism and later changes

- The core finding (Wei et al., NeurIPS 2022) stands, but its practical relevance depends on the model: reasoning models (late 2024 onward) internalise chain-of-thought during training — OpenAI's own docs now advise against "think step by step" prompts for those models
- Treat CoT output as a useful but unreliable window into model reasoning: Turpin et al., "Language Models Don't Always Say What They Think" (2023) and Anthropic's 2025 follow-up show stated reasoning can be unfaithful to the actual decision factors — not a safety or audit guarantee

### Key proponents

Wei et al. (Google Research, 2022), "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models"

Keywords: chain of thought, CoT, reasoning, step-by-step, prompting, LLM reasoning

---

*From [Prompt Engineering Guide (DAIR.AI)](https://www.promptingguide.ai/) (MIT)*

Introduced in Wei et al. (2022), chain-of-thought (CoT) prompting enables complex reasoning capabilities through intermediate reasoning steps. You can combine it with few-shot prompting to get better results on more complex tasks that require reasoning before responding.

Keep in mind that the authors claim that this is an emergent ability that arises with sufficiently large language models.

One recent idea that came out more recently is the idea of zero-shot CoT (Kojima et al. 2022) that essentially involves adding "Let's think step by step" to the original prompt.
