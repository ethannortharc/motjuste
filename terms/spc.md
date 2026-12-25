---
id: mj-2av36ybe
slug: spc
name:
  zh: SPC（统计过程控制）
  en: SPC (Statistical Process Control)
type: methodology
domains:
  - data/statistics
definition:
  zh: 用统计方法持续监控过程波动，发现异常
  en: A method that uses statistical monitoring to tell normal random variation from assignable problems in a running process.
checklist:
  - id: p1
    zh: 过程监控：对运行中的过程做系统的统计监控
    en: 'Process monitoring: Systematic statistical monitoring of running processes'
  - id: p2
    zh: 普通原因变异：固有的随机波动，稳定且可预测
    en: 'Common Cause Variation: Inherent, random fluctuation — stable and predictable'
  - id: p3
    zh: 特殊原因变异：有可指认的原因，不稳定，可纠正
    en: 'Special Cause Variation: Assignable cause — unstable, correctable'
  - id: p4
    zh: 控制图：核心可视化工具
    en: 'Control Charts: Central visual tool'
  - id: p5
    zh: 检测规则：Nelson 规则、Western Electric 规则
    en: 'Detection rules: Nelson Rules, Western Electric Rules'
  - id: p6
    zh: 过程能力：Cp、Cpk（短期）与 Pp、Ppk（长期）指数
    en: 'Process Capability: Indices Cp, Cpk (short-term) and Pp, Ppk (long-term)'
  - id: p7
    zh: 受控：过程只有普通原因变异
    en: 'In-Control: Process exhibits only Common Cause Variation'
  - id: p8
    zh: 失控：检测到特殊原因，需要介入
    en: 'Out-of-Control: Special Cause detected — intervention required'
confusables:
  - term: control-chart-shewhart
    boundary:
      zh: 控制图只是SPC中的一种核心图表工具，而SPC是整套监控方法
      en: A control chart is one central tool within SPC, whereas SPC is the whole monitoring methodology
    src: ai-draft-claude-sonnet-5-5
  - term: dmaic
    boundary:
      zh: DMAIC是六西格玛的五阶段改进路线，SPC只用于其控制阶段
      en: DMAIC is a five-phase Six Sigma improvement roadmap; SPC tools mainly serve its Control phase
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Statistical Process Control
    lang: en
    src: semantic-anchors
  - text: 统计过程管控
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 用控制图监控质量
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 生产质量波动监控
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 过程稳定性监测
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: monitor process variation with control charts
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: statistical quality control
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: detect out-of-control processes
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply SPC (Statistical Process Control): monitor the process with control charts, separate common-cause from special-cause variation, apply detection rules, and report capability (Cp, Cpk, Pp, Ppk) and in-control or out-of-control status.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用统计过程控制（SPC, Statistical Process Control）：用控制图监控过程，区分普通原因与特殊原因变异，应用检测规则，并报告过程能力（Cp、Cpk、Pp、Ppk）及受控/失控状态。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - control-chart-shewhart
    - nelson-rules
    - dmaic
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:spc
---

### Core concepts

- **Process monitoring:** Systematic statistical monitoring of running processes
- **Common Cause Variation:** Inherent, random fluctuation — stable and predictable
- **Special Cause Variation:** Assignable cause — unstable, correctable
- **Control Charts:** Central visual tool
- **Detection rules:** Nelson Rules, Western Electric Rules
- **Process Capability:** Indices Cp, Cpk (short-term) and Pp, Ppk (long-term)
- **In-Control:** Process exhibits only Common Cause Variation
- **Out-of-Control:** Special Cause detected — intervention required
- **Continuous Improvement:** SPC as a foundation for ongoing process improvement
- **DMAIC Control Phase:** SPC tools secure improvements within Six Sigma

### When to use

- Monitoring manufacturing and business processes
- Quality management per ISO 9001, IATF 16949, Six Sigma
- Pharmaceutical Continuous Process Verification (CPV)
- Conceptual foundation for anomaly detection in IT systems
- When the question is: "Is my process stable, or has something changed?"

### Key proponents

Walter A. Shewhart (founder), W. Edwards Deming (dissemination), Western Electric Company

Keywords: SPC, statistical process control, control charts, Shewhart, quality, variation
