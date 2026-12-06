'use client';

import { motion } from 'framer-motion';

export function AboutSection() {
    return (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
            <div className="lg:col-span-8">
                <span className="section-label">// CANDIDATE PROFILE</span>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="glass-panel p-8 md:p-12"
                >
                    <h2 className="text-2xl font-bold mb-6">INTRODUCTION</h2>
                    <p className="text-secondary leading-relaxed mb-6 font-medium">
                        I’m a final-year computer science student focused on DevOps, cloud infrastructure, and site reliability. For PipelineForge, I put together a CI/CD demo with GitHub Actions, Docker, Trivy, Helm, and Kubernetes.
                    </p>
                    <p className="text-secondary leading-relaxed mb-6 text-sm">
                        I added four request-throughput metrics to the SPQR PostgreSQL router. The maintainers merged the change in February 2026.
                    </p>
                    <p className="text-secondary leading-relaxed mb-6 text-sm border-l-2 border-accent pl-4">
                        <strong className="text-black">Goal:</strong> I’m looking for a six-month internship where I can help automate deployments, improve what teams can see about their systems, and learn from code reviews.
                    </p>
                </motion.div>
            </div>

            <div className="lg:col-span-4">
                <span className="section-label">// CURRENT STATUS</span>
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="bg-white border border-border p-8 h-full flex flex-col justify-between"
                >
                    <div className="space-y-6">
                        <div className="flex justify-between border-b border-gray-100 pb-2">
                            <span className="font-mono text-xs text-gray-400">EDUCATION</span>
                            <span className="font-bold text-sm text-right">NMIMS University<br /><span className="text-secondary font-normal">B.Tech CS · June 2027</span></span>
                        </div>
                        <div className="flex justify-between border-b border-gray-100 pb-2">
                            <span className="font-mono text-xs text-gray-400">FOCUS</span>
                            <span className="font-bold text-sm text-right">DevOps &amp; Cloud<br />Site Reliability<br />Cybersecurity</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-100 pb-2">
                            <span className="font-mono text-xs text-gray-400">LOCATION</span>
                            <span className="font-bold text-sm text-right">India · Open to relocation</span>
                        </div>
                    </div>
                    <div className="mt-8">
                        <div className="text-[10px] font-mono text-gray-400 mb-2">KEY INTERESTS</div>
                        <div className="flex flex-wrap gap-2">
                            <span className="mono-tag">Java</span>
                            <span className="mono-tag">Go</span>
                            <span className="mono-tag">Networking</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
