import type { Lang } from "./i18n";

type Two = Record<Lang, string>;
export interface Section { id: string; name: Two; domains: string[] }
export interface Group { id: string; name: Two; about: Two; sections: Section[] }

/**
 * The menu. Each group gathers terms by their first domain, in this order;
 * a domain nobody lists here stops the build (terms.ts), so no word gets lost.
 */
export const GROUPS: Group[] = [
  {
    id: "styles", name: { zh: "风格", en: "Styles" },
    about: { zh: "界面整体长什么样：材质、光影、配色和气质。", en: "What an interface looks like as a whole: material, light, colour and mood." },
    sections: [{ id: "visual-style", name: { zh: "界面风格", en: "Interface styles" }, domains: ["design/visual-style"] }]
  },
  {
    id: "layouts", name: { zh: "布局", en: "Layouts" },
    about: { zh: "东西怎么摆：页面骨架、后台、看板、落地页和流程图。", en: "How things are arranged: page skeletons, consoles, dashboards, landing pages and diagrams." },
    sections: [
      { id: "layout", name: { zh: "页面布局", en: "Page layouts" }, domains: ["design/layout"] },
      { id: "dashboard", name: { zh: "仪表盘", en: "Dashboards" }, domains: ["design/dashboard"] },
      { id: "diagram", name: { zh: "图示", en: "Diagrams" }, domains: ["design/diagram"] },
      { id: "landing", name: { zh: "落地页", en: "Landing pages" }, domains: ["design/landing"] }
    ]
  },
  {
    id: "components", name: { zh: "组件", en: "Components" },
    about: { zh: "界面上的零件，叫对名字，别人才知道你要哪一个。", en: "The parts of an interface, by the names that get you the right one." },
    sections: [{ id: "component", name: { zh: "界面组件", en: "Interface components" }, domains: ["design/component"] }]
  },
  {
    id: "motion", name: { zh: "动效", en: "Motion" },
    about: { zh: "东西怎么动：进场、过渡、反馈和循环。", en: "How things move: entrances, transitions, feedback and loops." },
    sections: [{ id: "motion", name: { zh: "动效", en: "Motion" }, domains: ["design/motion"] }]
  },
  {
    id: "art", name: { zh: "艺术", en: "Art" },
    about: { zh: "画派、版画、海报和插画手法，都用代码画出来。", en: "Movements, prints, posters and ways of drawing, each one drawn in code." },
    sections: [
      { id: "art", name: { zh: "艺术风格", en: "Art styles" }, domains: ["design/art"] },
      { id: "graphic", name: { zh: "平面与插画", en: "Graphics and illustration" }, domains: ["design/graphic"] }
    ]
  },
  {
    id: "type", name: { zh: "字体", en: "Type" },
    about: { zh: "字的形状、间距、分类和排版细节。", en: "Letterforms, spacing, classes of type and the details of setting it." },
    sections: [{ id: "typography", name: { zh: "字体与排版", en: "Typography" }, domains: ["design/typography"] }]
  },
  {
    id: "code", name: { zh: "代码", en: "Code" },
    about: { zh: "设计模式、架构、测试和基础设施的说法。", en: "Words for patterns, architecture, testing and infrastructure." },
    sections: [
      { id: "principles", name: { zh: "设计原则", en: "Principles" }, domains: ["engineering/design-principles", "engineering/design"] },
      { id: "object", name: { zh: "对象模式", en: "Object patterns" }, domains: ["engineering/patterns/creational", "engineering/patterns/structural", "engineering/patterns/behavioral", "engineering/patterns/functional", "engineering/patterns/idiom", "engineering/patterns/data-access", "engineering/patterns/resource-management", "engineering/patterns/performance-optimization"] },
      { id: "architecture", name: { zh: "架构", en: "Architecture" }, domains: ["engineering/architecture", "engineering/patterns/architectural", "engineering/patterns/integration", "engineering/patterns/messaging"] },
      { id: "concurrency", name: { zh: "并发", en: "Concurrency" }, domains: ["engineering/patterns/concurrency"] },
      { id: "cloud", name: { zh: "云与可靠性", en: "Cloud and resilience" }, domains: ["engineering/patterns/cloud", "engineering/patterns/resilience", "engineering/patterns/service-discovery", "infrastructure/cloud-native"] },
      { id: "testing", name: { zh: "测试", en: "Testing" }, domains: ["engineering/testing", "engineering/patterns/testing"] },
      { id: "workflow", name: { zh: "协作与文档", en: "Workflow and docs" }, domains: ["engineering/workflow", "engineering/documentation"] }
    ]
  },
  {
    id: "methods", name: { zh: "方法", en: "Methods" },
    about: { zh: "想问题、做决定、写作和用好 AI 的方法。", en: "Ways to think, decide, write and work with AI." },
    sections: [
      { id: "ai", name: { zh: "用好 AI", en: "Working with AI" }, domains: ["ai/prompting", "ai/agents"] },
      { id: "thinking", name: { zh: "思考与解题", en: "Thinking and problem solving" }, domains: ["thinking/problem-solving", "thinking/knowledge", "data/statistics"] },
      { id: "product", name: { zh: "产品与商业", en: "Product and business" }, domains: ["product/requirements", "business/strategy"] },
      { id: "writing", name: { zh: "写作与表达", en: "Writing and speaking" }, domains: ["writing/narrative", "communication/presentation", "communication/dialogue"] }
    ]
  }
];
