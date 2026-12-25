---
id: mj-cpzrtgaj
slug: misra-c
name:
  en: MISRA C
type: methodology
domains:
  - engineering/testing
definition:
  zh: 面向安全关键系统的 C 语言安全子集编码规范
  en: A set of coding guidelines that restricts C to a safer subset for critical systems, with categorized rules checkable by static analysis.
checklist:
  - id: p1
    zh: C 语言的安全子集：代码只用标准 ISO C，去掉有风险的写法；MISRA C 只限制语言，不增加任何东西
    en: 'A Safe Subset of C: The code stays in plain ISO C and drops risky constructs; MISRA C restricts the language and adds nothing to it.'
    src: ai-draft-claude-opus-5-5
  - id: p2
    zh: 强制、必需、建议：每个问题注明所依据准则的编号和类别
    en: 'Mandatory, Required, Advisory: Each finding cites the guideline''s number and its category.'
    src: ai-draft-claude-opus-5-5
  - id: p3
    zh: 用静态分析检查：规则写得足够精确，可对照源代码检查，所以用 MISRA 检查工具执行；指令则需要其他证据
    en: 'Checked by Static Analysis: Rules are precise enough to check against the source, so a MISRA checker enforces them; directives need other evidence.'
    src: ai-draft-claude-opus-5-5
  - id: p4
    zh: 用偏离申请代替沉默：可违反必需准则，但须有书面偏离说明准则、理由、范围和批准
    en: 'Deviation Instead of Silence: Breaking a required guideline is allowed, but only with a written deviation that names the guideline, the reason, the scope and the approval.'
  - id: p5
    zh: 本质类型模型：MISRA C 依据值的真实类型（布尔、字符、有符号、无符号、枚举、浮点）推理，而非 C 的整型提升
    en: 'The Essential Type Model: MISRA C reasons about the type a value really has -- Boolean, character, signed, unsigned, enum, floating -- instead of C''s integer promotions.'
  - id: p6
    zh: 典型主题：不用动态内存分配、不用递归、限制指针运算、每个 switch 都有 default、每个语句体都加花括号、每个返回值都检查或明确丢弃
    en: 'Typical themes: no dynamic memory, no recursion, limited pointer arithmetic, a default in every switch, braces around every body, every return value checked or discarded on purpose'
  - id: p7
    zh: 规则文本归 MISRA 所有：引用准则时写编号并转述，不照抄原文，因为准则文本受版权保护、由 MISRA 出售
    en: 'Rule Texts Belong to MISRA: Guidelines are cited by number and paraphrased, not quoted, because the texts are copyrighted and sold by MISRA.'
    src: ai-draft-claude-opus-5-5
confusables:
  - term: defensive-programming
    boundary:
      zh: 防御式编程是运行时校验输入与断言的编码做法，不是限制语言特性的规范
      en: Defensive Programming validates inputs and asserts at runtime; it does not restrict language features like a rulebook.
    src: ai-draft-claude-sonnet-5-5
  - term: iec-61508-sil-levels
    boundary:
      zh: IEC 61508 SIL 是安全功能的风险降低等级分类，不是 C 语言编码规则
      en: IEC 61508 SIL grades safety functions by risk reduction; it is not a set of C coding rules.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Guidelines for the use of the C language in critical systems
    lang: en
    src: semantic-anchors
  - text: the MISRA guidelines
    lang: en
    src: semantic-anchors
  - text: MISRA rules
    lang: en
    src: semantic-anchors
  - text: MISRA C:2012
    lang: en
    src: semantic-anchors
  - text: 汽车行业 C 语言规范
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: C 语言安全编码标准
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: MISRA 规则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 嵌入式 C 安全子集
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: safe C coding standard
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: automotive C coding guidelines
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: 汽车行业C语言规范
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: C语言安全编码标准
    lang: zh
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Write C code that conforms to MISRA C: use only the safe subset, follow Mandatory, Required and Advisory guidelines, avoid dynamic allocation and recursion, and document any deviation with reason, scope and approval.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 按 MISRA C 编写 C 代码：只用安全子集，遵守强制、必需和建议类准则，避免动态内存分配和递归，任何偏离都要书面记录理由、范围和批准。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - iec-61508-sil-levels
    - defensive-programming
    - poka-yoke
tasks:
  - id: methodology/motor-controller-c
    prompt: |-
      Review this C function from a motor controller and rewrite it, with a short comment on each finding. Approach: {{term}}.

      ```c
      #include <stdlib.h>

      #define PWM_REG (*(volatile unsigned int *)0x40010000)

      int average(int *v, int n) {
          if (n == 1) return v[0];
          return (v[n - 1] + (n - 1) * average(v, n - 1)) / n;
      }

      void set_speed(int target, char mode)
      {
          int *hist = malloc(8 * sizeof(int));
          unsigned char duty;
          int i;
          for (i = 0; i < 8; i++)
              hist[i] = read_sensor(i);
          switch (mode) {
          case 'f': duty = target * 255 / 100; break;
          case 's': duty = average(hist, 8) / 4;
          }
          if (duty > 200) duty = 200;
          PWM_REG = duty;
          log_speed(duty);
          free(hist);
      }
      ```

      Reply with the code only.
    output: code
    zh: 审查这个电机控制器里的 C 函数并重写，每个问题加一句注释，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:misra-c
---

### Core concepts

- **A Safe Subset of C:** MISRA C does not add anything to the language. It removes or restricts the parts whose behaviour is undefined or unspecified, or that experience shows are easy to get wrong. Implementation-defined behaviour is not banned outright; where the program depends on it, it has to be documented. What remains is a C that a reviewer and a static analyser can reason about.
- **Mandatory, Required, Advisory:** Every guideline carries a category. Mandatory guidelines admit no exception. Required ones may be broken only through a formal, documented deviation. Advisory ones are recommendations that a project may relax.
- **Directives and Rules:** Rules are stated precisely enough to be checked against the source code. Directives concern the process and the surrounding documentation and cannot be fully checked from the code alone. A tool report covers the rules -- completely only for the decidable ones -- and at best parts of the directives.
- **Deviation Instead of Silence:** Breaking a required guideline is allowed, but only with a written deviation that names the guideline, the reason, the scope and the approval. Compliance means "every violation is either fixed or justified", not "zero warnings".
- **The Essential Type Model:** MISRA C reasons about the type a value really has -- Boolean, character, signed, unsigned, enum, floating -- instead of C's integer promotions. Implicit conversions between these categories, especially narrowing and mixing signedness, are what the model exists to stop.
- **Typical Themes:** No dynamic memory allocation, no recursion, restricted pointer arithmetic, a default in every switch, braces on every body, every return value checked or explicitly discarded, no unreachable or unused code, a restricted preprocessor and standard library.
- **Rule Texts Belong to MISRA:** The guideline texts are copyrighted and sold by MISRA. Name themes and categories freely; for an individual rule number and its wording, the licensed document and a qualified checker are the references -- not a model's memory.

### Where it comes from

MISRA was at first the Motor Industry Software Reliability Association, and the first edition (1998) was meant for software in vehicles. The present title dates from MISRA C:2004. MISRA C:2012 followed, then the consolidated MISRA C:2023 and the incremental update MISRA C:2025.

### When to use

- Embedded C for automotive, rail, medical, aerospace or industrial control, where a functional-safety standard such as IEC 61508 expects a coding standard
- Reviewing or rewriting C so that a static analyser's MISRA report becomes the review checklist
- Deciding a project's compliance policy: which edition, which advisory guidelines are relaxed, who approves deviations
- Driving a model: "make this MISRA C compliant and list every deviation with its reason" asks for the subset and for the paper trail, not only for safer code

### Common misreadings

- ✗ "MISRA compliance means zero warnings" -- it means every violation is fixed or covered by an approved deviation
- ✗ "MISRA is only for cars" -- the name has outgrown its origin; the guidelines are used wherever C runs in critical systems
- ✗ "A model's rule numbers can be trusted" -- in the 2026-10-09 measurement a model cited a "Rule 34.1" that MISRA C does not have; check numbers against the licensed document or a checker
- ✗ "MISRA C makes C safe" -- it removes known hazards; it does not prove the program correct
- ✓ "Use the edition the project has committed to, check it with a tool, and write down every deviation"

### Criticism and later changes

- *Applied as a compliance checklist, the rules can cause more faults than they prevent.* Les Hatton measured MISRA C:1998 and MISRA C:2004 against the same body of code and found that the ratio of real to false positives "is unacceptably low in both". His conclusion goes further: the basic problem of MISRA C:1998 is still unsolved in the 2004 edition. Used purely as a compliance document it is likely to cause more faults rather than fewer, because every change made only to silence a rule carries a chance of introducing a new defect. Hatton, "Language subsetting in an industrial context: a comparison of MISRA C 1998 and MISRA C 2004" (preprint dated 20 November 2005; published in _Information and Software Technology_ 49(5), 2007). The critique predates MISRA C:2012, so read it as a warning about how rules are applied, not as a verdict on the current edition.

Keywords: MISRA C, MISRA, coding standard, coding guidelines, safe subset, embedded C, safety-critical, automotive, essential type model, deviation, compliance, static analysis, mandatory required advisory
