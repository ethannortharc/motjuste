---
id: mj-6sgaj9nc
slug: ingress
name:
  zh: Ingress（入口）
  en: Ingress
type: protocol
domains:
  - infrastructure/cloud-native
definition:
  zh: 管理集群外流量进入内部服务的路由规则
  en: Rules in a container cluster that route outside network traffic to the right internal services.
checklist:
  - id: p1
    zh: 一组规则把外部流量路由到集群内服务
    en: A set of rules routes external traffic into services in a cluster
    src: ai-draft-claude-sonnet-5-5
  - id: p2
    zh: 有 Ingress 资源，即与其他清单放在一起的配置文件
    en: Has an ingress resource, a configuration manifest kept with other manifests
    src: ai-draft-claude-sonnet-5-5
  - id: p3
    zh: 有 Ingress 控制器负责实际转发流量
    en: Has an ingress controller that actually performs the routing
    src: ai-draft-claude-sonnet-5-5
  - id: p4
    zh: 通过统一入口把多个服务暴露给外部
    en: Exposes multiple services to the outside world through one entry point
    src: ai-draft-claude-sonnet-5-5
confusables:
  - term: service-mesh
    boundary:
      zh: 服务网格管理集群内服务之间的通信，而非外部流量入口
      en: Service Mesh manages service-to-service traffic inside the cluster, not external entry traffic
    src: ai-draft-claude-sonnet-5-5
aliases:
  - text: 集群入口路由
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 外部流量进集群的规则
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: Kubernetes 对外暴露服务
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: 域名转发到服务
    lang: zh
    src: ai-draft-claude-sonnet-5-5
  - text: route external traffic to Kubernetes services
    lang: en
    src: ai-draft-claude-sonnet-5-5
  - text: cluster entry point rules
    lang: en
    src: ai-draft-claude-sonnet-5-5
snippets:
  - text: 'Configure an Ingress: an ingress resource defining rules for routing external traffic to cluster services, plus an ingress controller that performs the routing.'
    lang: en
    model: '*'
    src: ai-draft-claude-sonnet-5-5
  - text: 配置 Ingress（入口）：用 Ingress 资源定义把外部流量路由到集群内服务的规则，并部署 Ingress 控制器来实际执行转发。
    lang: zh
    model: '*'
    src: ai-draft-claude-sonnet-5-5
tasks:
  - id: protocol/web-shop-exposure
    prompt: 'Write the Kubernetes configuration that makes a web shop''s three services (storefront, API and admin) reachable from the internet under one domain. Approach: {{term}}. Reply with the YAML only.'
    output: code
    zh: 写出 Kubernetes 配置，让网店的三个服务（前台、API、后台）在同一个域名下从公网可访问，做法：{{term}}。
    src: ai-draft-claude-opus-5-5
status: draft
# Changed here from the sources below: shortened, rearranged, translated and added to (THIRD_PARTY_NOTICES.md).
provenance:
  '*': cncf-glossary
  definition.en: ai-draft-claude-sonnet-5-5
  definition.zh: ai-draft-claude-sonnet-5-5
  name.zh: ai-draft-claude-sonnet-5-5
upstream_key: cncf-glossary:ingress
---

An Ingress is a set of rules that helps to manage internet traffic from outside into a container or a group of containers running in a cluster. It consists of two elements: the ingress resource and the ingress controller. The ingress resource is a configuration file that lives along with other manifest files and allows admins to configure the external traffic routing. The ingress controller is the web server technology that actually performs the routing of the traffic according to the configuration in the ingress resource.

### Problem it addresses

Cloud Native web applications consist of multiple services, and often, those services need to be accessible over the internet for users to visit using their browser. To make these services user accessible while using Kubernetes to run this application, we need to expose each application service to the outside world. The most straightforward way would be to use a Kubernetes Load Balancer Service. But creating such a service results in a new component on the underlying infrastructure. This not only introduces new costs and management overhead, but each newly created Load Balancer has its own external IP address. This leads to a bad user experience, because as a user, we don’t want to browse different URLs to access an application.

### How it helps

An Ingress resource allows you to configure how traffic is balanced and routed to an application’s services. The ingress controller exposes a single entry point through a URL (`www.example-url.com`) and does the actual routing and balancing based on different URL paths (`www.example-url.com/path`). An Ingress controller is a component that runs within the cluster and interprets the rules defined in the Ingress resource. It is up to the cluster operators where the web app runs to choose a specific Ingress controller from a set of possible technologies like Nginx, Traefik, HAProxy, etc. So now, if an application consists of multiple services, the user can access it using a single URL. This eliminates the need for numerous separate load balancers on the infrastructure level and eases the configuration of firewall and load balancer rules for each service. By centralizing traffic routing and handling configurations, Ingress provides streamlined scalability, optimizes resource utilization, reduces costs, and improves overall manageability for applications running in a cluster.
