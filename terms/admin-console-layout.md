---
id: mj-d33h15zv
slug: admin-console-layout
name:
  zh: 后台管理布局（中后台布局）
  en: Admin Console Layout
type: ui-pattern
domains:
- design/layout
definition:
  zh: 管理系统的典型页面结构：左侧导航、顶部栏，主区自上而下是筛选条件、可批量操作的数据表格和分页。
  en: A management back office with side navigation, a top bar, filters and a dense table that supports bulk actions and paging.
checklist:
- id: p1
  zh: 左侧固定导航，当前菜单项高亮
  en: Fixed side navigation with the current item highlighted
  src: ai-draft-claude-opus-5-6
- id: p2
  zh: 窄顶栏，放面包屑、搜索和账号入口
  en: Slim top bar holding breadcrumb, search and account
  src: ai-draft-claude-opus-5-6
- id: p3
  zh: 筛选区紧贴在表格上方
  en: Filter row sits directly above the table
  src: ai-draft-claude-opus-5-6
- id: p4
  zh: 表格首列为复选框，勾选后出现批量操作栏
  en: Checkbox column, with a bulk action bar when rows are selected
  src: ai-draft-claude-opus-5-6
- id: p5
  zh: 表格内有状态标签和“编辑”等行内操作
  en: Status tags and row actions such as Edit in the table
  src: ai-draft-claude-opus-5-6
- id: p6
  zh: 右下角有页码和总条数
  en: Page numbers and total count at the bottom right
  src: ai-draft-claude-opus-5-6
aliases:
- text: 中后台界面
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: 管理后台
  lang: zh
  src: ai-draft-claude-opus-5-6
- text: Admin Panel
  lang: en
  src: ai-draft-claude-opus-5-6
- text: Back Office UI
  lang: en
  src: ai-draft-claude-opus-5-6
snippets:
- text: 'Use Admin Console Layout: fixed side navigation with the current item highlighted; slim top bar holding breadcrumb, search and account; filter row sits directly above the table; checkbox column, with a bulk action bar when rows are selected; status tags and row actions such as Edit in the table; page numbers and total count at the bottom right.'
  lang: en
  model: '*'
  src: ai-draft-claude-opus-5-6
- text: 使用后台管理布局（Admin Console Layout）：左侧固定导航，当前菜单项高亮；窄顶栏，放面包屑、搜索和账号入口；筛选区紧贴在表格上方；表格首列为复选框，勾选后出现批量操作栏；表格内有状态标签和“编辑”等行内操作；右下角有页码和总条数。
  lang: zh
  model: '*'
  src: ai-draft-claude-opus-5-6
status: draft
provenance:
  '*': ai-draft-claude-opus-5-6
---

### Often confused with

Dashboard: shows charts and key figures to read at a glance, while this one centres on a table of records to process.

数据看板：以图表和指标卡为主，用来看数；后台管理布局以数据表格为主，用来逐条或批量处理记录。
