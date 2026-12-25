---
id: mj-63m3mr31
slug: webassembly
name:
  zh: WebAssembly（Wasm）
  en: WebAssembly
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 可由多种语言编译而成、在虚拟机中运行的二进制字节码
  en: A compact binary instruction format that lets code written in languages like C and Rust run at near-native speed in browsers.
checklist:
  - id: p1
    zh: 是二进制的低级字节码指令格式
    en: Binary, low-level bytecode instruction format
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 由 C、C++、Rust 等高级语言编译而来
    en: Compiled from high-level languages such as C, C++ or Rust
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 在虚拟机中执行，通常集成在浏览器里
    en: Executed in a virtual machine, typically inside web browsers
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 可跨客户端、服务端以及物联网、边缘等非 Web 环境运行
    en: Portable across client-side, server-side and non-web environments such as IoT and edge
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: portability
    boundary:
      zh: 可移植性是软件的一种特性，而不是具体的字节码格式或运行时
      en: Portability is a general software characteristic, not a specific bytecode format or runtime
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Wasm
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 浏览器里跑 C++ 的技术
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 网页二进制字节码
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 通用运行时
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: run Rust or C++ in the browser
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: binary format for the web
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: Compile the performance-critical module to WebAssembly (Wasm) from Rust or C++, and run it in the browser's virtual machine. Keep it portable so the same binary can also run server-side or on edge devices.
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 把性能关键模块用 Rust 或 C++ 编译为 WebAssembly（Wasm），在浏览器虚拟机中运行；保持可移植，使同一个二进制也能在服务端或边缘设备上运行。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:webassembly
---

WebAssembly (often abbreviated as Wasm) is a binary instruction format designed as a portable target for compiling high-level languages like C, C++, Rust, and others. It enables deployment on the web for client-side and server-side applications. It is a low-level bytecode format that can be executed in a virtual machine, typically integrated into web browsers. While initially developed for the web, Web Assembly is a Universal Runtime and sees applications in non-web environments such as IoT and edge devices.

### Problem it addresses

For many years, the LAMP (Linux Apache MySQL PHP) stack was the template for web-based applications. Later, Javascript became the king of front-end application development and node. js based applications became the norm. As the technology around the web evolved, it heavily favored interpreted languages, which are typically less performant than compiled languages, even with technological advancements. While JavaScript has improved over the years, it still faces performance limitations when executing computationally intensive tasks. Interpreted languages that are compiled at runtime often see performance and functionality issues as the code is executed across different environments. Conversely, compiled binaries typically run the same as long as they've compiled correctly. However, historically, a compiled binary has been less suited for the web environment.

### How it helps

WebAssembly provides a low-level binary format that can be executed at near-native speeds, enabling web applications to perform complex computations efficiently. It allows developers to build web applications by leveraging their existing skills in languages like C, C++, Rust, and others. This opens up new possibilities and allows developers to reuse existing codebases and libraries. Also, WebAssembly modules can run consistently across different browsers, operating systems, and devices, reducing the need for platform-specific code. Overall, WebAssembly addresses performance limitations, language restrictions, code portability, security concerns, code size, and loading time issues, providing a more robust and flexible environment for web application development.
