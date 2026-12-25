---
id: mj-na15d3p7
slug: ebpf
name:
  en: eBPF
type: protocol
domains:
  - infrastructure/cloud-native
definition:
  zh: 能在Linux内核里安全运行小程序的技术
  en: A Linux kernel facility for running small, verified, sandboxed programs in kernel space to extend its behaviour.
checklist:
  - id: p1
    zh: 在Linux内核空间中运行小程序
    en: Runs small programs inside the Linux kernel space
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 程序在沙箱中运行
    en: Programs are sandboxed
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 无需修改内核源代码
    en: Needs no change to the kernel source code
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 无需加载内核模块
    en: Needs no Linux kernel modules to be loaded
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: service-mesh
    boundary:
      zh: 服务网格是微服务间通信的基础设施层，不是在内核中运行沙箱程序
      en: Service Mesh is an infrastructure layer for microservice communication, not sandboxed programs running in the kernel
    src: ai-draft-claude-sonnet-5-5
  - term: webassembly
    boundary:
      zh: WebAssembly 是可移植的二进制指令格式，主要在浏览器等沙箱中运行，不是在 Linux 内核空间运行
      en: WebAssembly is a portable binary instruction format run in sandboxed hosts such as browsers, not code running in the Linux kernel space.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 内核里跑小程序
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 不改内核扩展功能
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 内核沙箱程序
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 伯克利包过滤器扩展
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: run code in Linux kernel safely
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: extended Berkeley Packet Filter
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use eBPF (extended Berkeley Packet Filter): run small, sandboxed programs in the Linux kernel space without modifying kernel source or loading kernel modules.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 使用 eBPF（扩展伯克利包过滤器）：在 Linux 内核空间运行小型沙箱程序，无需修改内核源码或加载内核模块。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:ebpf
---

eBPF, or extended Berkeley Packet Filter, is a technology that allows small, sandboxed programs or scripts to run in the kernel space of a Linux system without having to change the kernel's source code or load Linux kernel modules.

A Linux system has two spaces: the kernel and the user space. The kernel represents the operating system's core and is the only part with unlimited access to the hardware.

Applications reside in the user space, and when they need higher permissions, they send a request to the kernel. For applications that require more flexibility, such as direct hardware access, the kernel can be extended via what is known as the "Linux kernel modules" approach. This approach extends the kernel's default functionality, allowing applications deeper access to the underlying components. However, this approach also introduces security risks, making eBPF an attractive alternative.

### Problem it addresses

Typically, applications run in the user space, and if the application requires some privileges from the kernel (e.g., to access some hardware), it requests it from the kernel via a so-called "system call." In most cases, this approach works just fine. However, there are instances where developers require more flexibility for low-level system access. Observability, security, and networking features are good examples. To achieve that, we can use Linux kernel modules, extending the kernel base without modifying the kernel source code. While there are benefits to using Linux kernel modules, it also introduces security risks. Because they operate within the kernel space, Linux kernel modules can crash the kernel, and when the kernel crashes, so does the entire machine. Additionally, kernel modules have elevated privileges and direct access to system resources. And if not properly secured, attackers can exploit these.

### How it helps

eBPF provides a more controlled and contained environment for executing user-defined programs than Linux Kernel modules. It runs in a sandboxed environment within the kernel, providing isolation and mitigating risk. If a vulnerability or flaw is exploited in an eBPF program, its impact is generally limited to the sandboxed environment. Moreover, before an eBPF program can start running in the kernel, it has to pass some verifications. The verifier component checks the eBPF program for potential safety violations, such as out-of-bounds memory access, infinite loops, and unauthorized kernel functions. This way, it ensures the program won't enter an infinite loop and cause a kernel crash. These safety controls make eBPF a more secure option to run applications in the Linux kernel than the Linux kernel modules.
