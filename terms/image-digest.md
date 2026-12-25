---
id: mj-shtsjr5q
slug: image-digest
name:
  zh: 镜像摘要（Image Digest）
  en: Image Digest
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 由镜像清单哈希算出、唯一指向某个镜像内容的标识
  en: A unique content-based identifier, derived from a hash of an image's manifest, that points to one exact container image.
checklist:
  - id: p1
    zh: 是镜像清单（manifest）的 SHA-256 哈希
    en: Is a SHA-256 hash of the image manifest
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 格式为 sha256:<十六进制>，以 @ 接在镜像名后
    en: Written in the form sha256:<hex> and appended with @ to the image name
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 不可变，始终指向完全相同的镜像内容
    en: 'Immutable: always identifies the exact same image content'
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 镜像内容一变，摘要就变，可发现篡改
    en: Changing the image content changes the digest (tamper-evident)
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 部署时代替 latest 等可变标签，保证可复现
    en: Used instead of mutable tags like latest for reproducible deployments
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 镜像哈希
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 镜像指纹
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: sha256 镜像引用
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 固定版本的镜像地址
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: docker image sha256 hash
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: pin image by hash
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: immutable image reference
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Reference the container image by its image digest (image@sha256:<hash>) instead of a mutable tag like latest, so the deployment always pulls the exact same content and any tampering is detectable.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 用镜像摘要（Image Digest，image@sha256:<hash>）引用容器镜像，不要用 latest 等可变标签，确保每次拉取的内容完全一致，且可发现篡改。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: methodology/payment-deployment
    prompt: 'Write the Kubernetes Deployment manifest for a payment service''s container, with comments. Image reference: {{term}}. Reply with the YAML only.'
    output: code
    zh: 写一个支付服务容器的 Kubernetes Deployment 清单并加注释，镜像引用：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:image-digest
---

An image digest is a unique, content-addressable identifier for a container image. It is a cryptographic hash (typically SHA-256) of the image’s manifest, as defined in the OCI Image Specification.

Suppose an image tag is like a nickname: a mutable, human-readable label you can reassign to a different image at any time. An image digest is like a fingerprint: it is immutable and always identifies the exact content of one image.

### Problem it addresses

Container images are commonly referenced by tags (e.g., myapp:v1.0 or myapp:latest). Tags are convenient, but they are mutable: a registry owner can push a different image under the same tag at any time. This means two deployments using myapp:latest may run entirely different software, making reproducibility difficult and introducing security risks; for example, a compromised tag could silently deliver a malicious image.

### How it helps

An image digest provides a guaranteed, tamper-evident way to reference a container image. Because the digest is derived from the image content itself, any change to the image produces a different digest. By referencing an image by digest (e.g., myapp@sha256:abc123...), teams ensure they always run the exact same image, regardless of what happens to its tag. This is especially important for security audits, reproducible builds, and supply chain integrity in production environments.
