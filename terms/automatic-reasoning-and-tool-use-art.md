---
id: mj-3ax4y6bb
slug: automatic-reasoning-and-tool-use-art
name:
  zh: 自动推理并使用工具 (ART)
  en: Automatic Reasoning and Tool-use (ART)
type: methodology
domains:
  - ai/prompting
definition:
  zh: 冻结大模型自动生成推理步骤并调用工具的框架
  en: Breaks a new task into steps by following worked examples from a library, and pauses the model to call a tool wherever a step needs one.
checklist:
  - id: p1
    zh: 冻结的大模型把中间推理步骤生成为程序
    en: A frozen LLM generates intermediate reasoning steps as a program
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 借助示例拆解任务，对新任务零样本执行
    en: Task is decomposed using demonstrations, zero-shot on new tasks
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 在合适的步骤调用工具
    en: Tools are used at appropriate points in the reasoning
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 可通过更新任务库和工具库来修正或添加工具
    en: Humans can fix steps or add tools by updating task and tool libraries
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: react-prompting
    boundary:
      zh: ReAct 让推理与行动交替进行，ART 则自动生成推理程序并依赖任务与工具库
      en: ReAct interleaves reasoning and actions; ART auto-generates a reasoning program using task and tool libraries.
    src: ai-draft-claude-sonnet-5-5
  - term: chain-of-thought
    boundary:
      zh: 思维链只引导逐步推理，不涉及工具调用
      en: Chain of Thought only elicits step-by-step reasoning, without tool use.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: ART
    lang: en
    src: prompt-engineering-guide
  - text: 自动思维链加工具
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 模型自动拆任务并调工具
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 推理与工具交替使用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: automatic CoT with tool use
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: LLM generates reasoning program with tools
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use Automatic Reasoning and Tool-use (ART): have a frozen LLM decompose a new task into reasoning steps as a program, calling tools from a tool library where appropriate, zero-shot.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用自动推理并使用工具（ART）：让冻结的大模型把新任务拆成程序化的推理步骤，并在合适处调用工具库中的工具，零样本完成。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': prompt-engineering-guide
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: prompt-engineering-guide:techniques/art
---

Combining CoT prompting and tools in an interleaved manner has shown to be a strong and robust approach to address many tasks with LLMs. These approaches typically require hand-crafting task-specific demonstrations and carefully scripted interleaving of model generations with tool use. Paranjape et al., (2023) propose a new framework that uses a frozen LLM to automatically generate intermediate reasoning steps as a program.

ART encourages the model to generalize from demonstrations to decompose a new task and use tools in appropriate places, in a zero-shot fashion. In addition, ART is extensible as it also enables humans to fix mistakes in the reasoning steps or add new tools by simply updating the task and tool libraries.

ART substantially improves over few-shot prompting and automatic CoT on unseen tasks in the BigBench and MMLU benchmarks, and exceeds performance of hand-crafted CoT prompts when human feedback is incorporated.
