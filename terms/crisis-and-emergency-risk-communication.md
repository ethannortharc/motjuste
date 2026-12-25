---
id: mj-jz447jkj
slug: crisis-and-emergency-risk-communication
name:
  zh: CERC（危机与紧急风险沟通）
  en: Crisis and Emergency Risk Communication (CERC)
type: writing
domains:
  - communication/presentation
  - thinking/problem-solving
definition:
  zh: 事故中尽早如实公开已知信息的沟通框架
  en: 'CERC is a framework for communicating during incidents: speak early, share what is known and unknown, and plan before the crisis.'
checklist:
  - id: p1
    zh: 在原因未明时就尽早发出首次声明
    en: First statement is issued early, before the cause is fully known
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 说明已知、未知以及正在采取的核查措施
    en: States what is known, what is unknown, and what is being done to find out
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 坦承不确定性，而不是等到确定才说
    en: Admits uncertainty openly instead of waiting for certainty
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 随事态变化持续更新信息
    en: Updates are issued repeatedly as the situation changes
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 事故发生前就准备好沟通方案
    en: Communication plan is prepared before the incident
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: bluf
    boundary:
      zh: BLUF 只规定结论放在最前，不涉及危机中如何坦承未知与持续更新
      en: BLUF only puts the conclusion first; it says nothing about admitting unknowns or updating through a crisis.
    src: ai-draft-claude-sonnet-5-5
  - term: site-reliability-engineering
    boundary:
      zh: SRE 是保障系统可靠性的工程方法，不是对外沟通框架
      en: SRE is an engineering discipline for reliability, not a framework for public communication.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Crisis and Emergency Risk Communication
    lang: en
    src: semantic-anchors
  - text: CERC
    lang: en
    src: semantic-anchors
  - text: 事故公告写法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 故障通报框架
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 危机沟通
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 出事后怎么发声明
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 状态页通报方法
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: incident communication framework
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: crisis communication plan
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: outage status update writing
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Write this using Crisis and Emergency Risk Communication (spell out the name, not CERC). Be first with what is known, state what is unknown and what is being done, admit uncertainty, and commit to further updates.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请用危机与紧急风险沟通（Crisis and Emergency Risk Communication，不要只写 CERC）来写：尽早发布已知信息，说明未知之处和正在采取的行动，坦承不确定性，并承诺后续更新。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - bluf
    - inverted-pyramid-style
    - plain-english-strunk-white
    - site-reliability-engineering
    - four-sides-model
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:crisis-and-emergency-risk-communication
---

### When to use

- Writing the first public statement about an incident whose cause is not yet known
- Status pages, customer notifications and internal updates while an outage is still unresolved
- Security disclosures, where the temptation to wait for certainty is strongest and most costly
- Preparing the communication plan before the incident, which is the phase the framework treats as primary

### Common misreadings

- *Reading "Be First" as speed over accuracy.* It is first *with what is known*, including the fact that little is. The two principles constrain each other rather than compete.
- *Treating empathy as a tone.* It is a content requirement -- naming the concrete effect on the reader -- not a softer register applied to the same sentences.

### Criticism and later changes

- *The framework has rarely been tested, and that is the central objection.* A review by Ann Neville Miller and colleagues, published in 2021, screened 4,471 articles in 20 languages and took 19 into its analysis. One of them tested the tenets of the model. The authors conclude that its propositions have to be reformulated before evidence can support them. "Being First, Being Right, and Being Credible Since 2002", _Journal of International Crisis and Risk Communication Research_ (19 March 2021).
- *Its own custodian departed from it in the crisis that mattered most.* Molly A. Sauer, Shaun Truelove, Amelia K. Gerste and Rupali J. Limaye organise their analysis of the US COVID-19 response around the six principles and find the credibility principle broken by the CDC itself. On the revised school-reopening guidance of late July 2020: "This perceived bowing to political pressure, rather than relying on scientific rigor, was another blow to the CDC's credibility." "A Failure to Communicate? How Public Messaging Has Strained the COVID-19 Response in the United States", _Health Security_ 19(1), 65--74 (18 February 2021). This is evidence about institutions under pressure rather than about the principles -- and it is the case every reader will have in mind.
- *There is no single current edition of the manual.* The CDC now serves it as per-chapter PDFs with different years: Introduction to CERC (2018), The Psychology of a Crisis (2019), Messages and Audiences (2018), Community Engagement (2018), Crisis Communication Plans (2014), Spokesperson (2014), Working with the Media (2014). Manual index, page date stamp 20 November 2024. Citing "the 2018 edition" is therefore only partly right.
- *Older CERC links are probably stale.* The content moved to the /cerc/php/... URL scheme in the 2024 site reorganisation. The six-principle set itself appears in current CDC material carrying 2024 date stamps, so the framework is live rather than archived.
- *The model paper.* Reynolds B, Seeger MW, "Crisis and emergency risk communication as an integrative model", _Journal of Health Communication_ 10(1), 43--55 (2005). Attribution is split in practice and worth keeping split: the integrative model paper is Reynolds and Seeger; the manual, the training programme and the six-principle formulation are the CDC's as an institution.

Keywords: CERC, crisis communication, risk communication, incident communication, be first, be right, be credible, uncertainty, Reynolds, Seeger, CDC
