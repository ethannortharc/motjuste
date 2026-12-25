---
id: mj-2nbvcmq2
slug: quarantine-pattern
name:
  zh: 隔离验证模式（Quarantine）
  en: Quarantine pattern
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 第三方制品先隔离验证，确认安全后才允许使用
  en: Consume third-party software artifacts in your supply chain only when they're verified and marked as safe to use by well-defined processes.
checklist:
  - id: p1
    zh: 公共镜像、二进制、软件包等外部制品默认视为不可信
    en: External artifacts such as public images, binaries and packages are treated as untrusted by default
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 制品进入工作负载前，由既定流程做安全验证
    en: A defined process validates each artifact for security before it enters the workload
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 只有满足指定条件的制品才被标记为可信
    en: Only artifacts that satisfy the specified conditions are marked as trusted
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 工作负载只使用可信制品，不直接取自外部来源
    en: The workload consumes only trusted artifacts, not directly from external sources
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 制品隔离审查
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 第三方依赖先检后用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 镜像安全准入
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 供应链隔离验证
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: quarantine third-party artifacts
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: verify before use supply chain
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: trusted artifact gate
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: Quarantine
    lang: en
    src: azure-architecture-center
snippets:
  - text: 'Apply the Quarantine pattern: treat every third-party artifact (public container image, package, binary) as untrusted, validate it through a defined security process, mark it trusted only after it passes, and let the workload consume only trusted artifacts.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 应用隔离验证模式（Quarantine）：把所有第三方制品（公共容器镜像、软件包、二进制）视为不可信，经既定安全流程验证，通过后才标记为可信，工作负载只能使用可信制品。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: code-pattern/image-pipeline
    prompt: 'A team builds container images from public base images and npm packages. Write the design of their build and release pipeline. Approach: {{term}}.'
    output: outline
    zh: 一个团队用公共基础镜像和 npm 包构建容器镜像，写出他们的构建和发布流程设计，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': azure-architecture-center
  definition.zh: ai-draft-claude-sonnet-5-5
  name.en: motjuste-editorial
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: azure-architecture-center:quarantine
---

### Context and problem

Cloud solutions often rely on third-party software obtained from external sources. Open-source binaries, public container images, vendor OS images are some examples of these types of artifacts. All such external artifacts must be treated as *untrusted*.

### Solution

Have a process that validates the software for security before introducing it in your workload. During the process, each artifact undergoes thorough operational rigor that verifies it against specific conditions. Only after the artifact satisfies those conditions, the process marks it as *trusted*.

### When to use

- The workload integrates an artifact developed outside the scope of the workload team. Common examples include:
  - An Open Container Initiative (OCI) artifact from public registries such as, DockerHub, GitHub Container registry, Microsoft container registry
  - A software library or package from public sources such as, the NuGet Gallery, Python Package Index, Apache Maven repository
  - An external Infrastructure-as-Code (IaC) package such as Terraform modules, Community Chef Cookbooks, Azure Verified Modules
  - A vendor-supplied OS image or software installer
- The workload team considers the artifact as a risk that's worth mitigating. The team understands the negative consequences of integrating compromised artifacts and the value of quarantine in assuring a trusted environment.
- The team has a clear and shared understanding of the validation rules that should be applied to a type of artifact. Without consensus, the pattern might not be effective.

### When not to use

- The software artifact is created by the workload team or a trusted partner team.
- The risk of not verifying the artifact is less expensive than the cost of building and maintaining the quarantine process.

### Issues and considerations

- As a team that consumes third-party artifacts, ensure that it's obtained from a trusted source. Your choice must be aligned to organization-approved standards for artifacts that are procured from third-party vendors. The vendors must be able to meet the security requirements of your workload (and your organization). For example, make sure the vendor's responsible disclosure plan meets your organization's security requirements.
- Create segmentation between resources that stores trusted and untrusted artifacts. Use identity and network controls to restrict access to the authorized users.
- Have a reliable way to invoking the quarantine process. Make sure the artifact isn't consumed inadvertently until marked as trusted. The signaling should be automated. For example, tasks related to notifying the responsible parties when an artifact is ingested into the developer environment, committing changes to a GitHub repository, and adding an image to a private registry.
- An alternative to implementing a Quarantine pattern is to outsource it. There are quarantine practitioners who specialize in public asset validation as their business model. Evaluate both the financial and operational costs of implementing the pattern versus outsourcing the responsibility. If your security requirements need more control, implementing your own process is recommended.
- Automate the artifact ingestion process and also the process of publishing the artifact. Because validation tasks can take time, the automation process must be able to continue until all tasks are completed.
- The pattern serves as a first opportunity momentary validation. Successfully passing quarantine doesn't ensure that the artifact remains trustworthy indefinitely. The artifact must continue to undergo continuous scanning, pipeline validation, and other routine security checks that serve as last opportunity validations before promoting the release.
