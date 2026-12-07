import Link from 'next/link';
import { linkClass, ToolLayout, toolsMetadata } from '../ToolLayout';
import { LogVisualizer } from '../ToolWidgets';
import { tools } from '../tool-data';

const tool = tools.logs;
export const metadata = toolsMetadata(tool.name, tool.description, tool.path);

export default function LogAnomalyPage() {
    return <ToolLayout {...tool}>
        <LogVisualizer />
        <section className="mt-8 space-y-2 text-gray-700">
            <h2 className="text-lg font-bold text-black">What the threshold means</h2>
            <p>The threshold is the mean of the previous five counts plus three times their population standard deviation. A bucket is flagged only if it is strictly above that threshold.</p>
            <p>This demo does not account for seasonality or low outliers. A large spike can raise the threshold for the next five buckets. Use it to learn the method, not as a production alert.</p>
            <p>See <Link href="/projects" className={linkClass}>engineering projects</Link> or <Link href="/freelance/devsecops" className={linkClass}>DevSecOps services</Link>.</p>
        </section>
    </ToolLayout>;
}
