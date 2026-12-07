const prefix = '/tools';
export const tools = {
    cidr: {
        path: `${prefix}/cidr-calculator`, name: 'IPv4 CIDR & Subnet Calculator',
        description: 'Calculate the network address, subnet mask, broadcast address, and conventional host range from one IPv4 CIDR block.',
    },
    rbac: {
        path: `${prefix}/kubernetes-rbac-viewer`, name: 'Kubernetes RBAC Viewer',
        description: 'Read static Kubernetes RBAC JSON to see roles, bindings, subjects, and review cues for least privilege. No cluster connection.',
    },
    logs: {
        path: `${prefix}/log-anomaly-visualizer`, name: 'Log Count Anomaly Visualizer',
        description: 'Chart synthetic event counts and see how a rolling baseline flags unusually high counts.',
    },
};
