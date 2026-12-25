---
id: mj-1ps15dd5
slug: pal-program-aided-language-models
name:
  zh: PAL（程序辅助语言模型）
  en: PAL (Program-Aided Language Models)
type: methodology
domains:
  - ai/prompting
definition:
  zh: 让大模型写代码，交给解释器运行来得出答案
  en: Has the model write a program as its reasoning steps, and lets an interpreter work out the answer.
checklist:
  - id: p1
    zh: 提示词包含若干“问题加代码解答”的示例
    en: Prompt includes a few exemplars pairing questions with code solutions
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 大模型输出 Python 代码片段作为推理过程
    en: The LLM outputs a Python code snippet as its reasoning
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 代码由 Python 解释器执行（如 exec）
    en: The code is executed by a Python interpreter (e.g. exec)
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 最终答案来自代码执行结果，而非模型文字
    en: The final answer comes from the execution result, not the model's text
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: PAL
    lang: en
    src: prompt-engineering-guide
  - text: 让模型写代码算答案
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 大模型调用解释器
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 代码辅助推理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 模型写Python再运行
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: LLM writes code to answer questions
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: code as reasoning with interpreter
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use PAL (Program-Aided Language Models): give a few question-to-Python exemplars, have the LLM output Python code as its reasoning, then execute it with an interpreter and return the result as the answer.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 PAL（程序辅助语言模型）：提供几个“问题到 Python 代码”的示例，让模型输出 Python 代码作为推理过程，再用解释器执行，并以执行结果作为答案。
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
  definition.en: ai-draft-claude-opus-5-6
  text: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: prompt-engineering-guide:techniques/pal
---

PAL has the model write a program as its intermediate steps and leaves the computing to an interpreter. The model reads the question and writes its steps as code; comments can carry the reasoning in words.

The answer is the result of running the program. Arithmetic, dates and counting, which language models often get wrong in prose, are left to the interpreter, so the answer is as right as the program is.
