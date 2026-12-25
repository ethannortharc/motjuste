---
id: mj-v6km25cs
slug: federated-identity-pattern
name:
  zh: 联合身份认证（Federated Identity）
  en: Federated Identity
type: code-pattern
domains:
  - engineering/patterns/cloud
definition:
  zh: 把用户登录验证交给外部可信的身份提供方处理
  en: Delegate user authentication to an external identity provider (IdP) to simplify development, minimize administrative tasks, and improve application UX.
checklist:
  - id: p1
    zh: 认证委托给可信的外部身份提供方（IdP）
    en: Authentication is delegated to a trusted external identity provider (IdP)
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 应用自身不保存也不校验用户凭据
    en: Application code does not store or verify user credentials itself
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 认证与授权相互分离
    en: Authentication is separated from authorization
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 可以支持多个身份提供方
    en: Multiple IdPs can be supported
    src: ai-draft-claude-sonnet-5-5
  - id: p5
    zh: 用户登录一次即可访问多个应用（单点登录）
    en: Users can sign in once and access multiple applications (SSO)
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: delegation-pattern
    boundary:
      zh: 委托模式是对象把任务交给辅助对象，与身份认证无关
      en: Delegation pattern hands a task to a helper object and is unrelated to authenticating users
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: Federated Identity pattern
    lang: en
    src: azure-architecture-center
  - text: 联合登录
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 第三方登录
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 统一身份认证
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 登录交给别人验证
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 单点登录那种
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: delegate login to external identity provider
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: sign in with third-party accounts
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Use the Federated Identity pattern: delegate authentication to a trusted external identity provider (IdP), keep credentials out of the application code, and keep authentication separate from authorization.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 请使用联合身份认证（Federated Identity）模式：把认证委托给可信的外部身份提供方（IdP），应用代码不保存凭据，并将认证与授权分离。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: code-pattern/expense-sign-in
    prompt: 'A company''s internal expense app keeps its own usernames and passwords. Its staff already sign in to Microsoft 365 every day, and staff of a partner firm, who use Google Workspace, now need access too. Write the design and the core code for how users sign in. Approach: {{term}}.'
    output: outline
    zh: 公司内部报销系统自己保存用户名和密码；员工每天已经登录 Microsoft 365，现在用 Google Workspace 的合作公司员工也要用它。写出用户登录的设计和核心代码，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': azure-architecture-center
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: azure-architecture-center:federated-identity
---

### Context and problem

Users typically need to work with multiple applications that partner organizations provide and host. They might need to use specific, different sign-in credentials for each application. This requirement can:

- Cause a disjointed experience: people forget one of their many sign-ins.
- Expose security vulnerabilities: when somebody leaves the company, every account has to be closed at once, and one is easily missed.
- Complicate user management: administrators look after credentials and password reminders for every application.

### Solution

Implement a federated identity authentication mechanism. Separate user authentication from the application code and delegate authentication to a trusted IdP. This process simplifies development, minimizes administrative overhead, and provides user authentication via a range of IdPs. Federated identity also separates authentication from authorization.

### When to use

- SSO in the enterprise. In this scenario, you need to authenticate employees for corporate applications that are hosted in the cloud outside the corporate security boundary, without a sign-in every time they visit an application. The user experience matches on-premises applications. Users authenticate when they sign in to the corporate network, and then they can access relevant applications without another sign-in.
- Federated identity with multiple partners. In this scenario, you need to authenticate corporate employees and business partners who don't have accounts in the corporate directory. This practice is common in business-to-business applications, applications that integrate with partner services, and in companies that use different IT systems, or merged or shared resources.
- Federated identity in software as a service (SaaS) applications. In this scenario, independent software vendors provide a ready-to-use service for multiple clients or tenants. Tenants authenticate by using a suitable IdP. For example, business users use their corporate credentials, while tenant consumers and clients use social identity credentials.
- Federated identity for workload access. In this scenario, tenant applications, automation workflows, or continuous integration and continuous delivery systems need to call your APIs without a user present. Tenants authenticate via their own IdPs by using workload identities. The application authorizes access by using tenant-scoped claim validation.

### When not to use

- One IdP. In this scenario, application users authenticate by using one IdP, and they don't need to authenticate by using another IdP. This situation is typical in applications that use a corporate directory for authentication, either via a VPN or a virtual network connection between the application and an on-premises directory.
- Incompatible authentication mechanisms. In this scenario, the application uses a different authentication mechanism, for example by using custom user stores, or it can't handle claims-based technology negotiation standards. It can be complex and expensive to retrofit claims-based authentication and access control into an existing application.

### Issues and considerations

- Authentication can be a single point of failure. To maintain application reliability and availability across multiple regions, consider deploying your identity management mechanism across the same regions as your application.
- To configure role-based access control (RBAC), use authentication tools. RBAC supports granular control over feature and resource access.
- Unlike a corporate directory, claims-based authentication that uses social IdPs usually provides only the authenticated user's email address, and sometimes their name. Some social IdPs, such as Microsoft, provide only a unique identifier. The application usually maintains some information about registered users so it can match this information to the identifier in the claims. This task is typically completed during registration, when the user first accesses the application. Information is then injected into the token as new claims after each authentication.
- If multiple IdPs are configured for the STS, the STS must determine which IdP should authenticate the user. This process is called *home realm discovery*. The STS might determine the IdP automatically based on user-provided information like an email address or a user name, the application subdomain, the user's IP address range, or a cookie stored in the user's browser. For example, if the user enters a Microsoft email address, such as user@live.com, the STS redirects the user to the Microsoft account sign-in page. On subsequent visits, the STS can use a cookie that indicates the user previously signed in by using a Microsoft account. If the STS can't automatically determine the home realm, it displays a home realm discovery page that lists the trusted IdPs. The user then selects an IdP.
