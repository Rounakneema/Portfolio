import Link from 'next/link';
import { linkClass, ToolLayout, toolsMetadata } from '../ToolLayout';
import { RbacViewer } from '../ToolWidgets';
import { tools } from '../tool-data';

const tool = tools.rbac;
export const metadata = toolsMetadata(tool.name, tool.description, tool.path);

export default function RbacPage() {
    return <ToolLayout {...tool}>
        <RbacViewer />
        <section className="mt-8 space-y-2 text-gray-700">
            <h2 className="text-lg font-bold text-black">How to read the inventory</h2>
            <p>A role defines rules. A binding points to a role and lists the users, groups, or service accounts it applies to. A RoleBinding that references a ClusterRole still applies within the binding’s namespace. Broad rules and bindings are review cues, not findings on their own.</p>
            <p>Read the <a href="https://kubernetes.io/docs/reference/access-authn-authz/rbac/" className={linkClass}>Kubernetes RBAC guide</a> or see <Link href="/freelance/devsecops" className={linkClass}>Kubernetes and DevSecOps services</Link>.</p>
        </section>
    </ToolLayout>;
}
