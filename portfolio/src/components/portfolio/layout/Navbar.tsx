'use client';

import { FileText, Github, Linkedin, Menu, X, PenTool } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ResumeDropdown } from './ResumeDropdown';

export function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="fixed top-0 w-full z-50 border-b border-border bg-white/90 backdrop-blur-md">
            <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between">
                {/* Logo & Status */}
                <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-black text-white flex items-center justify-center font-bold font-mono rounded-sm select-none">
                        RN
                    </div>
                    <div className="hidden lg:block text-right">
                        <div className="text-xs font-mono text-secondary leading-tight mb-1">STATUS</div>
                        <div className="text-sm font-bold tracking-widest text-green-600 flex items-center justify-end gap-3">
                            <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                            </span>
                            OPEN TO WORK
                        </div>
                    </div>
                </div>

                {/* Desktop Links */}
                <div className="hidden lg:flex items-center gap-8">
                    <a href="/" className="text-sm font-bold hover:text-accent transition-colors flex items-center gap-2 tracking-wide">
                        <span className="text-accent">/</span> HOME
                    </a>
                    <a href="https://github.com/rounakneema" target="_blank" rel="noopener noreferrer" className="text-sm font-bold hover:text-accent transition-colors flex items-center gap-2 tracking-wide">
                        <Github className="w-5 h-5" /> GITHUB
                    </a>
                    <a href="/blog" className="text-sm font-bold hover:text-accent transition-colors flex items-center gap-2 tracking-wide">
                        <PenTool className="w-5 h-5" /> WRITING
                    </a>
                    <a href="https://www.linkedin.com/in/Rnks23" target="_blank" rel="noopener noreferrer" className="text-sm font-bold hover:text-accent transition-colors flex items-center gap-2 tracking-wide">
                        <Linkedin className="w-5 h-5" /> LINKEDIN
                    </a>
                    <ResumeDropdown />
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="lg:hidden p-2 hover:bg-gray-100 rounded"
                    aria-label="Toggle navigation"
                    aria-expanded={isMenuOpen}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="lg:hidden border-b border-border bg-white overflow-hidden"
                    >
                        <div className="px-6 py-4 flex flex-col gap-4">
                            <a href="/" className="text-sm font-bold flex items-center gap-3 py-2">
                                <span className="text-accent">/</span> HOME
                            </a>
                            <a href="/blog" className="text-sm font-bold flex items-center gap-3 py-2">
                                <PenTool className="w-4 h-4" /> WRITING
                            </a>
                            <a href="https://github.com/rounakneema" className="text-sm font-bold flex items-center gap-3 py-2">
                                <Github className="w-4 h-4" /> GITHUB
                            </a>
                            <a href="https://www.linkedin.com/in/Rnks23" className="text-sm font-bold flex items-center gap-3 py-2">
                                <Linkedin className="w-4 h-4" /> LINKEDIN
                            </a>
                            <a href="/resume-sre.pdf" className="text-sm font-bold flex items-center gap-3 py-2 text-accent">
                                <FileText className="w-4 h-4" /> RESUME (SRE/DEVOPS)
                            </a>
                            <a href="/resume-cybersec.pdf" className="text-sm font-bold flex items-center gap-3 py-2 text-accent">
                                <FileText className="w-4 h-4" /> RESUME (CYBERSEC)
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
