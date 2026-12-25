---
id: mj-jj3n9ezv
slug: edge-computing
name:
  zh: 边缘计算
  en: Edge Computing
type: protocol
domains:
  - infrastructure/cloud-native
definition:
  zh: 把部分计算和存储挪到数据产生的地方就近处理
  en: Moves some processing and storage out of central data centres to near where the data is generated, reducing latency.
checklist:
  - id: p1
    zh: 部分存储和计算靠近数据源
    en: Some storage and compute sit near the data source
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 数据先在本地处理，而非先送往中心数据中心
    en: Data is processed locally instead of sent to a central data center first
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 本地设备构成边缘，数据中心是中心
    en: Local devices or units form the system's edge, the data center is its center
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 边缘结果回传数据中心做进一步处理
    en: Edge output is sent back to the data center for further processing
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: cloud-computing
    boundary:
      zh: 云计算把算力集中在远端数据中心，而边缘计算把部分算力放在数据源附近
      en: Cloud computing centralizes compute in remote data centers, while edge computing moves some of it near the data source
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 就近计算
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 本地先处理数据
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 设备端处理再上传
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 靠近数据源计算
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: compute near the data source
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: process data locally before sending to cloud
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Apply edge computing: process data locally near its source (device, store, factory), then send results back to the central data center for further processing.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 采用边缘计算（Edge Computing）：在数据源附近（设备、门店、工厂）本地处理数据，再把结果回传中心数据中心做进一步处理。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:edge-computing
---

Edge computing is a distributed system approach that shifts some storage and computing capacity from the primary data center to the data source. The gathered data is computed locally (e.g., on a factory floor, in a store, or throughout a city) rather than sent to a centralized data center for processing and analysis. These local processing units or devices represent the system's edge, whereas the data center is its center. The output computed at the edge is then sent back to the primary data center for further processing. Examples of edge computing include wrists gadgets or computers that analyze traffic flow.

### Problem it addresses

Over the past decade, we've seen an increasing amount of edge devices (e.g., mobile phones, smart watches, or sensors). In some cases, real-time data processing is not only a nice-to-have but vital. Think of self-driving cars. Now imagine the data from the car's sensors would have to be transferred to a data center for processing before being sent back to the vehicle so it can react appropriately. The inherent network latency could be fatal. While this is an extreme example, most users wouldn't want to use a smart device unable to provide instant feedback.

### How it helps

As described above, for edge devices to be useful, they must do at least part of the processing and analyzing locally to provide near real-time feedback to users. This is achieved by shifting some storage and processing resources from the data center to where the data is generated: the edge device. Processed and unprocessed data is subsequently sent to the data center for further processing and storage. In short, efficiency and speed are the primary drivers of edge computing.
