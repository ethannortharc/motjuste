---
id: mj-yn95q8jc
slug: node-based-editor
name:
  zh: 节点编辑器（节点式画布）
  en: Node-based Editor (flow canvas)
type: ui-pattern
domains:
- design/layout
definition:
  zh: 在点阵画布上摆放带输入、输出端口的方块，用曲线连起来，以可视化方式搭建处理流程。
  en: Boxes with input and output ports, joined by curved wires on a dotted canvas to build a process visually.
checklist:
- id: p1
  zh: 方块左右边缘有圆形小端口
  en: Boxes with small round ports on their left and right edges
  src: ai-draft-claude-opus-5-6
- id: p2
  zh: 曲线从输出端口连到输入端口
  en: Curved wires run from an output port to an input port
  src: ai-draft-claude-opus-5-6
- id: p3
  zh: 背景是点阵或网格画布
  en: Dotted or gridded canvas behind everything
  src: ai-draft-claude-opus-5-6
- id: p4
  zh: 左侧是可拖入的节点库
  en: Palette of available blocks on the left
  src: ai-draft-claude-opus-5-6
- id: p5
  zh: 右侧是选中节点的参数设置
  en: Settings of the selected block on the right
  src: ai-draft-claude-opus-5-6
- id: p6
  zh: 用标题栏颜色或图标区分节点类型
  en: Header colour or icon tells block types apart
  src: ai-draft-claude-opus-5-6
confusables:
- term: flowchart
  boundary:
    zh: 流程图：只是用箭头连接图形的静态图示；节点编辑器的连线接在具体端口上，每个节点都能改参数。
    en: 'Flowchart: a static drawing with plain arrows between shapes; here wires plug into named ports and each box has editable settings.'
  src: ai-draft-claude-opus-5-6
aliases:
- text: 节点画布
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 连线式编辑器
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: Node Editor
  lang: en
  src: ai-draft-claude-opus-5-6
- text: Node Graph
  lang: en
  src: ai-draft-claude-opus-5-6
snippets:
- text: 'Use Node-based Editor (flow canvas): boxes with small round ports on their left and right edges; curved wires run from an output port to an input port; dotted or gridded canvas behind everything; palette of available blocks on the left; settings of the selected block on the right; header colour or icon tells block types apart.'
  lang: en
  model: '*'
  src: ai-draft-claude-opus-5-6
- text: 使用节点编辑器（Node-based Editor）：方块左右边缘有圆形小端口；曲线从输出端口连到输入端口；背景是点阵或网格画布；左侧是可拖入的节点库；右侧是选中节点的参数设置；用标题栏颜色或图标区分节点类型。
  lang: zh
  model: '*'
  src: ai-draft-claude-opus-5-6
status: draft
provenance:
  '*': ai-draft-claude-opus-5-6
---

