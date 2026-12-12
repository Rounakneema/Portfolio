---
title: "Kubernetes RBAC Audit: Service Accounts and Least Privilege"
date: "2024-11-12"
tags: ["Kubernetes", "DevSecOps", "RBAC"]
excerpt: "Audit Kubernetes RBAC: match service accounts to workloads, flag broad bindings, scope roles by namespace, and verify least privilege before rollout."
---

Start a Kubernetes RBAC audit with a concrete question: **What does this workload need the Kubernetes API to do?** If you cannot name an action, object, and namespace, you probably do not have enough information to approve the access. Some workloads do not need an API credential at all.

## Trace each binding back to a workload

For every application, controller, and deployment job, record the service account, the team that owns it, and the API calls it needs. Compare that list with its effective permissions across all matching bindings. Kubernetes RBAC grants are additive: a narrow role does not cancel permissions granted by a broad one.

- A **Role** defines permissions for resources in a namespace.
- A **ClusterRole** defines reusable permissions and can include cluster-scoped resources.
- A **RoleBinding** grants access within its namespace, even when it references a ClusterRole. A **ClusterRoleBinding** grants the referenced permissions cluster-wide.

Prioritize broad or unexplained ClusterRoleBindings, wildcard rules, and access granted to shared service accounts. Treat access to Secret data, RBAC administration, and workload changes as sensitive. Review managed system roles with the cluster owner or provider before making changes.

## Replace broad access with a narrow role

Suppose a release dashboard only reads Deployments in the `staging` namespace. Give it a dedicated service account and use a RoleBinding in `staging` to bind that account to a Role for the `apps` API group and the `deployments` resource. If the dashboard only retrieves named objects, start with `get`. Add `list` or `watch` only if its implementation actually needs them. It does not need Secret access, deployment write permissions, or a ClusterRoleBinding for that job.

For Pods that never call the Kubernetes API, set `automountServiceAccountToken: false` in the Pod spec and verify the application still starts. This disables the automatic credential mount; it does not remove RBAC grants or independently manage any other credentials the workload might receive. For workloads that need an API token, prefer projected, short-lived tokens rather than long-lived token Secrets.

## Verify both allowed and denied actions

1. Review the proposed policy in version control. Check the subject, API group, resource, verbs, and namespace against the workload's needs.
2. In a staging environment you administer, use Kubernetes authorization reviews to check the workload identity. For the example dashboard, confirm that the intended read works and that a deployment write, a Secret read, and a read in an unrelated namespace are denied.
3. Exercise the app's normal workflow before retiring the previous broad binding. During rollout, check API authorization failures and application health. If permissions differ from the plan, check for another binding or an admission policy rather than restoring blanket access.
4. Repeat the review when workloads are moved, when a controller changes roles, and when service accounts are decommissioned. Record the owner and reason for any exception.

The official [Kubernetes RBAC reference](https://kubernetes.io/docs/reference/access-authn-authz/rbac/) explains binding scope, the [RBAC good-practices guide](https://kubernetes.io/docs/concepts/security/rbac-good-practices/) covers permission review, and the [ServiceAccount guide](https://kubernetes.io/docs/concepts/security/service-accounts/) explains automatic and projected credentials.

For a related engineering example, see [PipelineForge's Kubernetes delivery design](/projects/pipelineforge) or my [DevSecOps and cloud security work](/freelance/devsecops).
