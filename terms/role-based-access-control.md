---
id: mj-xxr5pv19
slug: role-based-access-control
name:
  zh: RBAC（基于角色的访问控制）
  en: Role-Based Access Control (RBAC)
type: methodology
domains:
  - infrastructure/cloud-native
definition:
  zh: 按用户角色分配权限来管理访问的方法
  en: An access-control method that grants permissions according to the role a user holds in an organization.
checklist:
  - id: p1
    zh: 权限按岗位职责归入预先定义的角色
    en: Permissions are grouped into predefined roles that match job functions
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 用户通过被分配角色获得权限，而不是逐项授权
    en: Users get access by being assigned a role, not individual permissions
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 每个角色明确可访问的资源和可执行的操作
    en: Each role defines which resources can be accessed and which actions can be performed
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 修改角色权限或用户角色即可集中更新访问权限
    en: Changing a role's permissions or a user's role updates access centrally
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: role-object-pattern
    boundary:
      zh: 角色对象模式是让对象在运行时切换行为的代码设计模式，不用于控制访问权限
      en: Role Object is a code pattern for objects to adopt behaviors at runtime, not a way to control access.
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 角色权限控制
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 按角色授权
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 角色权限管理
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 权限角色系统
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: role permissions
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: assign permissions by role
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: user roles and access
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Implement role-based access control (RBAC): define roles with predefined permission sets, assign users to roles rather than individual permissions, and check access by role for each resource and action.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 实现基于角色的访问控制（RBAC）：定义带有预设权限集的角色，把用户分配到角色而不是逐个授权，并按角色检查对每个资源和操作的访问。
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
upstream_key: cncf-glossary:role-based-access-control
---

Role-based access control (RBAC) is a security method of managing user access to systems, networks, or resources based on their role within a team or a larger organization. RBAC empowers IT administrators to identify the necessary level of access for all users with a particular job function and assign those users a role with a predefined set of permissions. Organizations utilize RBAC to provide their employees with varying levels of access tailored to their roles and responsibilities.

### Problem it addresses

RBAC addresses the challenge of controlling the resources team members and applications can access, as well as the actions they can perform, especially as the number of applications and team members increases. Administrators must ensure that each user has the correct permissions for the resources they need to access. This task can become cumbersome and error-prone without a structured access control mechanism.

### How it helps

RBAC provides IT teams with the capability to easily manage permissions for all users in a group simultaneously or make swift adjustments to an individual user's access level by assigning or removing a role. This safeguards sensitive data and ensures that employees can only access information and perform actions necessary for their job responsibilities. Overall, RBAC enhances access management, bolsters security, and boosts operational efficiency within organizations.
