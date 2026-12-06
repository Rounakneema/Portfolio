import Link from 'next/link';
import { linkClass, ToolLayout, toolsMetadata } from './ToolLayout';
import { tools } from './tool-data';

const name = 'Engineering Tools';
const description = 'Three browser-based utilities for IPv4 subnet planning, Kubernetes access reviews, and learning what count spikes look like.';
export const metadata = toolsMetadata(name, description, '/tools');

export default function ToolsPage() {
    return <ToolLayout name={name} description={description} index>
        <ul className="grid gap-4 md:grid-cols-3">
            {Object.values(tools).map((tool) => <li key={tool.path} className="rounded-xl border border-gray-200 bg-gray-50 p-5">
                <h2 className="text-lg font-bold"><Link href={tool.path} className={linkClass}>{tool.name}</Link></h2>
                <p className="mt-2 text-sm text-gray-700">{tool.description}</p>
            </li>)}
        </ul>
        <p className="mt-8 text-sm text-gray-700">
            Explore the <Link href="/projects" className={linkClass}>engineering portfolio</Link> or
            see <Link href="/freelance/devsecops" className={linkClass}>DevSecOps services</Link>.
        </p>
    </ToolLayout>;
}
