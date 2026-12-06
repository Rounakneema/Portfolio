const apiVersion = 'rbac.authorization.k8s.io/v1';

export const rbacSample = JSON.stringify({
    kind: 'List',
    items: [
        { apiVersion, kind: 'Role', metadata: { namespace: 'demo', name: 'pod-reader' },
            rules: [{ apiGroups: [''], resources: ['pods'], verbs: ['get', 'list'] }] },
        { apiVersion, kind: 'RoleBinding', metadata: { namespace: 'demo', name: 'dashboard-reader' },
            roleRef: { apiGroup: 'rbac.authorization.k8s.io', kind: 'Role', name: 'pod-reader' },
            subjects: [{ kind: 'ServiceAccount', name: 'dashboard', namespace: 'demo' }] },
        { apiVersion, kind: 'ClusterRole', metadata: { name: 'event-reader' },
            rules: [{ apiGroups: ['events.k8s.io'], resources: ['events'], verbs: ['get', 'list'] }] },
    ],
}, null, 2);
