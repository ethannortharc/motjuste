---
id: mj-ydy9dmnx
slug: fermi-estimation
name:
  zh: 费米估算
  en: Fermi Estimation
type: methodology
domains:
  - thinking/problem-solving
definition:
  zh: 把未知量拆成几个可估的小量，快速估出数量级
  en: Estimate an unknown quantity by breaking it into smaller guessable parts and reasoning to the right order of magnitude.
checklist:
  - id: p1
    zh: 拆解：把未知量拆成一串可以各自有把握估计的小量
    en: 'Decomposition: Break an unknown quantity into a chain of smaller sub-quantities you can each estimate with some confidence'
  - id: p2
    zh: 数量级推理：按十的幂思考，目标是估对数量级而非精确值
    en: 'Order-of-magnitude reasoning: Reason in powers of ten; aim to land the right power of ten rather than an exact figure'
  - id: p3
    zh: 划定区间：为每个小量设定合理的上下界，取几何平均作为估计值
    en: 'Bracketing: For each sub-quantity, pick a plausible lower and upper bound, then take the geometric mean of the bounds as the estimate'
  - id: p4
    zh: 误差抵消：独立的高估与低估会互相抵消，多个粗略估计相乘常与真实值相差不到2到3倍
    en: 'Error cancellation: Independent over- and under-estimates tend to cancel, so the product of many rough guesses is often within a factor of 2-3 of the true value'
  - id: p5
    zh: 合理性检验：在追求精确前，先用估算判断某个说法、设计或数字是否靠谱
    en: 'Sanity check / sizing: Use the estimate to test whether a claim, design, or measured number is even plausible before investing in precision'
  - id: p6
    zh: 钢琴调音师问题：费米的经典例题，“芝加哥有多少钢琴调音师？”，由人口推出户数，乘以每户钢琴数和每年调音次数，再除以一位调音师一年能调的次数
    en: 'The piano-tuner problem: Fermi''s classic question, how many piano tuners there are in Chicago. From people to households, to pianos, to tunings a year, divided by the tunings one tuner can do in a year'
confusables:
  - term: first-principles-thinking
    boundary:
      zh: 第一性原理是回到基本事实重新推导，目的不是估算数量
      en: First Principles Thinking rebuilds reasoning from basic truths rather than estimating a quantity
    src: ai-draft-claude-sonnet-5-5
  - term: mece
    boundary:
      zh: MECE 是拆分时不重不漏的分类原则，不产出数值估计
      en: MECE is a no-overlap, no-gap grouping rule and does not itself produce a numeric estimate
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Order-of-Magnitude Estimation
    lang: en
    src: semantic-anchors
  - text: Back-of-the-Envelope Calculation
    lang: en
    src: semantic-anchors
  - text: Fermi Problem
    lang: en
    src: semantic-anchors
  - text: Guesstimation
    lang: en
    src: semantic-anchors
  - text: 费米问题
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 数量级估算
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 拍脑袋估算
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 粗略估算
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 餐巾纸计算
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: back-of-the-envelope estimate
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: order of magnitude guess
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: how many piano tuners problem
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use Fermi estimation: decompose the unknown into sub-quantities, give each a lower and upper bound, take the geometric mean, and multiply to an order-of-magnitude answer. Then sanity-check whether the result is plausible.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请使用费米估算（Fermi Estimation）：把未知量拆成子量，为每个设定上下界并取几何平均，再相乘得到数量级答案，最后检验结果是否合理。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - first-principles-thinking
    - mece
    - five-whys
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:fermi-estimation
---

### Core concepts

- **Decomposition:** Break an unknown quantity into a chain of smaller sub-quantities you can each estimate with some confidence
- **Order-of-magnitude reasoning:** Reason in powers of ten; aim to land the right power of ten rather than an exact figure
- **Bracketing:** For each sub-quantity, pick a plausible lower and upper bound, then take the geometric mean of the bounds as the estimate
- **Error cancellation:** Independent over- and under-estimates tend to cancel, so the product of many rough guesses is often within a factor of 2-3 of the true value
- **Sanity check / sizing:** Use the estimate to test whether a claim, design, or measured number is even plausible before investing in precision
- **The piano-tuner problem:** Fermi's classic teaching example — "How many piano tuners are there in Chicago?" — solved by going from population to households, to pianos, to tunings a year, and dividing by what one tuner manages in a year

### When to use

- Sizing a system before committing to detailed analysis (capacity, cost, traffic)
- Build-vs-buy and feasibility checks where exact numbers are unavailable
- Interview and whiteboard estimation problems
- Validating a surprising metric or vendor claim against rough physical limits
- Prompting an LLM to sanity-check a quantitative estimate by decomposing it and reasoning in powers of ten

### Key proponents

Enrico Fermi (estimated the Trinity-test yield by dropping paper scraps in the blast wave, landing within an order of magnitude); Lawrence Weinstein and John A. Adam ("Guesstimation: Solving the World's Problems on the Back of a Cocktail Napkin", Princeton University Press, 2008)

Keywords: estimation, order-of-magnitude, back-of-envelope, approximation, decomposition
