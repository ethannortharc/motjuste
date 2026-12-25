---
id: mj-jssda26x
slug: automatic-prompt-engineer-ape
name:
  zh: 自动提示工程师（APE）
  en: Automatic Prompt Engineer (APE)
type: methodology
domains:
  - ai/prompting
definition:
  zh: 让大模型自动生成并筛选最佳指令的方法
  en: Has a language model write many candidate instructions for a task, tries them out, and keeps the one that scores best.
checklist:
  - id: p1
    zh: 大模型根据输出示例生成候选指令
    en: An LLM generates candidate instructions from output demonstrations
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 用目标模型执行候选指令
    en: Candidates are executed with a target model
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 为每个候选计算评估分数
    en: Evaluation scores are computed for each candidate
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 选出得分最高的指令
    en: The best-scoring instruction is selected
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: active-prompt
    boundary:
      zh: 主动提示是挑选不确定性高的问题来标注思维链示例，而不是生成指令
      en: Active-Prompt selects uncertain questions to annotate with CoT exemplars rather than generating instructions.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: APE
    lang: en
    src: prompt-engineering-guide
  - text: 自动写提示词
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 让AI自己优化提示词
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 自动提示优化
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 提示词自动搜索
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: LLM writes its own prompts
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: automatic prompt optimization
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply Automatic Prompt Engineer (APE): have an LLM generate candidate instructions from output demonstrations, run them on a target model, and pick the one with the best evaluation score.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用自动提示工程师（APE）：让大模型根据输出示例生成候选指令，用目标模型执行，并按评估分数选出最佳指令。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': prompt-engineering-guide
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: prompt-engineering-guide:techniques/ape
---

The first step involves a large language model (as an inference model) that is given output demonstrations to generate instruction candidates for a task. These candidate solutions will guide the search procedure. The instructions are executed using a target model, and then the most appropriate instruction is selected based on computed evaluation scores.

APE discovers a better zero-shot CoT prompt than the human engineered "Let's think step by step" prompt (Kojima et al., 2022).

The prompt "Let's work this out in a step by step way to be sure we have the right answer." elicits chain-of-thought reasoning and improves performance on the MultiArith and GSM8K benchmarks.
