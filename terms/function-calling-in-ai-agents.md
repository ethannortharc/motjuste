---
id: mj-gp1yt5gg
slug: function-calling-in-ai-agents
name:
  zh: 函数调用（Function Calling）
  en: Function Calling in AI Agents
type: methodology
domains:
  - ai/agents
definition:
  zh: 大模型生成参数，调用外部函数或API获取信息
  en: Lets a model ask for an outside function or API with structured arguments, and use what comes back in its answer.
checklist:
  - id: p1
    zh: 大模型自行判断问题是否需要调用外部函数
    en: The LLM decides on its own when a query needs an external function
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 大模型生成带正确函数名和参数的调用
    en: The LLM generates a function call with the correct name and parameters
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 实际执行外部工具、API或知识库查询
    en: An external tool, API or knowledge base is actually executed
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 结果返回给大模型，用来生成最终回答
    en: The result is returned to the LLM to form the final answer
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 工具调用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 让AI调用API
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 大模型调接口
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: AI调用外部工具
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: tool calling
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: LLM calls APIs
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: AI using external tools
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use function calling (tool calling): let the LLM decide when a query needs an external tool, generate a call with the correct function name and parameters, run it, and feed the result back to produce the final answer.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用函数调用（Function Calling，即工具调用）：由大模型判断何时需要外部工具，生成带正确函数名和参数的调用，执行后把结果回传给模型生成最终回答。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: methodology/support-assistant
    prompt: 'Write Python code for a customer-support assistant that answers questions about order status using an LLM and the company''s orders API. Under 100 lines. Approach: {{term}}. Reply with the code only.'
    output: code
    zh: 用 LLM 和公司订单 API 写一个回答订单状态问题的客服助手（Python，100 行以内），做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': prompt-engineering-guide
  definition.en: ai-draft-claude-opus-5-6
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: prompt-engineering-guide:agents/function-calling
---

Function calling (also known as tool calling) is one of the core capabilities that powers modern LLM-based agents. Understanding how function calling works behind the scenes is essential for building effective AI agents and debugging them when things go wrong.

At its core, function calling enables LLMs to interact with external tools, APIs, and knowledge bases. When an LLM receives a query that requires information or actions beyond its training data, it can decide to call an external function to retrieve that information or perform that action.

Consider a simple example: if you ask an AI agent "What is the weather in Paris?", the LLM alone cannot answer this question accurately since it doesn't have access to real-time weather data. However, with function calling, the LLM can recognize that it needs to call a weather API, generate the appropriate function call with the correct parameters (in this case, the city "Paris"), and then use the returned data to formulate a response.

This capability is what transforms a basic LLM from a text generator into a powerful agent that can interact with the real world.
