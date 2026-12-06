const scopeKinds = new Set(['Role', 'ClusterRole', 'RoleBinding', 'ClusterRoleBinding']);
const apiVersion = 'rbac.authorization.k8s.io/v1';

type RecordValue = Record<string, unknown>;
type RoleKind = 'Role' | 'ClusterRole';
type Rule = {
    verbs: string[]; apiGroups: string[]; resources: string[];
    resourceNames: string[]; nonResourceURLs: string[]; wildcard: boolean;
};
type Role = { kind: RoleKind; name: string; namespace: string; aggregated: boolean; rules: Rule[] };
type Binding = {
    kind: 'RoleBinding' | 'ClusterRoleBinding'; name: string; namespace: string;
    roleName: string; roleKind: RoleKind; subjects: string[];
};

const object = (x: unknown): RecordValue =>
    x !== null && typeof x === 'object' && !Array.isArray(x) ? x as RecordValue : {};
const string = (x: unknown) => typeof x === 'string' ? x : '';
function list(value: unknown) {
    if (value === undefined) return [];
    if (!Array.isArray(value)) throw new Error('Rules and subjects must be arrays.');
    return value as unknown[];
}
function field(value: unknown) {
    if (value === undefined) return [];
    if (!Array.isArray(value) || value.some((item: unknown) => typeof item !== 'string')) {
        throw new Error('RBAC rule fields must be arrays of strings.');
    }
    return value as string[];
}
const key = (kind: RoleKind, namespace: string, name: string) => JSON.stringify([kind, namespace, name]);

export function inventory(input: string) {
    if (input.length > 60_000) throw new Error('Use a smaller sample (up to 60,000 characters).');
    let parsed: unknown;
    try {
        parsed = JSON.parse(input);
    } catch {
        throw new Error('Use valid JSON, such as the example. YAML and kubeconfigs are not supported.');
    }
    const outer = object(parsed);
    const entries: unknown[] = Array.isArray(parsed) ? parsed : Array.isArray(outer.items) ? outer.items : [parsed];
    if (entries.length === 0 || entries.length > 100) throw new Error('Provide 1 to 100 RBAC objects.');
    const roles = new Map<string, Role>();
    const bindings: Binding[] = [];
    const bindingKeys = new Set<string>();
    for (const item of entries) {
        const entry = object(item);
        const kind = string(entry.kind);
        if (!scopeKinds.has(kind) || entry.apiVersion !== apiVersion) {
            throw new Error('Only rbac.authorization.k8s.io/v1 Role, ClusterRole, RoleBinding and ClusterRoleBinding objects are supported.');
        }
        const metadata = object(entry.metadata);
        const name = string(metadata.name);
        const namespaced = kind === 'Role' || kind === 'RoleBinding';
        const namespace = namespaced ? string(metadata.namespace) : '';
        if (!name || (namespaced && !namespace) || (!namespaced && metadata.namespace)) {
            throw new Error('Include metadata.name and an explicit metadata.namespace only on Role and RoleBinding objects.');
        }
        if (kind === 'Role' || kind === 'ClusterRole') {
            const id = key(kind, namespace, name);
            if (roles.has(id)) throw new Error('Use only one copy of each Role or ClusterRole.');
            const rules = list(entry.rules).map((item) => {
                const record = object(item);
                const verbs = field(record.verbs);
                const apiGroups = field(record.apiGroups);
                const resources = field(record.resources);
                const resourceNames = field(record.resourceNames);
                const nonResourceURLs = field(record.nonResourceURLs);
                if (!verbs.length || (nonResourceURLs.length ?
                    kind === 'Role' || !!(resources.length || apiGroups.length || resourceNames.length) :
                    !resources.length || !apiGroups.length)) {
                    throw new Error('Each rule needs verbs and either API groups with resources, or (on a ClusterRole) non-resource URLs.');
                }
                const wildcard = [...verbs, ...apiGroups, ...resources, ...nonResourceURLs].some((v) => v.includes('*'));
                return { verbs, apiGroups, resources, resourceNames, nonResourceURLs, wildcard };
            });
            roles.set(id, { kind, namespace, name, aggregated: entry.aggregationRule != null, rules });
        } else if (kind === 'RoleBinding' || kind === 'ClusterRoleBinding') {
            const id = JSON.stringify([kind, namespace, name]);
            if (bindingKeys.has(id)) throw new Error('Use only one copy of each binding.');
            bindingKeys.add(id);
            const ref = object(entry.roleRef);
            const roleKind = ref.kind;
            const roleName = string(ref.name);
            if (ref.apiGroup !== 'rbac.authorization.k8s.io' || !roleName ||
                (roleKind !== 'ClusterRole' && !(roleKind === 'Role' && kind === 'RoleBinding'))) {
                throw new Error('Check roleRef: a RoleBinding can reference a Role or ClusterRole; a ClusterRoleBinding can reference only a ClusterRole.');
            }
            const subjects = list(entry.subjects).map((item) => {
                const subject = object(item);
                const name = string(subject.name);
                const subjectKind = string(subject.kind);
                const subjectNamespace = string(subject.namespace) || namespace;
                if (!name || !['User', 'Group', 'ServiceAccount'].includes(subjectKind) || (subjectKind === 'ServiceAccount' && !subjectNamespace)) {
                    throw new Error('Each subject needs a name and type. Include a namespace for ServiceAccounts in ClusterRoleBindings.');
                }
                return subjectKind === 'ServiceAccount' ? `ServiceAccount: ${subjectNamespace}/${name}` : `${subjectKind}: ${name}`;
            });
            bindings.push({ kind, name, namespace, roleKind, roleName, subjects });
        }
    }
    return {
        roles: Array.from(roles.values()),
        bindings: bindings.map((binding) => ({
            ...binding,
            resolved: roles.has(key(binding.roleKind, binding.roleKind === 'Role' ? binding.namespace : '', binding.roleName)),
        })),
    };
}
