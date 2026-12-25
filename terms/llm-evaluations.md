---
id: mj-retp1pw1
slug: llm-evaluations
name:
  zh: LLM 评测（大模型评估）
  en: LLM-Evaluations
type: methodology
domains:
  - engineering/testing
definition:
  zh: 用基准、指标和人工来衡量大语言模型能力的方法
  en: A methodology for measuring large language model quality using benchmarks, metrics, and human or automated judgment.
checklist:
  - id: p1
    zh: 基准测试集：用于比较大模型能力的标准化数据集和任务，如 MMLU、HellaSwag、HumanEval、BIG-Bench、GSM8K
    en: 'Benchmark suites: standard data sets and tasks for comparing models, such as MMLU, HellaSwag, HumanEval, BIG-Bench and GSM8K'
  - id: p2
    zh: 评估指标：衡量模型质量的量化指标，如困惑度、准确率、BLEU、ROUGE、F1、pass@k、精确匹配、校准度
    en: 'Evaluation Metrics: Quantitative measures of model quality — perplexity, accuracy, BLEU, ROUGE, F1, pass@k (code generation), exact match, calibration'
  - id: p3
    zh: 自动评估与人工评估：自动打分快且可扩展，人工判断细致但昂贵；也有 LLM-as-judge 等混合方式
    en: 'Automatic vs. Human Evaluation: Automated scoring via metrics or reference outputs (fast, scalable) vs. human judgment (nuanced, expensive); hybrid approaches such as LLM-as-judge'
  - id: p4
    zh: HELM（语言模型整体评估）：斯坦福框架，同时跨多种场景和指标评估模型，以呈现准确性、鲁棒性、公平性等之间的权衡
    en: 'HELM (Holistic Evaluation of Language Models): a Stanford framework that measures many scenarios and metrics at once, to show the trade-offs between accuracy, robustness, fairness and others'
  - id: p5
    zh: Chatbot Arena / Elo 评分：两个模型回答同一提示，由人选出更好的答案，据此生成 Elo 式排名
    en: 'Chatbot Arena / Elo Rating: Human preference-based evaluation where two models respond to the same prompt and humans choose the better answer; produces Elo-style rankings'
  - id: p6
    zh: Open LLM Leaderboard：Hugging Face / EleutherAI 托管的开源模型榜单，基于标准基准，可复现地比较
    en: 'Open LLM Leaderboard: Hugging Face / EleutherAI hosted ranking of open-source models across standardized benchmarks enabling reproducible comparisons'
  - id: p7
    zh: 红队测试与安全评估：系统性地对抗探测有害输出、越狱和失效模式，是上线前的必要步骤
    en: 'Red-Teaming & Safety Evaluation: Systematic adversarial probing for harmful outputs, jailbreaks, and failure modes; a required step before production deployment'
  - id: p8
    zh: 数据污染与过拟合：训练数据混入基准测试集会虚高成绩，可用留出或动态基准来缓解
    en: 'Contamination & Overfitting: Risk that a model''s training data includes benchmark test sets, inflating apparent performance; mitigated by held-out or dynamic benchmarks'
confusables:
  - term: goodharts-law
    boundary:
      zh: Goodhart 定律说指标一旦成为目标就会失真，是评测中的风险，而非评测方法
      en: Goodhart's Law says a measure turned into a target stops being reliable; it is a risk in evaluation, not an evaluation method.
    src: ai-draft-claude-sonnet-5-5
  - term: sota
    boundary:
      zh: SOTA 指在某基准上当前最好的成绩或模型，而非评测本身
      en: SOTA is the best current result on a benchmark, not the act of evaluating.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Large Language Model Evaluations
    lang: en
    src: semantic-anchors
  - text: LLM Benchmarking
    lang: en
    src: semantic-anchors
  - text: LLM Assessment
    lang: en
    src: semantic-anchors
  - text: Foundation Model Evaluation
    lang: en
    src: semantic-anchors
  - text: 大模型跑分
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 模型打分
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 大模型测评
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 给AI模型打分
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: how to test an LLM
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: LLM benchmark scoring
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: grading language models
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Design an LLM evaluation (LLM-Evaluations) using standardized benchmark suites and quantitative metrics, combining automatic scoring (e.g. LLM-as-judge) with human review. Include safety red-teaming and guard against benchmark contamination.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 设计大模型评测（LLM-Evaluations）：使用标准基准集和量化指标，结合自动打分（如 LLM-as-judge）与人工评审，并加入安全红队测试，防范基准数据污染。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - chain-of-thought
    - sota
    - mutation-testing
tasks:
  - id: methodology/replace-chatbot-model
    prompt: 'A team wants to replace the LLM behind its customer-support chatbot. Write their plan for deciding whether the new model is better. Approach: {{term}}.'
    output: outline
    zh: 一个团队想更换客服机器人背后的大模型，写出判断新模型是否更好的计划，方法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:llm-evaluations
---

### Core concepts

- **Benchmark Suites:** Standardized datasets and tasks used to compare LLM capabilities — MMLU (Massive Multitask Language Understanding), HellaSwag, HumanEval, BIG-Bench, GSM8K, TruthfulQA, ARC
- **Evaluation Metrics:** Quantitative measures of model quality — perplexity, accuracy, BLEU, ROUGE, F1, pass@k (code generation), exact match, calibration
- **Automatic vs. Human Evaluation:** Automated scoring via metrics or reference outputs (fast, scalable) vs. human judgment (nuanced, expensive); hybrid approaches such as LLM-as-judge
- **HELM (Holistic Evaluation of Language Models):** Stanford framework evaluating models across multiple scenarios and metrics simultaneously to surface trade-offs across accuracy, robustness, fairness, and efficiency
- **Chatbot Arena / Elo Rating:** Human preference-based evaluation where two models respond to the same prompt and humans choose the better answer; produces Elo-style rankings
- **Open LLM Leaderboard:** Hugging Face / EleutherAI hosted ranking of open-source models across standardized benchmarks enabling reproducible comparisons
- **Red-Teaming & Safety Evaluation:** Systematic adversarial probing for harmful outputs, jailbreaks, and failure modes; a required step before production deployment
- **Contamination & Overfitting:** Risk that a model's training data includes benchmark test sets, inflating apparent performance; mitigated by held-out or dynamic benchmarks
- **Task-Specific vs. General Evaluation:** Targeted evaluation for a specific use case (e.g., code, summarization, RAG retrieval) vs. broad capability assessment across diverse domains

### When to use

- Selecting a foundation model for a specific application domain
- Comparing fine-tuned model versions during iterative training
- Validating that a model meets quality, safety, and fairness requirements before deployment
- Reproducing or challenging published model capability claims
- Establishing regression baselines when updating a deployed model
- Communicating model strengths and limitations to non-technical stakeholders

### Criticism and later changes

- Never trust a model's memorised benchmark numbers or "current leading benchmark" claims: point it at living sources — lm-evaluation-harness and HELM — and date every score you quote

### Key proponents

Percy Liang et al. (Stanford, "Holistic Evaluation of Language Models"), EleutherAI ("Language Model Evaluation Harness"), LMSYS ("Chatbot Arena: Benchmarking LLMs in the Wild")

Keywords: llm, evaluation, benchmarks, metrics, leaderboard, nlp, ai
