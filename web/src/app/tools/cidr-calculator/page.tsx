import Link from 'next/link';
import { linkClass, ToolLayout, toolsMetadata } from '../ToolLayout';
import { CidrCalculator } from '../ToolWidgets';
import { tools } from '../tool-data';

const tool = tools.cidr;
export const metadata = toolsMetadata(tool.name, tool.description, tool.path);

export default function CidrPage() {
    return <ToolLayout {...tool}>
        <CidrCalculator />
        <section className="mt-8 space-y-2 text-gray-700">
            <h2 className="text-lg font-bold text-black">How the calculation works</h2>
            <p>A /27 leaves 5 bits for addresses, so the block holds 2⁵ = 32 addresses. The prefix is used to round the given address down to the start of that block. See <a href="https://www.rfc-editor.org/info/rfc3021/" className={linkClass}>RFC 3021</a> for the /31 point-to-point convention.</p>
            <p>For related work, see <Link href="/freelance/devsecops" className={linkClass}>DevSecOps and cloud engineering</Link>.</p>
        </section>
    </ToolLayout>;
}
