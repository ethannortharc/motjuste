---
id: mj-1whmrdzb
slug: richardson-maturity-model
name:
  zh: 理查森成熟度模型
  en: Richardson Maturity Model
type: methodology
domains:
  - engineering/architecture
  - engineering/design-principles
definition:
  zh: 把REST API分成四级成熟度的分类模型
  en: 'A four-level classification of how fully an HTTP API uses REST: resources, HTTP verbs and status codes, then hypermedia controls.'
checklist:
  - id: p1
    zh: 四个级别：0 级所有操作走一个端点、一种动词；1 级引入资源；2 级用 HTTP 动词和状态码；3 级加入超媒体控件
    en: 'The Four Levels: Level 0 sends everything through one endpoint and one verb; Level 1 adds resources; Level 2 adds HTTP verbs and status codes; Level 3 adds hypermedia controls.'
    src: ai-draft-claude-opus-5-5
  - id: p2
    zh: 把它当作目标而不是标签：模型只是一种分类，光分类本身不会改变任何东西
    en: 'Use It as a Target, Not as a Label: The model is a classification, and a classification on its own changes nothing.'
  - id: p3
    zh: 每个级别是一种独立的设计技巧：1 级把一个大端点拆成资源，2 级用标准动词和状态码统一处理，3 级通过链接让 API 可被发现
    en: 'Each Level Is a Separate Design Technique: Level 1 splits one large endpoint into resources, Level 2 uses standard verbs and status codes for uniform handling, and Level 3 makes the API discoverable through links.'
    src: ai-draft-claude-opus-5-5
  - id: p4
    zh: 大多数 API 止步于 2 级：设计要说明这里值不值得做到 3 级，因为超媒体的价值往往难以说清
    en: 'Level 2 Is Where Almost Everything Stops: The design says whether going to Level 3 is worth it here, since the value of hypermedia is often hard to justify.'
    src: ai-draft-claude-opus-5-5
aliases:
  - text: RMM
    lang: en
    src: semantic-anchors
  - text: Richardson's levels
    lang: en
    src: semantic-anchors
  - text: Maturity Heuristic
    lang: en
    src: semantic-anchors
  - text: REST成熟度模型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: REST四级模型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: REST等级划分
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: RMM模型
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: REST maturity levels
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: levels of REST
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: REST API maturity model
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Design the API with the Richardson Maturity Model as the target, and say which level it is to reach: Level 0 single endpoint tunnel, Level 1 resources with their own URIs, Level 2 proper HTTP verbs and status codes, Level 3 hypermedia links.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 以理查森成熟度模型（Richardson Maturity Model）为目标设计 API，并写明要做到哪一级：0 级为单一端点隧道，1 级为各资源独立 URI，2 级为正确使用 HTTP 动词和状态码，3 级为超媒体链接。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
relations:
  related:
    - postels-law
    - twelve-factor-app
    - c4-diagrams
tasks:
  - id: methodology/library-api-review
    prompt: 'Here is the HTTP API of a library''s lending service. Every call is POST /api with a JSON body such as {"action": "listBooks"}, {"action": "borrowBook", "bookId": 42, "memberId": 7} or {"action": "returnBook", "loanId": 99}. Every response has status 200, and errors come back as {"error": "..."}. Review the API and propose a redesign. Approach: {{term}}.'
    output: outline
    zh: 图书馆借阅服务的 HTTP API 全部是 POST /api，请求体里写操作名（listBooks、borrowBook、returnBook），响应一律 200，错误写在 JSON 里。审查它并提出新的设计，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': semantic-anchors
  checklist.zh: ai-draft-claude-sonnet-5-5
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: semantic-anchors:richardson-maturity-model
---

### Core concepts

- **The Four Levels:** *Level 0* -- HTTP as a transport tunnel: one endpoint, one verb, the operation named in the payload. Fowler's own description of the starting point: "The starting point for the model is using HTTP as a transport". *Level 1* -- resources: each thing gets its own URI. Richardson's phrasing in the talk: "They give each individual thing in their universe a URI." *Level 2* -- HTTP verbs and status codes used with their defined meaning: GET is safe and cacheable, PUT is idempotent, DELETE removes, and the response code carries the outcome (201, 404, 409). *Level 3* -- hypermedia controls: responses carry links to the next available actions, so the client follows links instead of constructing URIs from documentation.
- **Use It as a Target, Not as a Label:** The model is a classification, and a classification on its own changes nothing. Two formulations make it operational. As a *target*: "design this API to Richardson Maturity Model Level 2" -- that is a concrete instruction about URI design, verb choice and status codes. As a *gap statement*: "this API sits at Level 1; name what Level 2 would change." The level number is shorthand for a set of design decisions, which is why it compresses well in a prompt.
- **Each Level Is a Separate Design Technique:** Fowler reports Ian Robinson's reading, which is the most useful part of the model: Level 1 is divide and conquer applied to one large endpoint, Level 2 removes unnecessary variation by using a standard set of verbs, and "Level 3 introduces discoverability, providing a way of making a protocol more self-documenting." The levels are not degrees of the same thing; they are three different problems, which is why a team can genuinely want Level 2 and not Level 3.
- **Level 2 Is Where Almost Everything Stops:** Richardson said why in the talk itself: "A lot of people settle for level two because hypermedia is difficult to understand and its value in the web service domain isn't as clear." The model's main practical value is therefore as a precise way to say what an API already does and does not do, rather than as a ladder anyone intends to climb to the top.

### When to use

- Setting an explicit API design target before implementation -- "Level 2, and here is why not Level 3"
- Describing an existing HTTP API in one word to another engineer or to a model, instead of listing its URI and verb conventions
- Reviewing an API for the specific Level 2 defects: POST used for reads, 200 returned with an error body, verbs encoded in the path
- Deciding whether hypermedia is worth its cost for a given client population, with the tradeoff named rather than implied
- Reading REST literature, where Level 0 to Level 3 is assumed vocabulary

### Common misreadings

- ✗ "Level 3 is the goal for every API" -- Richardson's own talk explains why most teams stop at Level 2, and the cost falls on clients that do not need discoverability
- ✗ "Level 2 means RESTful" -- Roy Fielding's position is that hypertext is a precondition, not a finishing touch; on that reading Levels 0 to 2 are simply not REST
- ✗ "Higher level means better API" -- the levels rank conformance to REST constraints, not fitness for purpose; an internal RPC-style service can be the right design at Level 0
- ✗ "RMM is an assessment framework" -- Fowler explicitly rejects that use (see Criticism and later changes)
- ✓ "RMM is a vocabulary for naming where an API sits and where you want it" -- accurate, and the form in which it is actionable

### Criticism and later changes

- *One critic disputes that the thing exists under that name.* Mike Ralphson, in a post titled "Why there is no such thing as the Richardson Maturity Model", faults the popularised version for the pejorative "Swamp of POX" and for conflating resources with representations, and reports that Richardson himself called the whole thing "very embarrassing" at a RESTFest talk, adding that climbing the heuristic needs "either a technical reason or a political reason to do so". Ralphson (13 December 2018). The quotation is printed as Ralphson reports it: the primary talk page for the year he names carries a different title, so Richardson's own words could not be confirmed at source.
- *Roy Fielding's constraint leaves no ladder to climb.* An API whose state is not driven by hypertext is not RESTful, Fielding wrote in 2008, without mentioning this model; the application to it is Fowler's, who calls level 3 a precondition of REST. Read that way, levels 0 to 2 are not REST, and level 3 alone does not make an API RESTful either. Fielding, "REST APIs must be hypertext-driven", 20 October 2008.
- *Fowler rules out the assessment use, in the article that made the model famous.* The levels help to learn the concepts. They do not define levels of REST and are not meant for assessing an API, so use the model as a goal and a shared vocabulary, not as a scorecard. Fowler, "Richardson Maturity Model", 18 March 2010.
- *The name promises more than the original claimed.* Richardson's talk calls its third act "The Maturity Heuristic" -- a heuristic, not a model, and not a maturity model. The term "Richardson Maturity Model" comes from Fowler's 2010 title, two years later. The upgrade from heuristic to model is where the implication of a ladder enters, and the implication is the part both authors later qualify. Richardson, "Justice Will Take Us Millions Of Intricate Moves", QCon San Francisco, 20 November 2008
- *"The swamp of POX" is not in Fowler's text.* The phrase travels with Level 0 everywhere in secondary writing, but Fowler's article heads that section simply "Level 0". Treat the label as folklore, not as a quotation.
- *Fowler's own Level 3 example has aged out.* In 2010 he wrote of link relations: "As I write these are confined to what's done by ATOM, which is generally seen as a leader in level 3 restfulness." Today the hypermedia discussion runs through JSON:API, HAL and JSON Hypertext Application Language rather than Atom, while the levels themselves are unchanged. Level 3 remains rare in production APIs, which is the honest reason the model is used descriptively more often than as a plan.

Keywords: RMM, Richardson Maturity Model, REST, HATEOAS, hypermedia, resources, HTTP verbs, status codes, level 0, level 1, level 2, level 3, API design, maturity heuristic
