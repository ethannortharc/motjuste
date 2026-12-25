---
id: mj-qtdk4dj5
slug: self-consistency
name:
  zh: 自我一致性
  en: Self-Consistency
type: methodology
domains:
  - ai/prompting
definition:
  zh: 多次采样推理路径，取最一致的答案
  en: Samples several different reasoning paths from a language model and picks the answer that most of them agree on.
checklist:
  - id: p1
    zh: 使用少样本思维链提示
    en: Uses few-shot chain-of-thought prompting
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 对同一问题采样多条不同的推理路径
    en: Samples multiple diverse reasoning paths for the same question
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 以非零温度采样，而不是只取一次贪婪解码的答案
    en: Samples at a non-zero temperature instead of taking one greedy answer
    src: ai-draft-claude-opus-5-5
  - id: p4
    zh: 按最一致（多数）的结果选定最终答案
    en: Selects the final answer by the most consistent (majority) result
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: chain-of-thought
    boundary:
      zh: 思维链只生成一条推理路径，自我一致性在其基础上采样多条并投票
      en: Chain of Thought produces a single reasoning path; self-consistency samples several and votes.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 多次推理投票
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 多数表决答案
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 采样多条思路取多数
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 自洽性
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: majority vote over reasoning paths
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: sample many answers and pick most common
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use self-consistency: sample several diverse chain-of-thought reasoning paths for the same question, then choose the answer that appears most consistently (majority) instead of relying on one greedy output.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用自我一致性（Self-Consistency）：对同一问题采样多条不同的思维链推理路径，取出现最一致（多数）的答案，而不是依赖单次贪婪输出。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: methodology/math-word-problems
    prompt: 'Write Python code that uses an LLM to answer grade-school math word problems reliably. Approach: {{term}}. Reply with the code only.'
    output: code
    zh: 写 Python 代码，用 LLM 稳定地解小学数学应用题，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': prompt-engineering-guide
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: prompt-engineering-guide:techniques/consistency
---

Perhaps one of the more advanced techniques out there for prompt engineering is self-consistency. Proposed by Wang et al. (2022), self-consistency aims "to replace the naive greedy decoding used in chain-of-thought prompting". The idea is to sample multiple, diverse reasoning paths through few-shot CoT, and use the generations to select the most consistent answer. This helps to boost the performance of CoT prompting on tasks involving arithmetic and commonsense reasoning.
